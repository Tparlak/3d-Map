import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYERS } from './config.js';
import {
  polygonArea2D,
  signedArea2D,
  polygonCentroid,
  pointInPolygon,
  hashString,
  seededRandom,
} from './projection.js';

const MIN_BUILDING_HEIGHT = 2.8;
const MAX_BUILDING_HEIGHT = 90.0;
const STOREFRONT_HEIGHT = 3.6;
const GROUND_PLINTH_HEIGHT = 3.2;

function parseMetricNumber(value) {
  if (value === undefined || value === null) return null;
  const cleaned = String(value).trim().replace(',', '.');
  const match = cleaned.match(/^-?\d+(\.\d+)?/);
  if (!match) return null;
  const num = parseFloat(match[0]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

// Clean ring: drop consecutive duplicate/near-zero points and closing duplicate
function cleanRing(raw) {
  if (!Array.isArray(raw) || raw.length < 3) return [];
  const pts = [];
  for (let i = 0; i < raw.length; i++) {
    const p = raw[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) continue;
    const prev = pts[pts.length - 1];
    if (prev && Math.hypot(p.x - prev.x, p.z - prev.z) < 0.08) continue;
    pts.push({ x: p.x, z: p.z });
  }
  while (pts.length >= 2) {
    const first = pts[0];
    const last = pts[pts.length - 1];
    if (Math.hypot(first.x - last.x, first.z - last.z) < 0.08) {
      pts.pop();
    } else {
      break;
    }
  }
  return pts.length >= 3 ? pts : [];
}

// Normalize winding: outer CCW viewed from +Y (signedArea2D < 0), hole CW (signedArea2D > 0)
function ensureRingWinding(ring, isHole) {
  const area = signedArea2D(ring);
  if (Math.abs(area) < 0.5) return [];
  if (!isHole && area > 0) return [...ring].reverse();
  if (isHole && area < 0) return [...ring].reverse();
  return ring;
}

function computeBounds(pts) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  return { minX, maxX, minZ, maxZ, width: maxX - minX, depth: maxZ - minZ };
}

function pointToSegmentDistSq(px, pz, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  if (lenSq < 1e-8) return (px - ax) ** 2 + (pz - az) ** 2;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
  const qx = ax + t * dx;
  const qz = az + t * dz;
  return (px - qx) ** 2 + (pz - qz) ** 2;
}

function isPointInsideBuilding(px, pz, outer, holes, minEdgeMargin = 0) {
  if (!pointInPolygon(px, pz, outer)) return false;
  for (let h = 0; h < holes.length; h++) {
    if (pointInPolygon(px, pz, holes[h])) return false;
  }
  if (minEdgeMargin > 0) {
    const mSq = minEdgeMargin * minEdgeMargin;
    const rings = [outer, ...holes];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i];
        const b = ring[(i + 1) % ring.length];
        if (pointToSegmentDistSq(px, pz, a.x, a.z, b.x, b.z) < mSq) return false;
      }
    }
  }
  return true;
}

// Compute minimum-area oriented bounding box from ring edges
function computeOBB(pts) {
  let bestArea = Infinity;
  let best = null;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const len = Math.hypot(ex, ez);
    if (len < 0.4) continue;
    const ux = ex / len;
    const uz = ez / len;
    const vx = -uz;
    const vz = ux;
    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;
    for (let j = 0; j < n; j++) {
      const p = pts[j];
      const du = p.x * ux + p.z * uz;
      const dv = p.x * vx + p.z * vz;
      if (du < minU) minU = du;
      if (du > maxU) maxU = du;
      if (dv < minV) minV = dv;
      if (dv > maxV) maxV = dv;
    }
    const w = maxU - minU;
    const d = maxV - minV;
    const area = w * d;
    if (area < bestArea) {
      bestArea = area;
      best = { ux, uz, vx, vz, minU, maxU, minV, maxV, w, d, area };
    }
  }
  if (!best) return null;
  // Ensure u-axis is the major (longer) axis
  if (best.d > best.w) {
    const oldUx = best.ux;
    const oldUz = best.uz;
    const oldMinU = best.minU;
    const oldMaxU = best.maxU;
    const oldW = best.w;
    best.ux = best.vx;
    best.uz = best.vz;
    best.vx = -oldUx;
    best.vz = -oldUz;
    best.minU = best.minV;
    best.maxU = best.maxV;
    best.minV = -oldMaxU;
    best.maxV = -oldMinU;
    best.w = best.d;
    best.d = oldW;
  }
  return best;
}

// Check if polygon is star-shaped from (cx, cz) for CCW outer ring (signedArea2D < 0)
function isStarShaped(outer, cx, cz) {
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i];
    const b = outer[(i + 1) % outer.length];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    // Outward-left inward check: for CCW XZ ring, interior is left => dz*(cx-ax) - dx*(cz-az) > 0
    const cross = dz * (cx - a.x) - dx * (cz - a.z);
    if (cross <= 0.05) return false;
  }
  return true;
}

function isConvexCCW(outer) {
  const n = outer.length;
  for (let i = 0; i < n; i++) {
    const a = outer[i];
    const b = outer[(i + 1) % n];
    const c = outer[(i + 2) % n];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const bcx = c.x - b.x;
    const bcz = c.z - b.z;
    // In XZ CCW (signedArea < 0), interior left turn means abz*bcx - abx*bcz >= -0.05
    if (abz * bcx - abx * bcz < -0.15) return false;
  }
  return true;
}

// Height determination hierarchy for Turkish Körfez neighborhood:
// 1) OSM explicit height -> 2) OSM building:levels -> 3) Overture external height/floors
// 4) Panoramax measured height -> 5) realistic Körfez heuristic fallback
function computeBuildingHeightWithSource(b, area, rand, realFacadeHeights, extHeightsMap) {
  const tags = b.tags || {};
  const bType = String(tags.building || 'yes').toLowerCase();

  // 1) Explicit OSM height tag
  const explicitH = parseMetricNumber(tags.height);
  if (explicitH !== null) {
    return {
      height: THREE.MathUtils.clamp(explicitH, MIN_BUILDING_HEIGHT, MAX_BUILDING_HEIGHT),
      source: 'osm_height',
      confidence: 'high',
    };
  }

  // 2) Explicit OSM building:levels tag
  const levels = parseMetricNumber(tags['building:levels']);
  if (levels !== null) {
    const h = levels * 3.2 + 0.8 + 0.4; // 0.4m parapet/base payı
    return {
      height: THREE.MathUtils.clamp(h, MIN_BUILDING_HEIGHT, MAX_BUILDING_HEIGHT),
      source: 'osm_levels',
      confidence: 'high',
    };
  }

  // 2.3) External Overture Maps building height/floors (only if non-OSM external source added it)
  const extRec = b.id && extHeightsMap ? extHeightsMap[b.id] : null;
  if (extRec && (extRec.source === 'overture_height' || extRec.source === 'overture_floors') && Number.isFinite(extRec.height) && extRec.height > 0) {
    return {
      height: THREE.MathUtils.clamp(extRec.height, MIN_BUILDING_HEIGHT, MAX_BUILDING_HEIGHT),
      source: extRec.source,
      confidence: extRec.confidence || 'medium',
    };
  }

  // 2.5) Real facade height measured from Panoramax imagery (only when OSM/Overture tags are absent)
  const measuredH = b.id && realFacadeHeights ? realFacadeHeights[b.id] : null;
  if (Number.isFinite(measuredH) && measuredH > 0) {
    return {
      height: THREE.MathUtils.clamp(measuredH, MIN_BUILDING_HEIGHT, MAX_BUILDING_HEIGHT),
      source: 'panoramax_measured',
      confidence: 'high',
    };
  }

  // 3) Realistic Turkish Körfez neighborhood heuristics
  const res = (h) => ({ height: h, source: 'heuristic', confidence: 'low' });
  if (b.isMosque || bType === 'mosque') {
    return res(8.5 + rand() * 3.2); // 8.5–11.7m prayer hall (drum/dome/minarets sit above)
  }
  if (bType === 'apartments' || bType === 'residential') {
    if (area > 180) {
      const floors = 3 + Math.floor(rand() * 4); // 3–6 floors
      return res(floors * 3.15 + 0.8 + rand() * 0.6);
    }
    const floors = 2 + Math.floor(rand() * 3); // 2–4 floors
    return res(floors * 3.1 + 0.7 + rand() * 0.6);
  }
  if (bType === 'house' || bType === 'detached' || bType === 'semidetached_house') {
    return res(5.2 + rand() * 4.5); // 1.5–3 floors
  }
  if (bType === 'commercial' || bType === 'retail' || bType === 'office') {
    const floors = 2 + Math.floor(rand() * 4); // 2–5 floors
    return res(Math.min(17.0, floors * 3.2 + 0.8 + rand() * 0.6));
  }
  if (
    bType === 'school' ||
    bType === 'university' ||
    bType === 'college' ||
    bType === 'hospital' ||
    bType === 'public' ||
    bType === 'civic'
  ) {
    const floors = 2 + Math.floor(rand() * 3); // 2–4 floors
    return res(8.0 + (floors - 2) * 2.8 + rand() * 0.8);
  }
  if (bType === 'industrial' || bType === 'warehouse' || bType === 'factory') {
    return res(5.2 + rand() * 4.8); // 1–2 tall bays
  }
  if (
    bType === 'garage' ||
    bType === 'garages' ||
    bType === 'shed' ||
    bType === 'roof' ||
    bType === 'hut' ||
    bType === 'kiosk' ||
    bType === 'service'
  ) {
    return res(2.8 + rand() * 1.4);
  }

  // Generic `yes` based on footprint area
  if (area < 60) {
    return res(3.5 + rand() * 3.5); // 3.5–7.0m
  }
  if (area <= 150) {
    return res(6.5 + rand() * 6.5); // 6.5–13.0m
  }
  // Larger residential/mixed block (> 150 m²), with occasional 6-story block
  if (rand() < 0.16) {
    return res(18.2 + rand() * 2.2); // 6-story block
  }
  return res(10.0 + rand() * 8.5); // 10.0–18.5m
}

// Fast triangle-array builder so we don't allocate thousands of tiny BufferGeometries per wall
class GeometryBuilder {
  constructor() {
    this.pos = [];
    this.norm = [];
    this.uv = [];
  }

  addTri(ax, ay, az, bx, by, bz, cx, cy, cz, nx, ny, nz, u0, v0, u1, v1, u2, v2) {
    this.pos.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    this.norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.uv.push(u0, v0, u1, v1, u2, v2);
  }

  addAutoNormalTri(ax, ay, az, bx, by, bz, cx, cy, cz, u0, v0, u1, v1, u2, v2) {
    const ux = bx - ax;
    const uy = by - ay;
    const uz = bz - az;
    const vx = cx - ax;
    const vy = cy - ay;
    const vz = cz - az;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-8) return;
    nx /= len;
    ny /= len;
    nz /= len;
    this.addTri(ax, ay, az, bx, by, bz, cx, cy, cz, nx, ny, nz, u0, v0, u1, v1, u2, v2);
  }

  addQuadWall(ax, az, bx, bz, y0, y1, u0, u1, v0, v1) {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4 || y1 <= y0 + 1e-4) return;
    const nx = -dz / len;
    const nz = dx / len;
    // Outward winding for CCW outer (or CW hole) edge a -> b: (a0, b0, b1) and (a0, b1, a1)
    this.addTri(ax, y0, az, bx, y0, bz, bx, y1, bz, nx, 0, nz, u0, v0, u1, v0, u1, v1);
    this.addTri(ax, y0, az, bx, y1, bz, ax, y1, az, nx, 0, nz, u0, v0, u1, v1, u0, v1);
  }

  addOrientedBox(cx, cy, cz, sx, sy, sz, ux, uz, uvScale = 0.25) {
    const hx = sx * 0.5;
    const hy = sy * 0.5;
    const hz = sz * 0.5;
    const vx = -uz;
    const vz = ux;

    const pt = (lu, ly, lv) => [cx + ux * lu + vx * lv, cy + ly, cz + uz * lu + vz * lv];

    const p000 = pt(-hx, -hy, -hz);
    const p100 = pt(hx, -hy, -hz);
    const p101 = pt(hx, -hy, hz);
    const p001 = pt(-hx, -hy, hz);
    const p010 = pt(-hx, hy, -hz);
    const p110 = pt(hx, hy, -hz);
    const p111 = pt(hx, hy, hz);
    const p011 = pt(-hx, hy, hz);

    const su = sx * uvScale;
    const sv = sy * uvScale;
    const sd = sz * uvScale;

    const quad = (a, b, c, d, nx, ny, nz, uMax, vMax) => {
      this.addTri(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], nx, ny, nz, 0, 0, uMax, 0, uMax, vMax);
      this.addTri(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2], nx, ny, nz, 0, 0, uMax, vMax, 0, vMax);
    };

    // Front (+v), Back (-v), Right (+u), Left (-u), Top (+y), Bottom (-y)
    quad(p001, p101, p111, p011, vx, 0, vz, su, sv);
    quad(p100, p000, p010, p110, -vx, 0, -vz, su, sv);
    quad(p101, p100, p110, p111, ux, 0, uz, sd, sv);
    quad(p000, p001, p011, p010, -ux, 0, -uz, sd, sv);
    quad(p011, p111, p110, p010, 0, 1, 0, su, sd);
    quad(p000, p100, p101, p001, 0, -1, 0, su, sd);
  }

  get isEmpty() {
    return this.pos.length === 0;
  }

  toBufferGeometry() {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(this.norm, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    return geom;
  }
}

function normalizeForMerge(rawGeom) {
  const g = rawGeom.index ? rawGeom.toNonIndexed() : rawGeom.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    const count = g.attributes.position.count;
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
  }
  // Keep strictly identical attribute set: position, normal, uv
  for (const key of Object.keys(g.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }
  return g;
}

class MaterialBucket {
  constructor(material, { castShadow = true, receiveShadow = true } = {}) {
    this.material = material;
    this.castShadow = castShadow;
    this.receiveShadow = receiveShadow;
    this.builder = new GeometryBuilder();
    this.extraGeoms = [];
  }

  addGeometry(geom) {
    this.extraGeoms.push(normalizeForMerge(geom));
    geom.dispose();
  }

  buildMesh(name) {
    const parts = [];
    if (!this.builder.isEmpty) {
      parts.push(this.builder.toBufferGeometry());
    }
    for (let i = 0; i < this.extraGeoms.length; i++) {
      parts.push(this.extraGeoms[i]);
    }
    if (parts.length === 0) return null;

    let merged;
    if (parts.length === 1) {
      merged = parts[0];
    } else {
      merged = mergeGeometries(parts, false);
      for (const p of parts) p.dispose();
      if (!merged) return null;
    }

    const mesh = new THREE.Mesh(merged, this.material);
    mesh.name = name;
    mesh.castShadow = this.castShadow;
    mesh.receiveShadow = this.receiveShadow;
    return mesh;
  }
}

// Compute outward bisector-mitered parapet ring around outer perimeter
function addFlatParapet(outer, roofY, parapetH, thickness, builder) {
  const n = outer.length;
  const inner = [];
  for (let i = 0; i < n; i++) {
    const prev = outer[(i - 1 + n) % n];
    const curr = outer[i];
    const next = outer[(i + 1) % n];

    const d1x = curr.x - prev.x;
    const d1z = curr.z - prev.z;
    const l1 = Math.hypot(d1x, d1z);
    const d2x = next.x - curr.x;
    const d2z = next.z - curr.z;
    const l2 = Math.hypot(d2x, d2z);
    if (l1 < 1e-4 || l2 < 1e-4) {
      inner.push({ x: curr.x, z: curr.z });
      continue;
    }
    // Inward normals for CCW XZ outer ring are (dz, -dx)
    const n1x = d1z / l1;
    const n1z = -d1x / l1;
    const n2x = d2z / l2;
    const n2z = -d2x / l2;
    let mx = n1x + n2x;
    let mz = n1z + n2z;
    const mLen = Math.hypot(mx, mz);
    if (mLen < 1e-3) {
      inner.push({ x: curr.x + n1x * thickness, z: curr.z + n1z * thickness });
    } else {
      mx /= mLen;
      mz /= mLen;
      const denom = Math.max(0.45, mx * n1x + mz * n1z);
      const step = Math.min(thickness * 1.8, thickness / denom);
      inner.push({ x: curr.x + mx * step, z: curr.z + mz * step });
    }
  }

  const yTop = roofY + parapetH;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const oA = outer[i];
    const oB = outer[j];
    const iA = inner[i];
    const iB = inner[j];
    const edgeLen = Math.hypot(oB.x - oA.x, oB.z - oA.z);
    const uMax = edgeLen * 0.25;
    // Outer face
    builder.addQuadWall(oA.x, oA.z, oB.x, oB.z, roofY, yTop, 0, uMax, 0, parapetH * 0.3);
    // Inner face (reversed order faces inward)
    builder.addQuadWall(iB.x, iB.z, iA.x, iA.z, roofY - 0.02, yTop, 0, uMax, 0, parapetH * 0.3);
    // Top cap
    builder.addTri(
      oA.x, yTop, oA.z,
      oB.x, yTop, oB.z,
      iB.x, yTop, iB.z,
      0, 1, 0,
      0, 0, uMax, 0, uMax, 0.1
    );
    builder.addTri(
      oA.x, yTop, oA.z,
      iB.x, yTop, iB.z,
      iA.x, yTop, iA.z,
      0, 1, 0,
      0, 0, uMax, 0.1, 0, 0.1
    );
  }
}

// Triangulate flat roof polygon with holes into GeometryBuilder using world-meter UVs
function addFlatRoofCap(outer, holes, roofY, builder, tileScale = 6.0) {
  try {
    const contour = outer.map((p) => new THREE.Vector2(p.x, -p.z));
    const holeContours = holes.map((h) => h.map((p) => new THREE.Vector2(p.x, -p.z)));
    const allPts = [...contour];
    for (const h of holeContours) {
      for (const p of h) allPts.push(p);
    }
    const tris = THREE.ShapeUtils.triangulateShape(contour, holeContours);
    if (!tris || tris.length === 0) return false;
    for (let i = 0; i < tris.length; i++) {
      const [i0, i1, i2] = tris[i];
      const p0 = allPts[i0];
      const p1 = allPts[i1];
      const p2 = allPts[i2];
      // World XZ from shape (x, -z)
      let x0 = p0.x;
      let z0 = -p0.y;
      let x1 = p1.x;
      let z1 = -p1.y;
      let x2 = p2.x;
      let z2 = -p2.y;
      // Guarantee upward normal (+Y): ((p1-p0) x (p2-p0)).y = (z1-z0)*(x2-x0) - (x1-x0)*(z2-z0) > 0
      if ((z1 - z0) * (x2 - x0) - (x1 - x0) * (z2 - z0) < 0) {
        const tx = x1;
        const tz = z1;
        x1 = x2;
        z1 = z2;
        x2 = tx;
        z2 = tz;
      }
      builder.addTri(
        x0, roofY, z0,
        x1, roofY, z1,
        x2, roofY, z2,
        0, 1, 0,
        x0 / tileScale, z0 / tileScale,
        x1 / tileScale, z1 / tileScale,
        x2 / tileScale, z2 / tileScale
      );
    }
    return true;
  } catch {
    return false;
  }
}

// Crisp watertight hipped or gabled roof on near-rectangular footprints
function addRectPitchedRoof(obb, roofY, peakH, isGabled, tileBuilder, gableBuilder, tileScale = 4.2) {
  const eave = 0.3;
  const { ux, uz, vx, vz } = obb;
  const u0 = obb.minU - eave;
  const u1 = obb.maxU + eave;
  const v0 = obb.minV - eave;
  const v1 = obb.maxV + eave;
  const spanU = u1 - u0;
  const spanV = v1 - v0;
  const vMid = (v0 + v1) * 0.5;

  const toW = (u, v, y) => [ux * u + vx * v, y, uz * u + vz * v];

  // Corners in CCW order when viewed from +Y? Check u × v:
  // ux*vz - uz*vx = ux^2 + uz^2 = +1 => (u, v) is RIGHT-handed CW in XZ!
  // So CCW order in XZ viewed from +Y is: c0=(u0,v0) -> c3=(u0,v1) -> c2=(u1,v1) -> c1=(u1,v0).
  const c00 = toW(u0, v0, roofY);
  const c01 = toW(u0, v1, roofY);
  const c11 = toW(u1, v1, roofY);
  const c10 = toW(u1, v0, roofY);

  const hipInset = isGabled ? 0 : Math.min(spanV * 0.48, spanU * 0.36);
  const r0 = toW(u0 + hipInset, vMid, roofY + peakH);
  const r1 = toW(u1 - hipInset, vMid, roofY + peakH);

  const slopeUV = (pt) => {
    const du = pt[0] * ux + pt[2] * uz;
    const dv = pt[0] * vx + pt[2] * vz;
    return [du / tileScale, dv / tileScale];
  };

  const emitTri = (a, b, c) => {
    const uva = slopeUV(a);
    const uvb = slopeUV(b);
    const uvc = slopeUV(c);
    tileBuilder.addAutoNormalTri(
      a[0], a[1], a[2],
      b[0], b[1], b[2],
      c[0], c[1], c[2],
      uva[0], uva[1], uvb[0], uvb[1], uvc[0], uvc[1]
    );
  };

  // Side slope facing +v (c01 -> c11 -> r1 -> r0)
  emitTri(c01, c11, r1);
  emitTri(c01, r1, r0);

  // Side slope facing -v (c10 -> c00 -> r0 -> r1)
  emitTri(c10, c00, r0);
  emitTri(c10, r0, r1);

  if (isGabled) {
    // Triangular gable end walls (use neutral facade/plaster bucket)
    const addGable = (a, b, c) => {
      gableBuilder.addAutoNormalTri(
        a[0], a[1], a[2],
        b[0], b[1], b[2],
        c[0], c[1], c[2],
        0, 0, spanV * 0.12, 0, spanV * 0.06, peakH * 0.12
      );
    };
    addGable(c00, c01, r0);
    addGable(c11, c10, r1);
  } else {
    // Hipped triangular end slopes
    emitTri(c00, c01, r0);
    emitTri(c11, c10, r1);
  }

  // Dark underside eave soffit cap so looking up from street never sees hollow gap
  tileBuilder.addTri(c00[0], roofY, c00[2], c10[0], roofY, c10[2], c11[0], roofY, c11[2], 0, -1, 0, 0, 0, 1, 0, 1, 1);
  tileBuilder.addTri(c00[0], roofY, c00[2], c11[0], roofY, c11[2], c01[0], roofY, c01[2], 0, -1, 0, 0, 0, 1, 1, 0, 1);
}

// Star-shaped / convex polygonal pyramidal kiremit roof
function addPyramidalRoof(outer, cx, cz, roofY, peakH, builder, tileScale = 4.2) {
  const apex = [cx, roofY + peakH, cz];
  const n = outer.length;
  for (let i = 0; i < n; i++) {
    const a = outer[i];
    const b = outer[(i + 1) % n];
    const edgeLen = Math.hypot(b.x - a.x, b.z - a.z);
    if (edgeLen < 0.05) continue;
    const midX = (a.x + b.x) * 0.5;
    const midZ = (a.z + b.z) * 0.5;
    const slopeDist = Math.hypot(cx - midX, cz - midZ, peakH);
    builder.addAutoNormalTri(
      a.x, roofY, a.z,
      b.x, roofY, b.z,
      apex[0], apex[1], apex[2],
      0, 0,
      edgeLen / tileScale, 0,
      (edgeLen * 0.5) / tileScale, slopeDist / tileScale
    );
  }
}

// Add Turkish balcony (concrete slab + thin railing) along an eligible outward facade edge
function addBalconyOnEdge(a, b, yFloor, width, depth, concreteBuilder, railBuilder) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const len = Math.hypot(dx, dz);
  if (len < width + 1.4) return false;
  const ux = dx / len;
  const uz = dz / len;
  const nx = -uz; // outward normal for CCW outer ring
  const nz = ux;

  const mx = (a.x + b.x) * 0.5 + nx * (depth * 0.5);
  const mz = (a.z + b.z) * 0.5 + nz * (depth * 0.5);

  // Concrete floor slab
  concreteBuilder.addOrientedBox(mx, yFloor + 0.09, mz, width, 0.18, depth, ux, uz, 0.3);

  // Front railing bar/panel + two thin side panels
  const railH = 0.92;
  const railY = yFloor + 0.18 + railH * 0.5;
  const fx = mx + nx * (depth * 0.5 - 0.05);
  const fz = mz + nz * (depth * 0.5 - 0.05);
  railBuilder.addOrientedBox(fx, railY, fz, width, railH, 0.07, ux, uz, 0.5);

  // Side railing panels
  for (const side of [-1, 1]) {
    const sx = mx + ux * (side * (width * 0.5 - 0.04));
    const sz = mz + uz * (side * (width * 0.5 - 0.04));
    railBuilder.addOrientedBox(sx, railY, sz, 0.07, railH, depth, ux, uz, 0.5);
  }
  return true;
}

// Add Turkish rooftop solar water heater (güneş enerjisi)
function addSolarWaterHeater(x, y, z, angle, panelBuilder, tankBuilder, frameBuilder) {
  const ux = Math.cos(angle);
  const uz = Math.sin(angle);
  const vx = -uz;
  const vz = ux;

  // Support legs (short front legs at -v low end, tall rear legs under +v hot-water tank)
  frameBuilder.addOrientedBox(x, y + 0.34, z, 1.55, 0.08, 1.25, ux, uz, 1);
  frameBuilder.addOrientedBox(x - vx * 0.54, y + 0.2, z - vz * 0.54, 1.5, 0.4, 0.08, ux, uz, 1);
  frameBuilder.addOrientedBox(x + vx * 0.54, y + 0.56, z + vz * 0.54, 1.5, 1.12, 0.08, ux, uz, 1);

  // Tilted dark-blue solar collector panel (high end at +v under tank, low end at -v)
  const panelCenterX = x - vx * 0.08;
  const panelCenterZ = z - vz * 0.08;
  const pGeom = new THREE.BoxGeometry(1.75, 0.06, 1.45);
  const mat = new THREE.Matrix4();
  const rotY = new THREE.Matrix4().makeRotationY(-angle);
  const rotX = new THREE.Matrix4().makeRotationX(-0.52);
  mat.multiply(new THREE.Matrix4().makeTranslation(panelCenterX, y + 0.68, panelCenterZ));
  mat.multiply(rotY);
  mat.multiply(rotX);
  pGeom.applyMatrix4(mat);
  panelBuilder.addGeometry(pGeom);

  // White cylindrical hot water tank perched at high (+v) end of frame
  const tGeom = new THREE.CylinderGeometry(0.24, 0.24, 1.65, 8);
  const tMat = new THREE.Matrix4();
  tMat.multiply(new THREE.Matrix4().makeTranslation(x + vx * 0.56, y + 1.22, z + vz * 0.56));
  tMat.multiply(rotY);
  tMat.multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2));
  tGeom.applyMatrix4(tMat);
  tankBuilder.addGeometry(tGeom);
}

// Build Ottoman/Turkish mosque features (limestone drum, lead main/secondary domes, golden alem, minarets)
function addMosqueArchitecture({
  outer,
  holes,
  cx,
  cz,
  hallTopY,
  area,
  obb,
  rand,
  stoneBucket,
  leadBucket,
  goldBucket,
  glowBucket,
}) {
  const minSpan = obb ? Math.min(obb.w, obb.d) : Math.sqrt(area);
  const domeR = THREE.MathUtils.clamp(minSpan * 0.34, 3.2, 8.2);
  const drumH = THREE.MathUtils.clamp(domeR * 0.38, 1.6, 3.2);

  // Drum (octagonal/12-sided stone collar)
  const drumGeom = new THREE.CylinderGeometry(domeR * 1.03, domeR * 1.08, drumH, 12);
  drumGeom.translate(cx, hallTopY + drumH * 0.5 - 0.1, cz);
  stoneBucket.addGeometry(drumGeom);

  // Subtle glowing drum clerestory window band
  const bandGeom = new THREE.CylinderGeometry(domeR * 1.055, domeR * 1.055, drumH * 0.28, 12, 1, true);
  bandGeom.translate(cx, hallTopY + drumH * 0.52, cz);
  glowBucket.addGeometry(bandGeom);

  // Main blue-gray lead dome (kurşun kubbe)
  const domeGeom = new THREE.SphereGeometry(domeR, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.54);
  domeGeom.translate(cx, hallTopY + drumH - 0.15, cz);
  leadBucket.addGeometry(domeGeom);

  // Golden finial spire (alem) atop main dome
  const alemBaseY = hallTopY + drumH + domeR * 0.96;
  const spireGeom = new THREE.ConeGeometry(0.11, 2.2, 6);
  spireGeom.translate(cx, alemBaseY + 1.05, cz);
  goldBucket.addGeometry(spireGeom);
  const orbGeom = new THREE.SphereGeometry(0.24, 8, 6);
  orbGeom.translate(cx, alemBaseY + 0.55, cz);
  goldBucket.addGeometry(orbGeom);
  const cresGeom = new THREE.TorusGeometry(0.26, 0.045, 6, 12, Math.PI * 1.35);
  cresGeom.rotateZ(Math.PI * 0.82);
  cresGeom.translate(cx, alemBaseY + 2.2, cz);
  goldBucket.addGeometry(cresGeom);

  // Secondary flanking lead domes along major axis for larger mosques
  if (obb && obb.w > domeR * 2.9) {
    const subR = domeR * 0.42;
    const dist = domeR * 0.95 + subR * 0.55;
    for (const sign of [-1, 1]) {
      const sx = cx + obb.ux * sign * dist;
      const sz = cz + obb.uz * sign * dist;
      if (isPointInsideBuilding(sx, sz, outer, holes, subR * 0.4)) {
        const sdGeom = new THREE.SphereGeometry(subR, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
        sdGeom.translate(sx, hallTopY + 0.1, sz);
        leadBucket.addGeometry(sdGeom);
      }
    }
  }

  // Minaret placement: 2 for large mosques (> 240 m²), 1 otherwise
  const minaretCount = area > 240 ? 2 : 1;
  const minaretHeight = THREE.MathUtils.clamp(hallTopY + 20 + domeR * 1.3, 28, 42);
  const ux = obb ? obb.ux : 1;
  const uz = obb ? obb.uz : 0;
  const vx = obb ? obb.vx : 0;
  const vz = obb ? obb.vz : 1;
  const halfU = obb ? obb.w * 0.5 : Math.sqrt(area) * 0.5;
  const halfV = obb ? obb.d * 0.5 : Math.sqrt(area) * 0.5;

  const spots =
    minaretCount === 2
      ? [
          { x: cx + ux * (halfU + 1.1) + vx * (halfV + 0.6), z: cz + uz * (halfU + 1.1) + vz * (halfV + 0.6) },
          { x: cx + ux * (halfU + 1.1) - vx * (halfV + 0.6), z: cz + uz * (halfU + 1.1) - vz * (halfV + 0.6) },
        ]
      : [{ x: cx + ux * (halfU + 1.2) + vx * (halfV + 0.4), z: cz + uz * (halfU + 1.2) + vz * (halfV + 0.4) }];

  for (let m = 0; m < spots.length; m++) {
    const mx = spots[m].x;
    const mz = spots[m].z;
    const baseY = LAYERS.buildingBase;
    const baseH = Math.min(8.5, hallTopY * 0.85);
    const collarH = 2.1;
    const shaftH = minaretHeight - baseH - collarH - 6.8;
    const coneH = 6.2;

    // Square base (kaide)
    const kaide = new THREE.BoxGeometry(2.6, baseH, 2.6);
    kaide.translate(mx, baseY + baseH * 0.5, mz);
    stoneBucket.addGeometry(kaide);

    // Tapered transition collar (küp)
    const collar = new THREE.CylinderGeometry(1.02, 1.55, collarH, 8);
    collar.translate(mx, baseY + baseH + collarH * 0.5, mz);
    stoneBucket.addGeometry(collar);

    // Slender cylindrical shaft (gövde)
    const shaftBaseY = baseY + baseH + collarH;
    const shaft = new THREE.CylinderGeometry(0.76, 0.96, shaftH, 12);
    shaft.translate(mx, shaftBaseY + shaftH * 0.5, mz);
    stoneBucket.addGeometry(shaft);

    // Balcony (şerefe) with warm glowing ring
    const serefeY = shaftBaseY + shaftH * 0.84;
    const serefeFloor = new THREE.CylinderGeometry(1.38, 0.92, 0.9, 12);
    serefeFloor.translate(mx, serefeY, mz);
    stoneBucket.addGeometry(serefeFloor);
    const serefeRail = new THREE.CylinderGeometry(1.36, 1.36, 0.72, 12, 1, true);
    serefeRail.translate(mx, serefeY + 0.78, mz);
    stoneBucket.addGeometry(serefeRail);
    const glowRing = new THREE.TorusGeometry(1.39, 0.08, 6, 16);
    glowRing.rotateX(Math.PI / 2);
    glowRing.translate(mx, serefeY + 0.36, mz);
    glowBucket.addGeometry(glowRing);

    // Conical lead roof (külah)
    const coneBaseY = shaftBaseY + shaftH;
    const cone = new THREE.ConeGeometry(0.84, coneH, 12);
    cone.translate(mx, coneBaseY + coneH * 0.5, mz);
    leadBucket.addGeometry(cone);

    // Golden finial (alem)
    const mAlemY = coneBaseY + coneH;
    const mSpire = new THREE.ConeGeometry(0.08, 1.7, 6);
    mSpire.translate(mx, mAlemY + 0.8, mz);
    goldBucket.addGeometry(mSpire);
    const mOrb = new THREE.SphereGeometry(0.16, 6, 6);
    mOrb.translate(mx, mAlemY + 0.45, mz);
    goldBucket.addGeometry(mOrb);
  }
}

const EDGE_MATCH_TOL = 0.35;

function findMatchingFacadeEdge(candidates, usedIndices, ax, az, bx, bz) {
  if (!Array.isArray(candidates) || candidates.length === 0) return null;
  let bestIdx = -1;
  let bestErr = Infinity;
  let bestReversed = false;

  for (let i = 0; i < candidates.length; i++) {
    if (usedIndices.has(i)) continue;
    const e = candidates[i];
    if (!e || !Number.isFinite(e.ax) || !Number.isFinite(e.az) || !Number.isFinite(e.bx) || !Number.isFinite(e.bz)) {
      continue;
    }
    const fwdErr = Math.max(
      Math.abs(ax - e.ax),
      Math.abs(az - e.az),
      Math.abs(bx - e.bx),
      Math.abs(bz - e.bz)
    );
    if (fwdErr <= EDGE_MATCH_TOL && fwdErr < bestErr) {
      bestErr = fwdErr;
      bestIdx = i;
      bestReversed = false;
    }
    const revErr = Math.max(
      Math.abs(ax - e.bx),
      Math.abs(az - e.bz),
      Math.abs(bx - e.ax),
      Math.abs(bz - e.az)
    );
    if (revErr <= EDGE_MATCH_TOL && revErr < bestErr) {
      bestErr = revErr;
      bestIdx = i;
      bestReversed = true;
    }
  }

  if (bestIdx === -1) return null;
  usedIndices.add(bestIdx);
  return { edge: candidates[bestIdx], reversed: bestReversed };
}

export function buildBuildings({
  osmData,
  textures,
  realFacades = null,
  terrain = null,
  buildingHeightsExt = null,
  pbrSets = null,
  prototypeCorridor = null,
  scene,
}) {
  const group = new THREE.Group();
  group.name = 'buildings';

  const terrainY = terrain?.loaded ? (x, z) => terrain.getTerrainHeight(x, z) : () => 0;
  const rawBuildings = Array.isArray(osmData?.buildings) ? osmData.buildings : [];
  const realFacadeEdges = realFacades?.edges || null;
  const realFacadeHeights = realFacades?.buildingHeights || null;
  const realFacadeTextures = Array.isArray(realFacades?.textures) ? realFacades.textures : [];
  const extHeightsMap = buildingHeightsExt?.buildings || null;
  const pbrRoof = pbrSets?.roof_tile || null;

  // Shared materials for roofs, architectural details, rooftop props, and mosques
  const roofTileMat = new THREE.MeshStandardMaterial({
    name: 'roof_kiremit',
    color: pbrRoof?.map ? 0xffdfc8 : 0xffffff,
    map: pbrRoof?.map || textures.roofTile.map,
    normalMap: pbrRoof?.normalMap || null,
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughnessMap: pbrRoof?.roughnessMap || textures.roofTile.roughnessMap,
    roughness: 0.92,
    metalness: 0.02,
  });
  const roofFlatMat = new THREE.MeshStandardMaterial({
    name: 'roof_flat_concrete',
    map: textures.roofFlat.map,
    roughnessMap: textures.roofFlat.roughnessMap,
    roughness: 1.0,
    metalness: 0.02,
  });
  const concreteTrimMat = new THREE.MeshStandardMaterial({
    name: 'building_concrete_trim',
    color: 0xd0c6b6,
    roughness: 0.86,
    metalness: 0.02,
  });
  const balconyRailMat = new THREE.MeshStandardMaterial({
    name: 'building_balcony_rail',
    color: 0x565d6a,
    roughness: 0.46,
    metalness: 0.35,
  });
  const rooftopBoxMat = new THREE.MeshStandardMaterial({
    name: 'rooftop_elevator_box',
    color: 0xc2b8a8,
    roughness: 0.88,
    metalness: 0.03,
  });
  const acUnitMat = new THREE.MeshStandardMaterial({
    name: 'rooftop_ac_unit',
    color: 0xd4d2cd,
    roughness: 0.65,
    metalness: 0.25,
  });
  const solarPanelMat = new THREE.MeshStandardMaterial({
    name: 'rooftop_solar_panel',
    color: 0x1b2c4a,
    roughness: 0.2,
    metalness: 0.65,
  });
  const solarTankMat = new THREE.MeshStandardMaterial({
    name: 'rooftop_solar_tank',
    color: 0xedeae2,
    roughness: 0.36,
    metalness: 0.35,
  });
  const solarFrameMat = new THREE.MeshStandardMaterial({
    name: 'rooftop_solar_frame',
    color: 0x454950,
    roughness: 0.55,
    metalness: 0.65,
  });
  const mosqueStoneMat = new THREE.MeshStandardMaterial({
    name: 'mosque_stone',
    map: textures.mosqueStone.map,
    roughnessMap: textures.mosqueStone.roughnessMap,
    roughness: 1.0,
    metalness: 0.02,
  });
  const mosqueLeadMat = new THREE.MeshStandardMaterial({
    name: 'mosque_lead',
    map: textures.mosqueLead.map,
    roughnessMap: textures.mosqueLead.roughnessMap,
    roughness: 0.68,
    metalness: 0.42,
  });
  const mosqueGoldMat = new THREE.MeshStandardMaterial({
    name: 'mosque_gold',
    color: 0xd9a84e,
    roughness: 0.28,
    metalness: 0.85,
  });
  const mosqueGlowMat = new THREE.MeshStandardMaterial({
    name: 'mosque_glow',
    color: 0xffd58f,
    emissive: new THREE.Color(0xffc970),
    emissiveIntensity: 1.45,
    roughness: 0.35,
    metalness: 0.0,
  });

  // Material buckets for merging
  const facadeBuckets = textures.facadeStyles.map((s) => new MaterialBucket(s.material));
  const groundBuckets = textures.facadeStyles.map((s) => new MaterialBucket(s.groundMaterial));
  const storefrontBuckets = textures.storefrontStyles.map((s) => new MaterialBucket(s.material));
  const realFacadeBuckets = realFacadeTextures.map((tex, i) => {
    if (!tex) return null;
    const mat = new THREE.MeshStandardMaterial({
      name: `real_facade_atlas_${i}`,
      map: tex,
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.78,
    });
    return new MaterialBucket(mat);
  });

  const roofTileBucket = new MaterialBucket(roofTileMat);
  const roofFlatBucket = new MaterialBucket(roofFlatMat);
  const concreteTrimBucket = new MaterialBucket(concreteTrimMat);
  const balconyRailBucket = new MaterialBucket(balconyRailMat, { castShadow: true, receiveShadow: true });
  const rooftopBoxBucket = new MaterialBucket(rooftopBoxMat, { castShadow: true, receiveShadow: true });
  const acUnitBucket = new MaterialBucket(acUnitMat, { castShadow: false, receiveShadow: true });
  const solarPanelBucket = new MaterialBucket(solarPanelMat, { castShadow: false, receiveShadow: true });
  const solarTankBucket = new MaterialBucket(solarTankMat, { castShadow: false, receiveShadow: true });
  const solarFrameBucket = new MaterialBucket(solarFrameMat, { castShadow: false, receiveShadow: true });

  const mosqueStoneBucket = new MaterialBucket(mosqueStoneMat);
  const mosqueLeadBucket = new MaterialBucket(mosqueLeadMat);
  const mosqueGoldBucket = new MaterialBucket(mosqueGoldMat);
  const mosqueGlowBucket = new MaterialBucket(mosqueGlowMat, { castShadow: false, receiveShadow: false });

  const colliders = [];
  const buildingsMeta = [];

  const stats = {
    total: rawBuildings.length,
    extruded: 0,
    mosques: 0,
    pitchedRoofs: 0,
    flatRoofs: 0,
    balconies: 0,
    rooftopProps: 0,
    realFacadeAtlases: realFacadeBuckets.filter(Boolean).length,
    realFacadeBuildings: 0,
    realFacadeWalls: 0,
    drawCalls: 0,
    heightSources: {
      osm_height: 0,
      osm_levels: 0,
      overture_height: 0,
      overture_floors: 0,
      panoramax_measured: 0,
      heuristic: 0,
    },
  };

  for (let idx = 0; idx < rawBuildings.length; idx++) {
    const b = rawBuildings[idx];
    const outerClean = cleanRing(b.outer);
    if (outerClean.length < 3) continue;
    const outer = ensureRingWinding(outerClean, false);
    if (outer.length < 3) continue;

    const area = polygonArea2D(outer);
    if (!Number.isFinite(area) || area < 4.0) continue;

    const holes = [];
    if (Array.isArray(b.holes)) {
      for (let h = 0; h < b.holes.length; h++) {
        const hClean = cleanRing(b.holes[h]);
        if (hClean.length < 3) continue;
        const hNorm = ensureRingWinding(hClean, true);
        if (hNorm.length >= 3 && polygonArea2D(hNorm) >= 2.0) {
          holes.push(hNorm);
        }
      }
    }

    const tags = b.tags || {};
    const bType = String(tags.building || 'yes').toLowerCase();
    const isMosque = Boolean(b.isMosque || bType === 'mosque');
    const rand = seededRandom(hashString(`bld_${b.id ?? idx}`));
    const hInfo = computeBuildingHeightWithSource(b, area, rand, realFacadeHeights, extHeightsMap);
    const height = hInfo.height;
    stats.heightSources[hInfo.source] = (stats.heightSources[hInfo.source] || 0) + 1;
    const bounds = computeBounds(outer);
    const centroid = polygonCentroid(outer);
    const centerElev = terrainY(centroid.x, centroid.z);
    let minCornerElev = centerElev;
    let maxCornerElev = centerElev;
    if (terrain?.loaded) {
      for (let ci = 0; ci < outer.length; ci++) {
        const ce = terrainY(outer[ci].x, outer[ci].z);
        if (ce < minCornerElev) minCornerElev = ce;
        if (ce > maxCornerElev) maxCornerElev = ce;
      }
    }
    const streetGradeY = centerElev + LAYERS.buildingBase;
    const baseY = terrain?.loaded ? minCornerElev - 0.9 : LAYERS.buildingBase;
    const roofY = streetGradeY + height;
    const inPrototype =
      prototypeCorridor &&
      centroid.x >= prototypeCorridor.minX &&
      centroid.x <= prototypeCorridor.maxX &&
      centroid.z >= prototypeCorridor.minZ &&
      centroid.z <= prototypeCorridor.maxZ;
    const obb = computeOBB(outer);
    const candidateEdges = !isMosque && realFacadeEdges && b.id ? realFacadeEdges[b.id] : null;
    const usedFacadeEdgeIndices = candidateEdges ? new Set() : null;
    const realEdgeSegments = [];
    let buildingHasRealFacade = false;

    // Choose style deterministically
    const styleIdx = Math.floor(rand() * textures.facadeStyles.length);
    const style = textures.facadeStyles[styleIdx];
    const isCommercial = bType === 'commercial' || bType === 'retail' || bType === 'office';
    const isAptOrLarge =
      bType === 'apartments' || bType === 'residential' || (bType === 'yes' && area >= 110);
    const isServiceSmall =
      bType === 'garage' ||
      bType === 'garages' ||
      bType === 'shed' ||
      bType === 'roof' ||
      bType === 'hut' ||
      bType === 'kiosk' ||
      bType === 'warehouse' ||
      bType === 'industrial' ||
      bType === 'factory';

    const hasStorefront =
      !isMosque &&
      !isServiceSmall &&
      height >= 6.8 &&
      (isCommercial || (isAptOrLarge && rand() < 0.55));
    const storeIdx = Math.floor(rand() * textures.storefrontStyles.length);
    const storeStyle = textures.storefrontStyles[storeIdx];

    const useGroundPlinth = !isMosque && !hasStorefront && height >= 6.8;

    // Emit walls (outer ring + holes)
    const rings = [outer, ...holes];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const isHole = r > 0;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i];
        const c = ring[(i + 1) % ring.length];
        const edgeLen = Math.hypot(c.x - a.x, c.z - a.z);
        if (edgeLen < 0.05) continue;

        if (isMosque) {
          mosqueStoneBucket.builder.addQuadWall(
            a.x, a.z, c.x, c.z, baseY, roofY,
            0, edgeLen / 8.0, 0, height / 8.0
          );
          continue;
        }

        // Check real Panoramax photo facade match by world coordinates
        if (!isHole && candidateEdges) {
          const match = findMatchingFacadeEdge(
            candidateEdges, usedFacadeEdgeIndices, a.x, a.z, c.x, c.z
          );
          if (match) {
            const atlasIdx = match.edge.atlas;
            const realBucket = realFacadeBuckets[atlasIdx];
            if (realBucket) {
              const u0 = match.reversed ? match.edge.u1 : match.edge.u0;
              const u1 = match.reversed ? match.edge.u0 : match.edge.u1;
              const photoBaseY = terrain?.loaded
                ? Math.min(terrainY(a.x, a.z), terrainY(c.x, c.z)) + LAYERS.buildingBase - 0.25
                : baseY;
              realBucket.builder.addQuadWall(
                a.x, a.z, c.x, c.z, photoBaseY, roofY,
                u0, u1, match.edge.v0, match.edge.v1
              );
              // Add subtle foundation skirt under real photo wall on slopes so nothing floats
              if (terrain?.loaded && photoBaseY > baseY + 0.05) {
                concreteTrimBucket.builder.addQuadWall(a.x, a.z, c.x, c.z, baseY, photoBaseY, 0, edgeLen / 4, 0, 1);
              }
              realEdgeSegments.push({ ax: a.x, az: a.z, bx: c.x, bz: c.z });
              buildingHasRealFacade = true;
              stats.realFacadeWalls++;
              continue; // No procedural storefront, signs, or protruding balconies on photo wall
            }
          }
        }

        if (hasStorefront && !isHole) {
          const splitY = streetGradeY + STOREFRONT_HEIGHT;
          storefrontBuckets[storeIdx].builder.addQuadWall(
            a.x, a.z, c.x, c.z, baseY, splitY,
            0, edgeLen / storeStyle.tileWidth, 0, (splitY - baseY) / STOREFRONT_HEIGHT
          );
          facadeBuckets[styleIdx].builder.addQuadWall(
            a.x, a.z, c.x, c.z, splitY, roofY,
            0, edgeLen / style.tileWidth, 0, (roofY - splitY) / style.tileHeight
          );
        } else if (useGroundPlinth && !isHole) {
          const splitY = streetGradeY + GROUND_PLINTH_HEIGHT;
          groundBuckets[styleIdx].builder.addQuadWall(
            a.x, a.z, c.x, c.z, baseY, splitY,
            0, edgeLen / style.tileWidth, 0, (splitY - baseY) / GROUND_PLINTH_HEIGHT
          );
          facadeBuckets[styleIdx].builder.addQuadWall(
            a.x, a.z, c.x, c.z, splitY, roofY,
            0, edgeLen / style.tileWidth, 0, (roofY - splitY) / style.tileHeight
          );
        } else {
          facadeBuckets[styleIdx].builder.addQuadWall(
            a.x, a.z, c.x, c.z, baseY, roofY,
            0, edgeLen / style.tileWidth, 0, (roofY - baseY) / style.tileHeight
          );
        }

        // Protruding balconies on eligible long facades (skip inside prototype corridor where PBR prototype places higher-detail balconies)
        if (!inPrototype && !isMosque && !isHole && !isServiceSmall && height >= 9.0 && edgeLen >= 6.2 && rand() < 0.42) {
          const balW = Math.min(3.4, edgeLen * 0.44);
          const balD = 0.92;
          const startFloorY = hasStorefront ? streetGradeY + STOREFRONT_HEIGHT : streetGradeY + GROUND_PLINTH_HEIGHT;
          const floorStep = 3.2;
          for (let fy = startFloorY + 0.15; fy + 2.4 < roofY; fy += floorStep) {
            if (addBalconyOnEdge(a, c, fy, balW, balD, concreteTrimBucket.builder, balconyRailBucket.builder)) {
              stats.balconies++;
            }
          }
        }
      }
    }

    if (buildingHasRealFacade) {
      stats.realFacadeBuildings++;
    }

    // Roof construction
    let roofType = 'flat';
    if (isMosque) {
      addFlatRoofCap(outer, holes, roofY, mosqueStoneBucket.builder, 6.0);
      addFlatParapet(outer, roofY, 0.72, 0.34, mosqueStoneBucket.builder);
      addMosqueArchitecture({
        outer,
        holes,
        cx: centroid.x,
        cz: centroid.z,
        hallTopY: roofY,
        area,
        obb,
        rand,
        stoneBucket: mosqueStoneBucket,
        leadBucket: mosqueLeadBucket,
        goldBucket: mosqueGoldBucket,
        glowBucket: mosqueGlowBucket,
      });
      stats.mosques++;
      stats.flatRoofs++;
    } else {
      const explicitRoof = String(tags['roof:shape'] || '').toLowerCase();
      let wantPitched;
      if (explicitRoof === 'flat') {
        wantPitched = false;
      } else if (
        explicitRoof === 'gabled' ||
        explicitRoof === 'hipped' ||
        explicitRoof === 'pyramidal'
      ) {
        wantPitched = true;
      } else if (isServiceSmall && area > 220) {
        wantPitched = rand() < 0.3;
      } else {
        wantPitched = rand() < 0.5;
      }

      const solidity = obb && obb.area > 1 ? area / obb.area : 0;
      const isNearRect =
        holes.length === 0 &&
        obb &&
        solidity >= 0.88 &&
        outer.length <= 6 &&
        Math.min(obb.w, obb.d) >= 3.2;
      const canPyramid =
        holes.length === 0 &&
        area >= 16 &&
        area <= 900 &&
        solidity >= 0.72 &&
        (isConvexCCW(outer) || isStarShaped(outer, centroid.x, centroid.z));

      if (wantPitched && isNearRect) {
        const minSpan = Math.min(obb.w, obb.d);
        const peakH = THREE.MathUtils.clamp(minSpan * 0.24, 1.5, 3.2);
        const isGabled =
          explicitRoof === 'gabled' ||
          (explicitRoof !== 'hipped' && explicitRoof !== 'pyramidal' && rand() < 0.35);
        addRectPitchedRoof(obb, roofY, peakH, isGabled, roofTileBucket.builder, concreteTrimBucket.builder);
        roofType = isGabled ? 'gabled' : 'hipped';
        stats.pitchedRoofs++;
      } else if (wantPitched && canPyramid) {
        const span = Math.sqrt(area);
        const peakH = THREE.MathUtils.clamp(span * 0.2, 1.5, 3.1);
        addPyramidalRoof(outer, centroid.x, centroid.z, roofY, peakH, roofTileBucket.builder);
        roofType = 'pyramidal';
        stats.pitchedRoofs++;
      } else {
        // Flat terrace roof + crisp concrete parapet rim
        const capOk = addFlatRoofCap(outer, holes, roofY, roofFlatBucket.builder, 6.0);
        if (!capOk) {
          // Fallback: still add parapet & try centroid fan so roof isn't open
          if (isStarShaped(outer, centroid.x, centroid.z)) {
            addPyramidalRoof(outer, centroid.x, centroid.z, roofY, 0.02, roofFlatBucket.builder, 6.0);
          }
        }
        const parapetH = height >= 6.0 ? 0.55 : 0.38;
        addFlatParapet(outer, roofY, parapetH, 0.26, concreteTrimBucket.builder);
        roofType = 'flat';
        stats.flatRoofs++;

        // Rooftop details on flat roofs (elevator tower, Turkish solar water heaters, AC units)
        if (!isServiceSmall && area >= 55) {
          // Elevator shaft / stair tower (asansör kulesi) on taller buildings
          if (height >= 12.0 && isPointInsideBuilding(centroid.x, centroid.z, outer, holes, 2.2)) {
            const ew = 2.6 + rand() * 1.1;
            const ed = 2.6 + rand() * 1.1;
            const eh = 2.4 + rand() * 0.8;
            const ux = obb ? obb.ux : 1;
            const uz = obb ? obb.uz : 0;
            rooftopBoxBucket.builder.addOrientedBox(
              centroid.x, roofY + eh * 0.5, centroid.z, ew, eh, ed, ux, uz, 0.25
            );
            stats.rooftopProps++;
          }

          // Turkish solar water heaters (güneş enerjisi)
          const solarCount = area > 220 ? 2 : rand() < 0.65 ? 1 : 0;
          for (let s = 0; s < solarCount; s++) {
            const sx = bounds.minX + bounds.width * (0.25 + rand() * 0.5);
            const sz = bounds.minZ + bounds.depth * (0.25 + rand() * 0.5);
            if (isPointInsideBuilding(sx, sz, outer, holes, 1.8)) {
              const yaw = (rand() - 0.5) * 0.35; // mostly south-facing
              addSolarWaterHeater(sx, roofY, sz, yaw, solarPanelBucket, solarTankBucket, solarFrameBucket.builder);
              stats.rooftopProps++;
            }
          }

          // Small AC / HVAC units
          const acCount = area > 180 ? 2 : 1;
          for (let k = 0; k < acCount; k++) {
            const ax = bounds.minX + bounds.width * (0.2 + rand() * 0.6);
            const az = bounds.minZ + bounds.depth * (0.2 + rand() * 0.6);
            if (isPointInsideBuilding(ax, az, outer, holes, 1.2)) {
              const ux = obb ? obb.ux : 1;
              const uz = obb ? obb.uz : 0;
              acUnitBucket.builder.addOrientedBox(
                ax, roofY + 0.38, az, 0.9 + rand() * 0.5, 0.72, 0.65 + rand() * 0.35, ux, uz, 0.5
              );
              stats.rooftopProps++;
            }
          }
        }
      }
    }

    colliders.push({
      id: b.id,
      cx: centroid.x,
      cz: centroid.z,
      minX: bounds.minX,
      maxX: bounds.maxX,
      minZ: bounds.minZ,
      maxZ: bounds.maxZ,
      outer,
      holes,
      height,
      isMosque,
    });

    buildingsMeta.push({
      id: b.id,
      name: tags.name || tags['name:tr'] || null,
      type: bType,
      height,
      heightSource: hInfo.source,
      confidence: hInfo.confidence,
      roofType,
      area,
      isMosque,
      cx: centroid.x,
      cz: centroid.z,
      baseY,
      streetGradeY,
      roofY,
      outer,
      holes,
      hasStorefront,
      hasRealFacade: buildingHasRealFacade,
      realEdgeSegments,
      inPrototype: Boolean(inPrototype),
    });

    stats.extruded++;
  }

  // Build final merged meshes (tiny draw-call count!)
  const allBuckets = [
    ...facadeBuckets.map((b, i) => ({ bucket: b, name: `buildings_facade_${i}` })),
    ...groundBuckets.map((b, i) => ({ bucket: b, name: `buildings_ground_${i}` })),
    ...storefrontBuckets.map((b, i) => ({ bucket: b, name: `buildings_storefront_${i}` })),
    ...realFacadeBuckets
      .map((b, i) => (b ? { bucket: b, name: `buildings_real_facade_${i}` } : null))
      .filter(Boolean),
    { bucket: roofTileBucket, name: 'buildings_roof_tile' },
    { bucket: roofFlatBucket, name: 'buildings_roof_flat' },
    { bucket: concreteTrimBucket, name: 'buildings_concrete_trim' },
    { bucket: balconyRailBucket, name: 'buildings_balcony_rails' },
    { bucket: rooftopBoxBucket, name: 'buildings_rooftop_boxes' },
    { bucket: acUnitBucket, name: 'buildings_ac_units' },
    { bucket: solarPanelBucket, name: 'buildings_solar_panels' },
    { bucket: solarTankBucket, name: 'buildings_solar_tanks' },
    { bucket: solarFrameBucket, name: 'buildings_solar_frames' },
    { bucket: mosqueStoneBucket, name: 'mosques_stone' },
    { bucket: mosqueLeadBucket, name: 'mosques_lead' },
    { bucket: mosqueGoldBucket, name: 'mosques_gold' },
    { bucket: mosqueGlowBucket, name: 'mosques_glow' },
  ];

  for (const entry of allBuckets) {
    const mesh = entry.bucket.buildMesh(entry.name);
    if (mesh) {
      group.add(mesh);
      stats.drawCalls++;
    }
  }

  if (scene) {
    scene.add(group);
  }

  return { group, colliders, stats, buildingsMeta };
}
