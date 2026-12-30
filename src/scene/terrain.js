// Real Copernicus DEM GLO-30 terrain sampler for Hacı Osman Mahallesi, Körfez, Kocaeli.
// Provides smooth bilinear elevation queries, surface normals, and D-100 underpass elevation offset.

import * as THREE from 'three';

const DEFAULT_FLAT_NORMAL = new THREE.Vector3(0, 1, 0);

/**
 * Loads terrain_meta.json + terrain_heightmap.bin (float32le) from BASE_URL.
 * Falls back cleanly to a flat zero-elevation terrain object if unavailable.
 */
export async function loadTerrain(metaUrl, overrideBinUrl = null) {
  try {
    const metaRes = await fetch(metaUrl);
    if (!metaRes.ok) {
      throw new Error(`terrain_meta.json HTTP ${metaRes.status}`);
    }
    const meta = await metaRes.json();
    const binUrl =
      overrideBinUrl || `${import.meta.env.BASE_URL}${String(meta.file || 'data/terrain_heightmap.bin').replace(/^\/+/, '')}`;
    const binRes = await fetch(binUrl);
    if (!binRes.ok) {
      throw new Error(`terrain_heightmap.bin HTTP ${binRes.status}`);
    }
    const buf = await binRes.arrayBuffer();
    const expected = meta.cols * meta.rows;
    if (buf.byteLength < expected * 4) {
      throw new Error(`terrain_heightmap.bin size mismatch (${buf.byteLength} < ${expected * 4})`);
    }
    const heights = new Float32Array(buf, 0, expected);
    return createTerrainSampler(meta, heights);
  } catch (err) {
    console.warn('DEM arazi verisi yüklenemedi, düz zemin kullanılıyor:', err);
    return createFlatTerrain();
  }
}

export function createFlatTerrain() {
  return {
    loaded: false,
    meta: null,
    getTerrainHeight: () => 0,
    getAbsoluteElevation: () => 0,
    getTerrainNormal: (_x, _z, target = new THREE.Vector3()) => target.copy(DEFAULT_FLAT_NORMAL),
    getD100TunnelOffset: () => 0,
    getRoadElevation: (_x, _z, layerOffset = 0) => layerOffset,
    getSlopeStats: () => ({ min: 0, max: 0, span: 0 }),
  };
}

function createTerrainSampler(meta, heights) {
  const { minX, maxX, minZ, maxZ, cols, rows, gridStepM, originSmoothAslM = 0 } = meta;
  const invStep = 1 / (gridStepM || 25);
  const d100 = meta.d100Underpass || {
    xStart: -74.0,
    xEnd: -2.0,
    zCenter: 241.5,
    rampLenM: 75.0,
    depthM: 5.4,
    halfWidthM: 16.0,
  };

  function getTerrainHeight(x, z) {
    // Clamp gently to DEM grid border so distant horizon stays smooth
    const cx = x < minX ? minX : x > maxX ? maxX : x;
    const cz = z < minZ ? minZ : z > maxZ ? maxZ : z;

    const fx = (cx - minX) * invStep;
    const fz = (cz - minZ) * invStep;

    const c0 = Math.max(0, Math.min(cols - 2, Math.floor(fx)));
    const r0 = Math.max(0, Math.min(rows - 2, Math.floor(fz)));
    const tx = fx - c0;
    const tz = fz - r0;

    const row0 = r0 * cols;
    const row1 = (r0 + 1) * cols;

    const h00 = heights[row0 + c0];
    const h10 = heights[row0 + c0 + 1];
    const h01 = heights[row1 + c0];
    const h11 = heights[row1 + c0 + 1];

    const top = h00 + (h10 - h00) * tx;
    const bot = h01 + (h11 - h01) * tx;
    return top + (bot - top) * tz;
  }

  function getAbsoluteElevation(x, z) {
    return getTerrainHeight(x, z) + originSmoothAslM;
  }

  function getTerrainNormal(x, z, target = new THREE.Vector3()) {
    const eps = 2.0;
    const hL = getTerrainHeight(x - eps, z);
    const hR = getTerrainHeight(x + eps, z);
    const hD = getTerrainHeight(x, z - eps);
    const hU = getTerrainHeight(x, z + eps);
    const dx = (hR - hL) / (2 * eps);
    const dz = (hU - hD) / (2 * eps);
    return target.set(-dx, 1, -dz).normalize();
  }

  /**
   * Returns smooth depression (<= 0) for D-100 tunnel ways (OSM 841022980 & 841022982)
   * without carving abrupt craters into perpendicular neighborhood surface streets.
   */
  function getD100TunnelOffset(x, z) {
    const centerZ = 241.0 + (x + 38.0) * 0.116;
    const dz = Math.abs(z - centerZ);
    const halfW = Math.max(d100.halfWidthM || 16.0, 17.5);
    if (dz > halfW) return 0;

    const ramp = d100.rampLenM || 75.0;
    let longFactor = 0;
    if (x >= d100.xStart && x <= d100.xEnd) {
      longFactor = 1.0;
    } else if (x >= d100.xStart - ramp && x < d100.xStart) {
      const t = (x - (d100.xStart - ramp)) / ramp;
      longFactor = 0.5 - 0.5 * Math.cos(t * Math.PI);
    } else if (x > d100.xEnd && x <= d100.xEnd + ramp) {
      const t = (d100.xEnd + ramp - x) / ramp;
      longFactor = 0.5 - 0.5 * Math.cos(t * Math.PI);
    } else {
      return 0;
    }

    const latT = dz / halfW;
    const latFactor = latT < 0.85 ? 1.0 : 0.5 + 0.5 * Math.cos(((latT - 0.85) / 0.15) * Math.PI);
    return -d100.depthM * longFactor * latFactor;
  }

  function getRoadElevation(x, z, layerOffset = 0, isD100Tunnel = false) {
    const base = getTerrainHeight(x, z) + layerOffset;
    return isD100Tunnel ? base + getD100TunnelOffset(x, z) : base;
  }

  function getSlopeStats() {
    return {
      min: meta.relMinM ?? 0,
      max: meta.relMaxM ?? 0,
      span: (meta.relMaxM ?? 0) - (meta.relMinM ?? 0),
      originAslM: originSmoothAslM,
    };
  }

  return {
    loaded: true,
    meta,
    getTerrainHeight,
    getAbsoluteElevation,
    getTerrainNormal,
    getD100TunnelOffset,
    getRoadElevation,
    getSlopeStats,
  };
}
