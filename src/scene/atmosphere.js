import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SUNSET_COLORS } from './config.js';

// Golden late-afternoon / early sunset toward West-Southwest so warm light reaches street level too.
const SUN_AZIMUTH_DEG = 242;
const SUN_ELEVATION_DEG = 18.5;
const SHADOW_HALF_EXTENT = 135;
const SHADOW_MAP_SIZE = 2048;
const SHADOW_DISTANCE = 280;

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vWorldDir;

  uniform vec3 uSunDir;
  uniform float uTime;
  uniform vec3 uHorizonColor;
  uniform vec3 uCoralColor;
  uniform vec3 uMauveColor;
  uniform vec3 uZenithColor;
  uniform vec3 uGroundBounceColor;
  uniform vec3 uSunColor;
  uniform float uEnableClouds;

  // Lightweight value noise + fBM for wispy twilight clouds
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise2(p);
      p = rot * p * 2.04 + vec2(13.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    float elev = clamp(y, 0.0, 1.0);

    // Multi-stop sunset vertical gradient
    vec3 sky = mix(uHorizonColor, uCoralColor, smoothstep(0.0, 0.14, elev));
    sky = mix(sky, uMauveColor, smoothstep(0.11, 0.36, elev));
    sky = mix(sky, uZenithColor, smoothstep(0.28, 0.72, elev));

    // Subtle below-horizon warm-to-deep transition for PMREM & far edges
    float below = smoothstep(0.0, -0.25, y);
    sky = mix(sky, uGroundBounceColor, below);

    // Broad warm glow along the horizon toward the sun azimuth
    vec2 horizDir = normalize(dir.xz + vec2(1e-5));
    vec2 horizSun = normalize(uSunDir.xz + vec2(1e-5));
    float azGlow = pow(max(dot(horizDir, horizSun), 0.0), 3.2);
    float bandMask = exp(-abs(y) * 5.8);
    sky += uHorizonColor * azGlow * bandMask * 0.42;

    // Mie-like scattering halo around the sun
    float sunDot = dot(dir, normalize(uSunDir));
    float wideScatter = pow(max(sunDot, 0.0), 7.5);
    float innerHalo = pow(max(sunDot, 0.0), 72.0);
    float coreGlow = pow(max(sunDot, 0.0), 420.0);

    float aboveMask = smoothstep(-0.04, 0.03, y);
    sky += vec3(1.0, 0.54, 0.24) * wideScatter * 0.36 * aboveMask;
    sky += uSunColor * innerHalo * 0.85 * aboveMask;
    sky += vec3(1.0, 0.91, 0.72) * coreGlow * 1.15 * aboveMask;

    // Subtle wispy high-altitude twilight clouds
    if (uEnableClouds > 0.5 && y > 0.015) {
      vec2 cloudUv = dir.xz / (y + 0.19);
      float drift = uTime * 0.0085;
      vec2 uv1 = cloudUv * 1.15 + vec2(drift, drift * 0.35);
      vec2 uv2 = cloudUv * 2.35 + vec2(-drift * 0.6, drift * 0.45);

      float c1 = fbm(uv1);
      float c2 = fbm(uv2);
      float wisps = smoothstep(0.47, 0.80, c1 * 0.72 + c2 * 0.36);

      // Fade clouds gently near horizon and straight overhead
      float cloudMask = smoothstep(0.02, 0.16, y) * (1.0 - smoothstep(0.68, 0.98, y));
      float density = wisps * cloudMask * 0.58;

      // Lit warm gold/coral near the sun, dusty violet-slate opposite the sun
      float sunBias = pow(max(sunDot, 0.0), 2.4);
      float edgeLit = smoothstep(0.45, 0.70, c1) * (1.0 - smoothstep(0.68, 0.95, c1));
      vec3 cloudShadow = vec3(0.24, 0.17, 0.30);
      vec3 cloudWarm = mix(vec3(0.92, 0.43, 0.32), vec3(1.28, 0.76, 0.42), sunBias);
      vec3 cloudColor = mix(cloudShadow, cloudWarm, clamp(sunBias * 0.85 + edgeLit * 0.38, 0.0, 1.0));
      cloudColor += uSunColor * pow(max(sunDot, 0.0), 10.0) * edgeLit * 0.55;

      sky = mix(sky, cloudColor, density);
    }

    // Crisp bright sun disc (> 1.0 HDR so UnrealBloomPass adds a soft cinematic halo)
    float sunDisc = smoothstep(0.99915, 0.99958, sunDot) * aboveMask;
    sky += vec3(3.4, 2.65, 1.75) * sunDisc;

    // Tiny dither to eliminate 8-bit gradient banding
    float dither = (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
    sky = max(sky + dither, vec3(0.0));

    gl_FragColor = vec4(sky, 1.0);
  }
`;

function createSunsetSkyMaterial(sunDirection, enableClouds = true) {
  return new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uSunDir: { value: sunDirection.clone().normalize() },
      uTime: { value: 0 },
      uHorizonColor: { value: new THREE.Color('#f6b778') },
      uCoralColor: { value: new THREE.Color('#df9174') },
      uMauveColor: { value: new THREE.Color('#64729e') },
      uZenithColor: { value: new THREE.Color('#1d305c') },
      uGroundBounceColor: { value: new THREE.Color('#544840') },
      uSunColor: { value: new THREE.Color(SUNSET_COLORS.sun) },
      uEnableClouds: { value: enableClouds ? 1.0 : 0.0 },
    },
  });
}

function buildLightBasis(sunDirection) {
  const forward = sunDirection.clone().normalize();
  const worldUp = Math.abs(forward.y) > 0.95 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(worldUp, forward).normalize();
  const up = new THREE.Vector3().crossVectors(forward, right).normalize();
  return { forward, right, up };
}

function supportsHalfFloatRenderTarget(renderer) {
  try {
    const gl = renderer?.getContext?.();
    if (!gl || gl.isContextLost()) return false;
    if (renderer.capabilities?.isWebGL2) {
      return Boolean(
        gl.getExtension('EXT_color_buffer_float') ||
        gl.getExtension('EXT_color_buffer_half_float')
      );
    }
    return Boolean(
      gl.getExtension('EXT_color_buffer_half_float') ||
      gl.getExtension('WEBGL_color_buffer_float')
    );
  } catch {
    return false;
  }
}

function isRenderTargetComplete(renderer, rt) {
  try {
    const gl = renderer?.getContext?.();
    if (!gl || gl.isContextLost() || !rt) return false;
    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    renderer.setRenderTarget(prevTarget);
    return status === gl.FRAMEBUFFER_COMPLETE;
  } catch {
    return false;
  }
}

export function createAtmosphere(
  renderer,
  scene,
  camera,
  {
    isSoftwareGl = false,
    initialShadowSize = SHADOW_MAP_SIZE,
    enableShadows = true,
    enableBloom = true,
    bloomStrength = 0.18,
  } = {}
) {
  const gl = renderer.getContext();
  const canUseHalfFloat = supportsHalfFloatRenderTarget(renderer);

  // Renderer color & shadow configuration
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = Boolean(enableShadows);
  renderer.shadowMap.type = isSoftwareGl ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // Compute golden-hour sun vector (West-Southwest, 18.5° elevation)
  const az = THREE.MathUtils.degToRad(SUN_AZIMUTH_DEG);
  const el = THREE.MathUtils.degToRad(SUN_ELEVATION_DEG);
  const sunDirection = new THREE.Vector3(
    Math.sin(az) * Math.cos(el),
    Math.sin(el),
    -Math.cos(az) * Math.cos(el)
  ).normalize();

  const lightBasis = buildLightBasis(sunDirection);
  let shadowMapSize = Math.max(256, initialShadowSize || SHADOW_MAP_SIZE);
  let shadowTexelSize = (SHADOW_HALF_EXTENT * 2) / shadowMapSize;

  // Subtle warm atmospheric haze for aerial perspective without muddy wash
  scene.fog = new THREE.FogExp2(SUNSET_COLORS.fog, 0.00036);
  scene.background = new THREE.Color('#3d4868');

  // Sunset Sky Dome
  const skyGeo = new THREE.SphereGeometry(4800, 48, 32);
  const skyMat = createSunsetSkyMaterial(sunDirection, true);
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.name = 'SunsetSkyDome';
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -1000;
  scene.add(skyMesh);

  // Balanced PMREM environment map generated from sunset gradient dome (guarded for lost/limited contexts)
  let envRT = null;
  if (gl && !gl.isContextLost() && !isSoftwareGl && canUseHalfFloat) {
    let pmremGenerator = null;
    let envGeo = null;
    let envMat = null;
    try {
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envGeo = new THREE.SphereGeometry(100, 32, 20);
      envMat = createSunsetSkyMaterial(sunDirection, false);
      const envDome = new THREE.Mesh(envGeo, envMat);
      envScene.add(envDome);
      envRT = pmremGenerator.fromScene(envScene, 0.04);
      if (envRT?.texture && !gl.isContextLost()) {
        scene.environment = envRT.texture;
      }
    } catch (err) {
      console.warn('PMREM ortam haritası oluşturulamadı:', err);
      envRT?.dispose?.();
      envRT = null;
    } finally {
      envGeo?.dispose?.();
      envMat?.dispose?.();
      pmremGenerator?.dispose?.();
    }
  }

  // Primary golden-hour key sunlight with crisp shadow frustum following the car
  const sunLight = new THREE.DirectionalLight(0xffd2a1, 2.95);
  sunLight.name = 'SunsetKeyLight';
  sunLight.castShadow = Boolean(enableShadows);
  sunLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  sunLight.shadow.camera.left = -SHADOW_HALF_EXTENT;
  sunLight.shadow.camera.right = SHADOW_HALF_EXTENT;
  sunLight.shadow.camera.top = SHADOW_HALF_EXTENT;
  sunLight.shadow.camera.bottom = -SHADOW_HALF_EXTENT;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 620;
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.normalBias = 0.035;
  sunLight.position.copy(sunDirection).multiplyScalar(SHADOW_DISTANCE);
  sunLight.target.position.set(0, 0, 0);
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Natural cool atmospheric sky fill light so shadowed facades, cars, and asphalt stay realistic
  const fillLight = new THREE.DirectionalLight(0xaec6e6, 1.04);
  fillLight.name = 'TwilightFillLight';
  fillLight.castShadow = false;
  fillLight.position.set(-sunDirection.x, 0.65, -sunDirection.z).normalize().multiplyScalar(220);
  scene.add(fillLight);

  // Hemisphere sky/ground bounce for lifelike outdoor shadow ambient
  const hemiLight = new THREE.HemisphereLight(
    SUNSET_COLORS.hemiSky,
    SUNSET_COLORS.hemiGround,
    1.02
  );
  hemiLight.name = 'SunsetHemiLight';
  scene.add(hemiLight);

  // Postprocessing pipeline: Render -> subtle Bloom -> ACES + sRGB OutputPass
  // Only instantiated when HalfFloat render targets are supported and bloom is enabled.
  let composer = null;
  let bloomPass = null;
  let outputPass = null;
  let composerFailed = false;

  function ensureComposer(strength = bloomStrength) {
    if (composer) return true;
    if (composerFailed || !canUseHalfFloat || !gl || gl.isContextLost()) return false;

    try {
      const initialSize = renderer.getSize(new THREE.Vector2());
      const width = Math.max(1, initialSize.x || window.innerWidth);
      const height = Math.max(1, initialSize.y || window.innerHeight);

      const nextComposer = new EffectComposer(renderer);
      nextComposer.setPixelRatio(renderer.getPixelRatio());
      nextComposer.setSize(width, height);

      if (!isRenderTargetComplete(renderer, nextComposer.renderTarget1)) {
        nextComposer.dispose?.();
        composerFailed = true;
        return false;
      }

      const renderPass = new RenderPass(scene, camera);
      nextComposer.addPass(renderPass);

      const nextBloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        strength,
        0.32,
        0.91
      );
      nextComposer.addPass(nextBloomPass);

      const nextOutputPass = new OutputPass();
      nextComposer.addPass(nextOutputPass);

      composer = nextComposer;
      bloomPass = nextBloomPass;
      outputPass = nextOutputPass;
      return true;
    } catch (err) {
      console.warn('Postprocessing pipeline devre dışı bırakıldı:', err);
      composerFailed = true;
      composer = null;
      bloomPass = null;
      outputPass = null;
      return false;
    }
  }

  if (enableBloom && !isSoftwareGl && canUseHalfFloat) {
    ensureComposer(bloomStrength);
  }

  function setBloomEnabled(enabled, strength = bloomStrength) {
    if (enabled && canUseHalfFloat && !composerFailed && gl && !gl.isContextLost()) {
      if (ensureComposer(strength)) {
        bloomPass.enabled = true;
        bloomPass.strength = strength;
      }
    } else if (bloomPass) {
      bloomPass.enabled = false;
      bloomPass.strength = strength;
    }
  }

  function setShadowMapSize(nextSize) {
    const clamped = Math.max(256, nextSize || SHADOW_MAP_SIZE);
    if (clamped === shadowMapSize) return;
    shadowMapSize = clamped;
    shadowTexelSize = (SHADOW_HALF_EXTENT * 2) / shadowMapSize;
    sunLight.shadow.map?.dispose?.();
    sunLight.shadow.map = null;
    sunLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  }

  function render() {
    if (!gl || gl.isContextLost()) return;
    if (composer && bloomPass?.enabled) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  // Scratch vectors to avoid per-frame allocations
  const _target = new THREE.Vector3();
  const _snapped = new THREE.Vector3();

  function update(targetPos, elapsed = 0) {
    // Keep sky dome centered on active camera
    if (camera) {
      skyMesh.position.copy(camera.position);
    }

    // Gently drift wispy twilight clouds
    skyMat.uniforms.uTime.value = elapsed;

    // Move & snap shadow frustum center to texel grid to prevent shimmering while driving
    if (targetPos) {
      _target.set(targetPos.x || 0, targetPos.y || 0, targetPos.z || 0);
      const projRight = Math.round(_target.dot(lightBasis.right) / shadowTexelSize) * shadowTexelSize;
      const projUp = Math.round(_target.dot(lightBasis.up) / shadowTexelSize) * shadowTexelSize;
      const projFwd = _target.dot(lightBasis.forward);

      _snapped
        .set(0, 0, 0)
        .addScaledVector(lightBasis.right, projRight)
        .addScaledVector(lightBasis.up, projUp)
        .addScaledVector(lightBasis.forward, projFwd);

      sunLight.target.position.copy(_snapped);
      sunLight.position.copy(_snapped).addScaledVector(sunDirection, SHADOW_DISTANCE);
      sunLight.target.updateMatrixWorld();
    }
  }

  function resize(newWidth, newHeight) {
    if (!composer || !bloomPass) return;
    const w = Math.max(1, newWidth);
    const h = Math.max(1, newHeight);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
  }

  function dispose() {
    scene.remove(skyMesh);
    scene.remove(sunLight);
    scene.remove(sunLight.target);
    scene.remove(fillLight);
    scene.remove(hemiLight);

    if (envRT && scene.environment === envRT.texture) {
      scene.environment = null;
    }

    skyGeo.dispose();
    skyMat.dispose();
    envRT?.dispose?.();
    bloomPass?.dispose?.();
    outputPass?.dispose?.();
    composer?.dispose?.();
  }

  return {
    get composer() {
      return composer;
    },
    get bloomPass() {
      return bloomPass;
    },
    sunLight,
    fillLight,
    hemiLight,
    skyMesh,
    sunDirection,
    canUseHalfFloat,
    setBloomEnabled,
    setShadowMapSize,
    render,
    update,
    resize,
    dispose,
  };
}
