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
 * Injects world-space multi-scale anti-tiling variation (and hillside slope earth/limestone blending
 * for terrain) into MeshStandardMaterial via onBeforeCompile. Works cleanly alongside PBR maps.
 */
export function applyWorldSurfaceShader(material, { mode = 'landuse', slopeRockTint = 0x776d61, drySoilTint = 0x7b7152 } = {}) {
  const rockCol = new THREE.Color(slopeRockTint);
  const soilCol = new THREE.Color(drySoilTint);

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRockColor = { value: rockCol };
    shader.uniforms.uDrySoilColor = { value: soilCol };
    shader.uniforms.uSurfaceMode = { value: mode === 'terrain' ? 1.0 : mode === 'asphalt' ? 2.0 : 0.0 };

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
      float macroN = surfNoise(wp * 0.018);
      float medN = surfNoise(wp * 0.075 + 19.3);
      float fineN = surfNoise(wp * 0.28 + 7.1);
      float fbm = macroN * 0.55 + medN * 0.30 + fineN * 0.15;

      if (uSurfaceMode > 1.5) {
        // Asphalt anti-tiling macro tire-track & aggregate variation
        float wear = mix(0.86, 1.14, fbm);
        diffuseColor.rgb *= wear;
      } else if (uSurfaceMode > 0.5) {
        // Terrain hillside: natural grass patches -> dry summer soil -> steep limestone rock
        float slope = 1.0 - clamp(abs(vSurfWorldNormal.y), 0.0, 1.0);
        float rockMask = smoothstep(0.032, 0.15, slope + (fbm - 0.5) * 0.045);
        float dryMask = smoothstep(0.35, 0.78, macroN * 0.7 + clamp(vSurfWorldPos.y / 140.0, 0.0, 0.5));
        float microShade = mix(0.84, 1.16, fbm);
        diffuseColor.rgb *= microShade;
        diffuseColor.rgb = mix(diffuseColor.rgb, uDrySoilColor * microShade, dryMask * 0.52);
        diffuseColor.rgb = mix(diffuseColor.rgb, uRockColor * mix(0.82, 1.18, fineN), rockMask * 0.85);
      } else {
        // Landuse polygons: break up repeating PBR seams across large yards/woods/lots
        float landMod = mix(0.85, 1.15, fbm);
        diffuseColor.rgb *= landMod;
      }
      `
    );
  };
  material.customProgramCacheKey = () => `world_surface_${mode}`;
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
