// Scalable quality profiles (DÜŞÜK / ORTA / YÜKSEK / ULTRA) with dynamic pixel ratio,
// shadow map control, bloom toggle, LOD distance, and optional FPS auto-adjustment.

import { resolveDefaultQuality } from './inputState.js';

export const QUALITY_PROFILES = {
  low: {
    id: 'low',
    label: 'DÜŞÜK',
    pixelRatioCap: 1.0,
    shadows: false,
    shadowMapSize: 512,
    bloom: false,
    bloomStrength: 0.0,
    lodDistance: 120,
    fogDensity: 0.00038,
  },
  medium: {
    id: 'medium',
    label: 'ORTA',
    pixelRatioCap: 1.25,
    shadows: true,
    shadowMapSize: 1024,
    bloom: true,
    bloomStrength: 0.10,
    lodDistance: 200,
    fogDensity: 0.00034,
  },
  high: {
    id: 'high',
    label: 'YÜKSEK',
    pixelRatioCap: 1.5,
    shadows: true,
    shadowMapSize: 2048,
    bloom: true,
    bloomStrength: 0.14,
    lodDistance: 320,
    fogDensity: 0.00031,
  },
  ultra: {
    id: 'ultra',
    label: 'ULTRA',
    pixelRatioCap: 2.0,
    shadows: true,
    shadowMapSize: 2048,
    bloom: true,
    bloomStrength: 0.18,
    lodDistance: 500,
    fogDensity: 0.00028,
  },
};

export const PROFILE_ORDER = ['low', 'medium', 'high', 'ultra'];

export function detectSoftwareGl(renderer) {
  try {
    const gl = renderer?.getContext?.();
    if (!gl || gl.isContextLost()) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(name);
  } catch {
    return false;
  }
}

export function createQualityManager({
  renderer,
  scene,
  atmosphere,
  prototypeGroup = null,
  buildingData = null,
  initialProfile = null,
  isMobile = false,
} = {}) {
  const isSoftwareGl = detectSoftwareGl(renderer);
  let activeId = resolveDefaultQuality({
    isSoftwareGl,
    isMobile,
    requestedQuality: initialProfile,
    availableProfiles: Object.keys(QUALITY_PROFILES),
  });

  let autoAdjust = false;
  let frameCount = 0;
  let accumTime = 0;
  let lastFps = 0;

  function applyProfile(profileId) {
    const p = QUALITY_PROFILES[profileId] || QUALITY_PROFILES.high;
    activeId = p.id;

    if (renderer) {
      const targetRatio = isSoftwareGl ? 1.0 : Math.min(window.devicePixelRatio || 1, p.pixelRatioCap);
      if (Math.abs(renderer.getPixelRatio() - targetRatio) > 0.01) {
        renderer.setPixelRatio(targetRatio);
      }
      const size = { x: 0, y: 0, set(x, y) { this.x = x; this.y = y; return this; } };
      renderer.getSize(size);
      if (size.x !== window.innerWidth || size.y !== window.innerHeight) {
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
      renderer.shadowMap.enabled = !!p.shadows;
    }

    if (atmosphere) {
      if (atmosphere.sunLight) {
        atmosphere.sunLight.castShadow = !!p.shadows;
        if (p.shadows) {
          if (atmosphere.setShadowMapSize) {
            atmosphere.setShadowMapSize(p.shadowMapSize);
          } else if (atmosphere.sunLight.shadow.mapSize.x !== p.shadowMapSize) {
            atmosphere.sunLight.shadow.map?.dispose?.();
            atmosphere.sunLight.shadow.map = null;
            atmosphere.sunLight.shadow.mapSize.set(p.shadowMapSize, p.shadowMapSize);
          }
        }
      }
      if (atmosphere.setBloomEnabled) {
        atmosphere.setBloomEnabled(!!p.bloom, p.bloomStrength);
      } else if (atmosphere.bloomPass) {
        atmosphere.bloomPass.enabled = !!p.bloom;
        atmosphere.bloomPass.strength = p.bloomStrength;
      }
      atmosphere.resize?.(window.innerWidth, window.innerHeight);
    }

    if (scene?.fog && 'density' in scene.fog) {
      scene.fog.density = p.fogDensity;
    }

    return p;
  }

  function update(dt, cameraPos) {
    // Distance-based LOD toggle for prototype detail accents & neighborhood building LOD cells
    const p = QUALITY_PROFILES[activeId];
    if (cameraPos) {
      buildingData?.updateLod?.(cameraPos, p.lodDistance);
      if (prototypeGroup?.userData?.lodGroups) {
        const maxDistSq = p.lodDistance * p.lodDistance;
        for (const lg of prototypeGroup.userData.lodGroups) {
          const dx = cameraPos.x - lg.cx;
          const dz = cameraPos.z - lg.cz;
          lg.object.visible = dx * dx + dz * dz <= maxDistSq;
        }
      }
    }

    // Track rolling FPS (optional auto-adjuster if user enables it)
    frameCount++;
    accumTime += dt;
    if (accumTime >= 1.5) {
      lastFps = frameCount / accumTime;
      frameCount = 0;
      accumTime = 0;

      if (autoAdjust && !isSoftwareGl) {
        const idx = PROFILE_ORDER.indexOf(activeId);
        if (lastFps < 28 && idx > 0) {
          applyProfile(PROFILE_ORDER[idx - 1]);
        } else if (lastFps > 56 && idx < PROFILE_ORDER.length - 1) {
          applyProfile(PROFILE_ORDER[idx + 1]);
        }
      }
    }
  }

  function cycleProfile() {
    const idx = PROFILE_ORDER.indexOf(activeId);
    const next = PROFILE_ORDER[(idx + 1) % PROFILE_ORDER.length];
    return applyProfile(next);
  }

  applyProfile(activeId);

  return {
    isSoftwareGl,
    getProfile: () => QUALITY_PROFILES[activeId],
    getProfileId: () => activeId,
    getLastFps: () => lastFps,
    setProfile: applyProfile,
    cycleProfile,
    setAutoAdjust: (v) => {
      autoAdjust = !!v;
    },
    update,
  };
}
