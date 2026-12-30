// PBR texture loader (CC0 Poly Haven sets), Interior Mapping window shader,
// subtle foliage wind sway shader, and soft contact shadow generator.

import * as THREE from 'three';

const PBR_SET_NAMES = [
  'asphalt',
  'sidewalk',
  'concrete',
  'plaster',
  'brick',
  'marble',
  'roof_tile',
  'grass',
];

function loadSingleTexture(loader, url, isColor, maxAnisotropy) {
  return new Promise((resolve) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = Math.max(1, Math.min(8, maxAnisotropy || 8));
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });
}

/**
 * Loads CC0 PBR map triplets (albedo, normal, roughness) from public/assets/pbr/.
 * Gracefully skips any missing texture so the scene always opens cleanly.
 */
export async function loadPbrTextures(maxAnisotropy = 8) {
  const loader = new THREE.TextureLoader();
  const base = `${import.meta.env.BASE_URL}assets/pbr/`;
  const sets = {};
  let loadedCount = 0;

  await Promise.all(
    PBR_SET_NAMES.map(async (name) => {
      const [map, normalMap, roughnessMap] = await Promise.all([
        loadSingleTexture(loader, `${base}${name}_albedo.jpg`, true, maxAnisotropy),
        loadSingleTexture(loader, `${base}${name}_normal.jpg`, false, maxAnisotropy),
        loadSingleTexture(loader, `${base}${name}_rough.jpg`, false, maxAnisotropy),
      ]);
      if (map || normalMap || roughnessMap) {
        sets[name] = { map, normalMap, roughnessMap };
        loadedCount++;
      }
    })
  );

  return { sets, loadedCount, totalSets: PBR_SET_NAMES.length };
}

export function cloneTexSetWithRepeat(set, rx = 1, ry = 1) {
  if (!set) return {};
  const clone = (t) => {
    if (!t) return null;
    const c = t.clone();
    c.repeat.set(rx, ry);
    c.wrapS = THREE.RepeatWrapping;
    c.wrapT = THREE.RepeatWrapping;
    c.needsUpdate = true;
    return c;
  };
  return {
    map: clone(set.map),
    normalMap: clone(set.normalMap),
    roughnessMap: clone(set.roughnessMap),
  };
}

/**
 * Creates a parallax Interior Mapping glass material for the 150 m prototype corridor.
 * Renders convincing room depth (ceiling, floor, walls, curtains, warm dusk lamps)
 * behind crisp window glass with sunset Fresnel sky reflections.
 */
export function createInteriorMappingMaterial(sunDirection = new THREE.Vector3(-0.85, 0.32, 0.42)) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uSunDir: { value: sunDirection.clone().normalize() },
      uFogColor: { value: new THREE.Color(0xdda883) },
      uFogDensity: { value: 0.00042 },
      uLitRatio: { value: 0.44 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTangent;
      varying vec3 vBitangent;
      varying float vFogDepth;

      void main() {
        vUv = uv;
        vec4 localPos = vec4(position, 1.0);
        vec3 localNormal = normal;
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
          localNormal = mat3(instanceMatrix) * localNormal;
        #endif
        vec4 worldPos = modelMatrix * localPos;
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * localNormal);

        // Compute stable horizontal tangent basis for vertical wall quads
        vec3 upRef = abs(vWorldNormal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
        vTangent = normalize(cross(upRef, vWorldNormal));
        vBitangent = normalize(cross(vWorldNormal, vTangent));

        vec4 mvPos = viewMatrix * worldPos;
        vFogDepth = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uLitRatio;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTangent;
      varying vec3 vBitangent;
      varying float vFogDepth;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 I = -V;

        // Per-window cell seed from world position so adjacent rooms differ naturally
        vec2 cellId = floor(vec2(dot(vWorldPos.xz, vec2(0.32, 0.32)), vWorldPos.y * 0.31));
        float rnd = hash21(cellId);
        float rnd2 = hash21(cellId + 17.3);

        // Convert incoming ray into tangent space for ray-box interior room intersection
        vec3 tRay;
        tRay.x = dot(I, normalize(vTangent));
        tRay.y = dot(I, normalize(vBitangent));
        tRay.z = -dot(I, N); // positive looking inward

        vec2 roomUv = clamp(vUv, 0.001, 0.999) * 2.0 - 1.0; // [-1, 1]
        float depth = 1.6 + rnd2 * 1.1;

        vec3 p = vec3(roomUv, 0.0);
        vec3 invD = 1.0 / (tRay + sign(tRay + 1e-5) * 1e-4);

        float tBack = (depth - p.z) * invD.z;
        float tx = ((tRay.x >= 0.0 ? 1.0 : -1.0) - p.x) * invD.x;
        float ty = ((tRay.y >= 0.0 ? 1.0 : -1.0) - p.y) * invD.y;

        float tHit = min(tBack, min(tx, ty));
        vec3 hit = p + tRay * tHit;

        // Warm dusk apartment palette (calibrated in linear HDR space for ACES + OutputPass)
        float isLit = step(1.0 - uLitRatio, rnd);
        vec3 unlitWall = vec3(0.028, 0.036, 0.056);
        vec3 litWall = mix(vec3(0.32, 0.22, 0.14), vec3(0.64, 0.46, 0.30), rnd2);
        vec3 wallTone = mix(unlitWall, litWall, isLit);
        vec3 litTint = mix(vec3(1.25, 0.62, 0.22), vec3(1.12, 0.78, 0.38), hash21(cellId + 5.7));
        vec3 interior = wallTone * (isLit > 0.5 ? litTint * 1.45 : vec3(0.55));

        // Shade floor/ceiling/back wall differently for crisp 3D depth perception
        if (abs(tHit - tBack) < 0.01) {
          float backGrad = 0.50 + 0.50 * (0.5 + 0.5 * hit.y);
          float shelf = step(0.20, fract(hit.y * 2.6 + 0.1)) * step(-0.55, hit.x) * step(hit.x, 0.55);
          interior *= backGrad * (isLit > 0.5 ? 0.92 : 0.65);
          interior = mix(interior, interior * 0.42, shelf * 0.48);
          float lampDist = length(hit.xy - vec2((rnd2 - 0.5) * 0.4, 0.32));
          interior += litTint * isLit * exp(-lampDist * 2.2) * 0.85;
        } else if (abs(tHit - ty) < 0.01) {
          if (tRay.y > 0.0) {
            interior = isLit > 0.5 ? litTint * 1.05 : vec3(0.042, 0.052, 0.082);
          } else {
            interior = vec3(0.065, 0.036, 0.020) * (isLit > 0.5 ? 1.0 : 0.4);
          }
        } else {
          interior *= 0.74;
        }

        // Translucent sheer curtains along left/right edges
        float curtainEdge = smoothstep(0.54, 0.86, abs(roomUv.x)) * (0.42 + 0.38 * rnd);
        float folds = 0.80 + 0.20 * sin(roomUv.x * 26.0 + rnd * 6.28);
        vec3 curtainCol = mix(vec3(0.06, 0.06, 0.075), vec3(0.84, 0.62, 0.36), isLit * 0.92) * folds;
        interior = mix(interior, curtainCol, curtainEdge * 0.80);

        // Dark depth vignette right behind frame edges
        float edgeAO = smoothstep(1.0, 0.62, max(abs(roomUv.x), abs(roomUv.y)));
        interior *= mix(0.45, 1.0, edgeAO);

        // Balanced Fresnel sky + sunset sun reflection on window glass (linear RGB)
        float cosTheta = max(dot(N, V), 0.0);
        float fresnel = 0.04 + 0.46 * pow(1.0 - cosTheta, 3.8);
        vec3 R = reflect(-V, N);
        float skyUp = clamp(R.y, 0.0, 1.0);
        vec3 skyRefl = mix(vec3(0.76, 0.34, 0.14), vec3(0.045, 0.088, 0.22), smoothstep(0.0, 0.52, skyUp));
        float sunSpec = pow(max(dot(R, normalize(uSunDir)), 0.0), 48.0);
        skyRefl += vec3(1.15, 0.75, 0.42) * sunSpec * 1.45;

        vec3 color = mix(interior, skyRefl, fresnel);

        // Crisp dark aluminum window perimeter frame + central vertical mullion + transom
        float borderX = smoothstep(0.075, 0.045, min(vUv.x, 1.0 - vUv.x));
        float borderY = smoothstep(0.075, 0.045, min(vUv.y, 1.0 - vUv.y));
        float centerMullion = smoothstep(0.028, 0.014, abs(vUv.x - 0.5));
        float topTransom = smoothstep(0.025, 0.012, abs(vUv.y - 0.72)) * step(0.5, rnd2);
        float frameMask = max(max(borderX, borderY), max(centerMullion, topTransom));
        color = mix(color, vec3(0.018, 0.020, 0.026), frameMask);

        // Exponential sunset fog matching scene.fog
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
        color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}

/**
 * Injects gentle GPU vertex wind sway into foliage MeshStandardMaterials via onBeforeCompile.
 */
export function applyWindSway(material, sharedUniforms, amplitude = 0.14) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = sharedUniforms.uWindTime;
    shader.uniforms.uWindAmp = { value: amplitude };
    shader.vertexShader =
      'uniform float uWindTime;\nuniform float uWindAmp;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 swayOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 swayOrigin = vec3(modelMatrix[3][0], modelMatrix[3][1], modelMatrix[3][2]);
      #endif
      float hFactor = clamp((position.y - 1.5) * 0.18, 0.0, 1.0);
      float phase = uWindTime * 1.35 + swayOrigin.x * 0.17 + swayOrigin.z * 0.13 + position.x * 0.6;
      transformed.x += sin(phase) * uWindAmp * hFactor;
      transformed.z += cos(phase * 0.83) * uWindAmp * 0.6 * hFactor;
      `
    );
  };
  material.customProgramCacheKey = () => `wind_sway_${amplitude.toFixed(2)}`;
  return material;
}

/**
 * Injects world-space multi-scale anti-tiling variation (and slope earth/limestone blending
 * for terrain, courtyard garden/stone/earth blending for residential lots, furrow bands for
 * farmland, oil/wear variation for industrial, and excavated soil for construction) into
 * MeshStandardMaterial via onBeforeCompile. Zero extra draw calls or textures.
 */
export function applyWorldSurfaceShader(
  material,
  { mode = 'landuse', slopeRockTint = 0x776d61, drySoilTint = 0x7b7152 } = {}
) {
  const modeMap = {
    landuse: 0.0,
    terrain: 1.0,
    asphalt: 2.0,
    residential: 3.0,
    commercial: 4.0,
    industrial: 5.0,
    farmland: 6.0,
    construction: 7.0,
    park: 8.0,
  };
  const modeId = modeMap[mode] ?? 0.0;
  const rockCol = new THREE.Color(slopeRockTint);
  const soilCol = new THREE.Color(drySoilTint);

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRockColor = { value: rockCol };
    shader.uniforms.uDrySoilColor = { value: soilCol };
    shader.uniforms.uSurfaceMode = { value: modeId };

    shader.vertexShader =
      'varying vec3 vSurfWorldPos;\nvarying vec3 vSurfWorldNormal;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `
      #include <worldpos_vertex>
      vec4 surfWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        surfWp = instanceMatrix * surfWp;
      #endif
      surfWp = modelMatrix * surfWp;
      vSurfWorldPos = surfWp.xyz;
      vSurfWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
      `
    );

    shader.fragmentShader =
      `
      uniform vec3 uRockColor;
      uniform vec3 uDrySoilColor;
      uniform float uSurfaceMode;
      varying vec3 vSurfWorldPos;
      varying vec3 vSurfWorldNormal;

      float surfHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float surfNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = surfHash(i);
        float b = surfHash(i + vec2(1.0, 0.0));
        float c = surfHash(i + vec2(0.0, 1.0));
        float d = surfHash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      vec2 wp = vSurfWorldPos.xz;
      float macroN = surfNoise(wp * 0.015);
      float blockN = surfNoise(wp * 0.042 + 11.7);
      float medN = surfNoise(wp * 0.095 + 19.3);
      float fineN = surfNoise(wp * 0.34 + 7.1);
      float fbm = macroN * 0.44 + blockN * 0.24 + medN * 0.20 + fineN * 0.12;

      if (uSurfaceMode > 7.5) {
        // Park / forest / cemetery: rich meadow moss, sunlit grass & dappled leaf litter
        vec3 mossCol = vec3(0.11, 0.17, 0.08);
        vec3 warmMeadow = vec3(0.32, 0.33, 0.16);
        float patchMask = smoothstep(0.32, 0.72, macroN * 0.65 + medN * 0.35);
        diffuseColor.rgb *= mix(0.76, 1.24, fbm);
        diffuseColor.rgb = mix(diffuseColor.rgb, mossCol * mix(0.9, 1.35, fineN), smoothstep(0.62, 0.90, 1.0 - blockN) * 0.34);
        diffuseColor.rgb = mix(diffuseColor.rgb, warmMeadow * mix(0.85, 1.2, fineN), patchMask * 0.26);
      } else if (uSurfaceMode > 6.5) {
        // Construction / brownfield: excavated earth mounds, pale gravel & sparse weeds
        vec3 gravelCol = vec3(0.46, 0.43, 0.38);
        vec3 weedCol = vec3(0.20, 0.26, 0.13);
        float gravelMask = smoothstep(0.46, 0.76, medN * 0.6 + fineN * 0.4);
        float weedMask = smoothstep(0.68, 0.90, macroN * 0.55 + (1.0 - fineN) * 0.45);
        diffuseColor.rgb *= mix(0.72, 1.26, fbm);
        diffuseColor.rgb = mix(diffuseColor.rgb, gravelCol * mix(0.82, 1.18, fineN), gravelMask * 0.45);
        diffuseColor.rgb = mix(diffuseColor.rgb, weedCol, weedMask * 0.32);
      } else if (uSurfaceMode > 5.5) {
        // Farmland: subtle plowed-furrow stripes mixed with soil & crop greens
        float furrow = 0.5 + 0.5 * sin(dot(wp, vec2(0.82, 0.57)) * 1.45 + macroN * 1.8);
        vec3 cropCol = vec3(0.22, 0.31, 0.12);
        vec3 plowedSoil = vec3(0.29, 0.22, 0.15);
        float fieldSwitch = smoothstep(0.35, 0.65, macroN);
        diffuseColor.rgb *= mix(0.80, 1.18, fbm) * mix(0.90, 1.08, furrow);
        diffuseColor.rgb = mix(diffuseColor.rgb, cropCol * mix(0.85, 1.2, fineN), fieldSwitch * 0.38);
        diffuseColor.rgb = mix(diffuseColor.rgb, plowedSoil * mix(0.85, 1.15, furrow), (1.0 - fieldSwitch) * 0.40);
      } else if (uSurfaceMode > 4.5) {
        // Industrial: weathered concrete slabs, tire/oil darkening & aggregate patches
        vec2 slab = abs(fract(wp * 0.11) - 0.5);
        float seam = smoothstep(0.47, 0.498, max(slab.x, slab.y));
        float stain = smoothstep(0.55, 0.85, medN * 0.6 + blockN * 0.4);
        diffuseColor.rgb *= mix(0.78, 1.18, fbm);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.68, stain * 0.38);
        diffuseColor.rgb *= mix(1.0, 0.78, seam * 0.65);
      } else if (uSurfaceMode > 3.5) {
        // Commercial / retail / plaza: warm travertine & concrete apron tonal tile variation
        vec2 tileId = floor(wp * 0.22);
        float tileVar = surfHash(tileId);
        float subtleTint = mix(0.90, 1.10, tileVar);
        diffuseColor.rgb *= mix(0.84, 1.14, fbm) * subtleTint;
      } else if (uSurfaceMode > 2.5) {
        // Residential lots: organic Turkish neighborhood courtyards (garden grass, warm stone, earth & concrete)
        vec3 yardGrass = vec3(0.18, 0.27, 0.12);
        vec3 courtyardStone = vec3(0.43, 0.40, 0.36);
        vec3 gardenSoil = vec3(0.34, 0.28, 0.21);
        float yardMask = smoothstep(0.28, 0.64, macroN * 0.55 + blockN * 0.45);
        float stoneMask = smoothstep(0.54, 0.82, blockN * 0.5 + medN * 0.5);
        float soilMask = smoothstep(0.58, 0.84, (1.0 - macroN) * 0.45 + medN * 0.55);
        float shade = mix(0.78, 1.20, fbm);
        diffuseColor.rgb = mix(diffuseColor.rgb * shade, courtyardStone * mix(0.86, 1.14, fineN), stoneMask * 0.48);
        diffuseColor.rgb = mix(diffuseColor.rgb, gardenSoil * mix(0.85, 1.18, fineN), soilMask * 0.34);
        diffuseColor.rgb = mix(diffuseColor.rgb, yardGrass * mix(0.84, 1.24, fineN), yardMask * 0.44);
      } else if (uSurfaceMode > 1.5) {
        // Asphalt: multi-scale aggregate wear, subtle dark repair patches & oil variation
        float patchMask = smoothstep(0.66, 0.82, medN * 0.65 + blockN * 0.35);
        float wear = mix(0.80, 1.18, fbm);
        diffuseColor.rgb *= wear;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.72, patchMask * 0.36);
      } else if (uSurfaceMode > 0.5) {
        // Terrain hillside: valley olive grass -> warm summer dry earth -> steep limestone outcrops
        float slope = 1.0 - clamp(abs(vSurfWorldNormal.y), 0.0, 1.0);
        float rockMask = smoothstep(0.028, 0.14, slope + (fbm - 0.5) * 0.05);
        float dryMask = smoothstep(0.32, 0.76, macroN * 0.65 + clamp(vSurfWorldPos.y / 135.0, 0.0, 0.55));
        float groveTint = smoothstep(0.52, 0.84, blockN * 0.6 + (1.0 - macroN) * 0.4);
        float microShade = mix(0.78, 1.22, fbm);
        diffuseColor.rgb *= microShade;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.21, 0.10) * microShade, groveTint * 0.34);
        diffuseColor.rgb = mix(diffuseColor.rgb, uDrySoilColor * microShade, dryMask * 0.52);
        diffuseColor.rgb = mix(diffuseColor.rgb, uRockColor * mix(0.80, 1.20, fineN), rockMask * 0.86);
      } else {
        // Generic landuse polygons: break up repeating PBR seams across large yards/woods/lots
        float landMod = mix(0.80, 1.20, fbm);
        diffuseColor.rgb *= landMod;
      }
      `
    );
  };
  material.customProgramCacheKey = () => `world_surface_v2_${mode}`;
  return material;
}

/**
 * Injects subtle world-space tonal weathering, ground-base ambient occlusion darkening,
 * and per-building hue/value drift into procedural neighborhood facade materials so
 * repeated 512px facade styles look organically varied across all ~1,946 buildings.
 */
export function applyFacadeWeatheringShader(material, { cacheTag = 'facade' } = {}) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 vFacWorldPos;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `
      #include <worldpos_vertex>
      vec4 facWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        facWp = instanceMatrix * facWp;
      #endif
      facWp = modelMatrix * facWp;
      vFacWorldPos = facWp.xyz;
      `
    );

    shader.fragmentShader =
      `
      varying vec3 vFacWorldPos;
      float facHash(vec2 p) {
        return fract(sin(dot(p, vec2(41.7, 289.1))) * 43758.5453);
      }
      float facNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = facHash(i);
        float b = facHash(i + vec2(1.0, 0.0));
        float c = facHash(i + vec2(0.0, 1.0));
        float d = facHash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      // Per-building-block world-space tonal shift (prevents identical neighboring apartments)
      vec2 bCell = floor(vFacWorldPos.xz * 0.055);
      float cellShift = facHash(bCell);
      float cellWarm = facHash(bCell + 13.7);
      // Smooth world-space plaster weathering & rain streak modulation
      float streak = facNoise(vec2(vFacWorldPos.x * 0.22 + vFacWorldPos.z * 0.22, vFacWorldPos.y * 0.07));
      float macroW = facNoise(vFacWorldPos.xz * 0.09 + vFacWorldPos.y * 0.04);
      float tonal = mix(0.84, 1.12, cellShift) * mix(0.90, 1.08, streak * 0.6 + macroW * 0.4);
      vec3 tintShift = mix(vec3(0.95, 0.97, 1.02), vec3(1.04, 1.00, 0.94), cellWarm);
      diffuseColor.rgb *= tonal * tintShift;
      `
    );
  };
  material.customProgramCacheKey = () => `facade_weather_${cacheTag}`;
  return material;
}

/**
 * Procedural soft radial contact-shadow CanvasTexture for grounding parked cars,
 * benches, trees, and trash bins without expensive extra shadow casters.
 */
export function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.49);
  g.addColorStop(0.0, 'rgba(10, 8, 12, 0.62)');
  g.addColorStop(0.52, 'rgba(10, 8, 12, 0.28)');
  g.addColorStop(1.0, 'rgba(10, 8, 12, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an alpha-cutout leafy foliage card texture for realistic plane, cypress, and bush canopies.
 */
export function createLeafCardTexture(variant = 'plane') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  let seed = variant === 'cypress' ? 9123 : variant === 'bush' ? 6719 : 4217;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  if (variant === 'cypress') {
    // Slender tapering Mediterranean cypress foliage silhouette
    // Subtle dark woody center stem
    ctx.strokeStyle = 'rgba(54, 42, 30, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.96);
    ctx.lineTo(size * 0.5, size * 0.14);
    ctx.stroke();

    for (let i = 0; i < 240; i++) {
      const t = rand(); // 0 = bottom, 1 = tip
      const y = size * (0.94 - t * 0.86);
      const halfSpan = size * (0.04 + 0.25 * Math.sin(Math.pow(t, 0.72) * Math.PI));
      const cx = size * 0.5 + (rand() - 0.5) * 2 * halfSpan;
      const r = 6 + rand() * 10 * (1 - t * 0.45);
      const shade = 0.72 + (1.0 - Math.abs(cx - size * 0.5) / (halfSpan + 1)) * 0.18 + t * 0.22;
      const rVal = Math.min(255, Math.floor((34 + rand() * 20) * shade));
      const gVal = Math.min(255, Math.floor((68 + rand() * 34) * shade));
      const bVal = Math.min(255, Math.floor((28 + rand() * 14) * shade));

      ctx.save();
      ctx.translate(cx, y);
      ctx.rotate(-0.4 + rand() * 0.8);
      ctx.fillStyle = `rgb(${rVal},${gVal},${bVal})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.42, r * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else {
    // Broadleaf (çınar/zeytin) or low shrub: organic inner twigs + layered dark-to-sunlit leaf clusters
    const twigCount = variant === 'bush' ? 6 : 9;
    ctx.strokeStyle = 'rgba(72, 54, 38, 0.82)';
    for (let i = 0; i < twigCount; i++) {
      ctx.lineWidth = variant === 'bush' ? 2.5 : 3.2;
      const ang = (i / twigCount) * Math.PI * 2 + (rand() - 0.5) * 0.3;
      const len = size * (0.18 + rand() * 0.20);
      ctx.beginPath();
      ctx.moveTo(size * 0.5, size * (variant === 'bush' ? 0.78 : 0.62));
      ctx.lineTo(size * 0.5 + Math.cos(ang) * len, size * (variant === 'bush' ? 0.78 : 0.62) + Math.sin(ang) * len);
      ctx.stroke();
    }

    const count = variant === 'bush' ? 165 : 210;
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const rad = Math.pow(rand(), 0.62) * (size * 0.40);
      const cx = size * 0.5 + Math.cos(a) * rad;
      const cy = size * (variant === 'bush' ? 0.56 : 0.50) + Math.sin(a) * rad * (variant === 'bush' ? 0.76 : 0.88);
      const outerBoost = 0.75 + (rad / (size * 0.40)) * 0.38;
      const r = (variant === 'bush' ? 9 : 11) + rand() * 14;
      const rVal = Math.min(255, Math.floor((62 + rand() * 34) * outerBoost));
      const gVal = Math.min(255, Math.floor((96 + rand() * 44) * outerBoost));
      const bVal = Math.min(255, Math.floor((40 + rand() * 22) * outerBoost));

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = `rgb(${rVal},${gVal},${bVal})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.58, r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
