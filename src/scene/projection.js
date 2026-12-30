import { MAP_CONFIG } from './config.js';

// Accurate WGS84 local tangent plane projection centered on Hacı Osman Mahallesi.
// Coordinate system (right-handed Three.js):
//   +X = East (+lon)
//   +Y = Up
//   +Z = South (-lat), -Z = North (+lat)
// Note: When converting a 2D THREE.Shape rotated by rotateX(-Math.PI / 2),
// pass (worldX, -worldZ) so shape local +Z extrudes along world +Y (up).

const DEG_TO_RAD = Math.PI / 180;

export class LocalProjection {
  constructor(originLat = MAP_CONFIG.originLat, originLon = MAP_CONFIG.originLon) {
    this.originLat = originLat;
    this.originLon = originLon;
    const phi = originLat * DEG_TO_RAD;
    // WGS84 meters per degree of latitude and longitude at origin
    this.metersPerDegLat =
      111132.92 -
      559.82 * Math.cos(2 * phi) +
      1.175 * Math.cos(4 * phi) -
      0.0023 * Math.cos(6 * phi);
    this.metersPerDegLon =
      111412.84 * Math.cos(phi) -
      93.5 * Math.cos(3 * phi) +
      0.118 * Math.cos(5 * phi);
  }

  latLonToLocal(lat, lon) {
    const x = (lon - this.originLon) * this.metersPerDegLon;
    const z = -(lat - this.originLat) * this.metersPerDegLat;
    return { x, z };
  }

  localToLatLon(x, z) {
    const lon = this.originLon + x / this.metersPerDegLon;
    const lat = this.originLat - z / this.metersPerDegLat;
    return { lat, lon };
  }
}

export function polygonArea2D(points) {
  let area = 0;
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    area += a.x * b.z - b.x * a.z;
  }
  return Math.abs(area) * 0.5;
}

export function signedArea2D(points) {
  let area = 0;
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    area += a.x * b.z - b.x * a.z;
  }
  return area * 0.5;
}

export function polygonCentroid(points) {
  let cx = 0;
  let cz = 0;
  const n = points.length;
  if (n === 0) return { x: 0, z: 0 };
  for (let i = 0; i < n; i++) {
    cx += points[i].x;
    cz += points[i].z;
  }
  return { x: cx / n, z: cz / n };
}

export function pointInPolygon(px, pz, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const zi = poly[i].z;
    const xj = poly[j].x;
    const zj = poly[j].z;
    const intersect =
      zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Compute simple deterministic hash from string/number for consistent procedural randomness
export function hashString(str) {
  let h = 2166136261 >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
