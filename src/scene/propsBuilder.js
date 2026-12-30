import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYERS, ROAD_STYLES, SUNSET_COLORS, PROTOTYPE_CORRIDOR } from './config.js';
import {
  pointInPolygon,
  polygonArea2D,
  polygonCentroid,
  hashString,
  seededRandom,
} from './projection.js';
import {
  applyWindSway,
  createContactShadowTexture,
  createLeafCardTexture,
} from './pbrShaders.js';
import {
  CAR_ARCHETYPES,
  TURKISH_FLEET_COLORS,
  buildParkedCarArchetype,
} from './vehicleModels.js';

// Caps tuned for rich urban density + crisp FPS on desktop & laptop GPUs
const CAPS = {
  lamps: 1500,
  broadleafTrees: 1750,
  cypressTrees: 420,
  bushes: 850,
  parkedCars: 320,
  benches: 240,
  bins: 280,
  signs: 150,
};

const MAX_TOTAL_TREES = 2100;

// Subtle tint multipliers over already richly colored alpha-cutout leaf card textures
const BROADLEAF_COLORS = [
  0xffffff, // natural olive-plane green
  0xf2f6e6, // sunlit sage
  0xe7eed5, // deep canopy olive
  0xf6ebd2, // golden-hour warm edge
  0xdde7ca, // shaded forest
  0xf0e1be, // autumn-kissed Mediterranean oak
];

const CYPRESS_COLORS = [
  0xffffff,
  0xeef4eb,
  0xe2ecdf,
  0xf4f0e4,
  0xdbe5d6,
];

const BUSH_COLORS = [
  0xffffff,
  0xf0f4e2,
  0xe5ecd8,
  0xf5ebd2,
  0xdde5cf,
];

const CAR_COLORS = TURKISH_FLEET_COLORS;

// ---------------------------------------------------------------------------
// Spatial Hash & Geometry Helpers
// ---------------------------------------------------------------------------

class PointHashGrid {
  constructor(cellSize = 16) {
    this.cellSize = cellSize;
    this.inv = 1 / cellSize;
    this.cells = new Map();
  }

  _key(cx, cz) {
    return `${cx},${cz}`;
  }

  add(x, z, data = null) {
    const cx = Math.floor(x * this.inv);
    const cz = Math.floor(z * this.inv);
    const k = this._key(cx, cz);
    let bucket = this.cells.get(k);
    if (!bucket) {
      bucket = [];
      this.cells.set(k, bucket);
    }
    bucket.push(data ? { x, z, data } : { x, z });
  }

  hasNearby(x, z, minDist) {
    const r = Math.ceil(minDist * this.inv);
    const cx = Math.floor(x * this.inv);
    const cz = Math.floor(z * this.inv);
    const minDistSq = minDist * minDist;
    for (let ix = cx - r; ix <= cx + r; ix++) {
      for (let iz = cz - r; iz <= cz + r; iz++) {
        const bucket = this.cells.get(this._key(ix, iz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const p = bucket[i];
          const dx = p.x - x;
          const dz = p.z - z;
          if (dx * dx + dz * dz < minDistSq) return true;
        }
      }
    }
    return false;
  }
}

function pointToSegmentDistSq(px, pz, x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const lenSq = dx * dx + dz * dz;
  if (lenSq < 1e-8) {
    const ex = px - x1;
    const ez = pz - z1;
    return ex * ex + ez * ez;
  }
  let t = ((px - x1) * dx + (pz - z1) * dz) / lenSq;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const cx = x1 + t * dx;
  const cz = z1 + t * dz;
  const ex = px - cx;
  const ez = pz - cz;
  return ex * ex + ez * ez;
}

function getPointXY(pt) {
  if (!pt) return null;
  if (typeof pt.x === 'number' && typeof pt.z === 'number') return { x: pt.x, z: pt.z };
  if (pt.pos && typeof pt.pos.x === 'number' && typeof pt.pos.z === 'number') {
    return { x: pt.pos.x, z: pt.pos.z };
  }
  if (Array.isArray(pt) && pt.length >= 2) return { x: pt[0], z: pt[1] };
  return null;
}

function normalizePolygon(rawPts) {
  if (!Array.isArray(rawPts) || rawPts.length < 3) return null;
  const poly = [];
  for (let i = 0; i < rawPts.length; i++) {
    const p = getPointXY(rawPts[i]);
    if (p) poly.push(p);
  }
  if (poly.length < 3) return null;
  // Drop duplicate closing point if present
  const first = poly[0];
  const last = poly[poly.length - 1];
  if (Math.hypot(first.x - last.x, first.z - last.z) < 0.05) {
    poly.pop();
  }
  return poly.length >= 3 ? poly : null;
}

function computeBBox(poly) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  return { minX, maxX, minZ, maxZ };
}

class BuildingSpatialIndex {
  constructor(colliders, cellSize = 24) {
    this.cellSize = cellSize;
    this.inv = 1 / cellSize;
    this.cells = new Map();
    this.items = [];

    if (!Array.isArray(colliders)) return;
    for (let i = 0; i < colliders.length; i++) {
      const c = this._normalize(colliders[i]);
      if (!c) continue;
      const idx = this.items.length;
      this.items.push(c);

      const x0 = Math.floor(c.minX * this.inv);
      const x1 = Math.floor(c.maxX * this.inv);
      const z0 = Math.floor(c.minZ * this.inv);
      const z1 = Math.floor(c.maxZ * this.inv);
      for (let ix = x0; ix <= x1; ix++) {
        for (let iz = z0; iz <= z1; iz++) {
          const k = `${ix},${iz}`;
          let list = this.cells.get(k);
          if (!list) {
            list = [];
            this.cells.set(k, list);
          }
          list.push(idx);
        }
      }
    }
  }

  _normalize(raw) {
    if (!raw) return null;
    if (Array.isArray(raw)) {
      const poly = normalizePolygon(raw);
      if (!poly) return null;
      return { poly, ...computeBBox(poly) };
    }
    const poly = normalizePolygon(
      raw.outer || raw.polygon || raw.poly || raw.points || raw.footprint
    );
    const bbox = raw.bbox || (raw.min && raw.max
      ? { minX: raw.min.x, maxX: raw.max.x, minZ: raw.min.z, maxZ: raw.max.z }
      : null);

    let minX = raw.minX ?? bbox?.minX;
    let maxX = raw.maxX ?? bbox?.maxX;
    let minZ = raw.minZ ?? bbox?.minZ;
    let maxZ = raw.maxZ ?? bbox?.maxZ;

    if ((minX === undefined || maxX === undefined || minZ === undefined || maxZ === undefined) && poly) {
      const computed = computeBBox(poly);
      minX = computed.minX;
      maxX = computed.maxX;
      minZ = computed.minZ;
      maxZ = computed.maxZ;
    }

    if (minX === undefined || maxX === undefined || minZ === undefined || maxZ === undefined) {
      return null;
    }
    return { poly, minX, maxX, minZ, maxZ };
  }

  containsPoint(x, z, padding = 0) {
    const pad = Math.max(0, padding);
    const padSq = pad * pad;
    const x0 = Math.floor((x - pad) * this.inv);
    const x1 = Math.floor((x + pad) * this.inv);
    const z0 = Math.floor((z - pad) * this.inv);
    const z1 = Math.floor((z + pad) * this.inv);

    for (let ix = x0; ix <= x1; ix++) {
      for (let iz = z0; iz <= z1; iz++) {
        const list = this.cells.get(`${ix},${iz}`);
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const b = this.items[list[i]];
          if (x < b.minX - pad || x > b.maxX + pad || z < b.minZ - pad || z > b.maxZ + pad) {
            continue;
          }
          if (!b.poly) return true;
          if (pointInPolygon(x, z, b.poly)) return true;
          if (pad > 0) {
            const poly = b.poly;
            for (let k = 0, j = poly.length - 1; k < poly.length; j = k++) {
              if (pointToSegmentDistSq(x, z, poly[j].x, poly[j].z, poly[k].x, poly[k].z) < padSq) {
                return true;
              }
            }
          }
        }
      }
    }
    return false;
  }
}

function normalizeRoadSegments(mapData, osmData) {
  const segments = [];

  const pushSegment = (x1, z1, x2, z2, meta = {}) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.8) return;
    const type = meta.type || meta.highway || meta.tags?.highway || 'residential';
    const style = ROAD_STYLES[type] || ROAD_STYLES.residential;
    const width = meta.width ?? (meta.halfWidth ? meta.halfWidth * 2 : style.width);
    const halfWidth = meta.halfWidth ?? width * 0.5;
    const drivable = meta.drivable ?? style.drivable;
    const sidewalk = meta.sidewalk ?? style.sidewalk;
    const layer = meta.layer ?? style.layer;
    const priority = meta.priority ?? style.priority;
    const tx = dx / len;
    const tz = dz / len;
    // Right-hand perpendicular normal relative to tangent (tx, tz)
    const nx = -tz;
    const nz = tx;

    segments.push({
      x1,
      z1,
      x2,
      z2,
      dx,
      dz,
      len,
      tx,
      tz,
      nx,
      nz,
      type,
      width,
      halfWidth,
      drivable,
      sidewalk,
      layer,
      priority,
      minX: Math.min(x1, x2) - halfWidth,
      maxX: Math.max(x1, x2) + halfWidth,
      minZ: Math.min(z1, z2) - halfWidth,
      maxZ: Math.max(z1, z2) + halfWidth,
    });
  };

  if (Array.isArray(mapData?.roadSegments) && mapData.roadSegments.length > 0) {
    for (let i = 0; i < mapData.roadSegments.length; i++) {
      const s = mapData.roadSegments[i];
      if (!s) continue;
      let x1, z1, x2, z2;
      if (typeof s.x1 === 'number' && typeof s.x2 === 'number') {
        x1 = s.x1;
        z1 = s.z1;
        x2 = s.x2;
        z2 = s.z2;
      } else {
        const a = getPointXY(s.a || s.start || s.p1);
        const b = getPointXY(s.b || s.end || s.p2);
        if (!a || !b) continue;
        x1 = a.x;
        z1 = a.z;
        x2 = b.x;
        z2 = b.z;
      }
      pushSegment(x1, z1, x2, z2, s);
    }
  } else if (Array.isArray(osmData?.roads)) {
    for (let i = 0; i < osmData.roads.length; i++) {
      const r = osmData.roads[i];
      const pts = r?.points;
      if (!Array.isArray(pts) || pts.length < 2) continue;
      for (let j = 0; j < pts.length - 1; j++) {
        const a = getPointXY(pts[j]);
        const b = getPointXY(pts[j + 1]);
        if (!a || !b) continue;
        pushSegment(a.x, a.z, b.x, b.z, r);
      }
    }
  }

  return segments;
}

class RoadSpatialIndex {
  constructor(segments, cellSize = 28) {
    this.segments = segments;
    this.cellSize = cellSize;
    this.inv = 1 / cellSize;
    this.cells = new Map();
    this.intersections = new PointHashGrid(18);
    this.majorIntersections = [];

    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      const x0 = Math.floor(s.minX * this.inv);
      const x1 = Math.floor(s.maxX * this.inv);
      const z0 = Math.floor(s.minZ * this.inv);
      const z1 = Math.floor(s.maxZ * this.inv);
      for (let ix = x0; ix <= x1; ix++) {
        for (let iz = z0; iz <= z1; iz++) {
          const k = `${ix},${iz}`;
          let list = this.cells.get(k);
          if (!list) {
            list = [];
            this.cells.set(k, list);
          }
          list.push(i);
        }
      }
    }

    // Build road endpoint connectivity graph to detect intersections
    const nodeMap = new Map();
    const snapKey = (x, z) => `${Math.round(x * 0.5)},${Math.round(z * 0.5)}`;

    const recordEnd = (x, z, segIdx, tx, tz) => {
      const k = snapKey(x, z);
      let entry = nodeMap.get(k);
      if (!entry) {
        entry = { x, z, segs: [], maxPriority: 0 };
        nodeMap.set(k, entry);
      }
      entry.segs.push({ idx: segIdx, tx, tz });
      const pr = segments[segIdx].priority;
      if (pr > entry.maxPriority) entry.maxPriority = pr;
    };

    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      if (!s.drivable) continue;
      recordEnd(s.x1, s.z1, i, s.tx, s.tz);
      recordEnd(s.x2, s.z2, i, -s.tx, -s.tz);
    }

    nodeMap.forEach((entry) => {
      if (entry.segs.length >= 3) {
        this.intersections.add(entry.x, entry.z);
        if (entry.maxPriority >= 4) {
          this.majorIntersections.push(entry);
        }
      }
    });
  }

  isOnRoad(x, z, extraMargin = 0, ignoreSegIdx = -1, drivableOnly = false) {
    const m = Math.max(0, extraMargin);
    const x0 = Math.floor((x - m - 10) * this.inv);
    const x1 = Math.floor((x + m + 10) * this.inv);
    const z0 = Math.floor((z - m - 10) * this.inv);
    const z1 = Math.floor((z + m + 10) * this.inv);

    for (let ix = x0; ix <= x1; ix++) {
      for (let iz = z0; iz <= z1; iz++) {
        const list = this.cells.get(`${ix},${iz}`);
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const idx = list[i];
          if (idx === ignoreSegIdx) continue;
          const s = this.segments[idx];
          if (drivableOnly && !s.drivable) continue;
          if (x < s.minX - m || x > s.maxX + m || z < s.minZ - m || z > s.maxZ + m) continue;
          const limit = s.halfWidth + m;
          if (pointToSegmentDistSq(x, z, s.x1, s.z1, s.x2, s.z2) < limit * limit) {
            return true;
          }
        }
      }
    }
    return false;
  }

  isNearIntersection(x, z, radius) {
    return this.intersections.hasNearby(x, z, radius);
  }
}

function safeMergeGeometries(parts) {
  const normalized = [];
  let allHaveUv = true;

  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i];
    if (!raw) continue;
    const g = raw.index ? raw.toNonIndexed() : raw.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) allHaveUv = false;
    normalized.push(g);
    if (raw !== g) raw.dispose();
  }

  for (let i = 0; i < normalized.length; i++) {
    const g = normalized[i];
    const attrs = Object.keys(g.attributes);
    for (let j = 0; j < attrs.length; j++) {
      const name = attrs[j];
      if (name === 'position' || name === 'normal') continue;
      if (name === 'uv' && allHaveUv) continue;
      g.deleteAttribute(name);
    }
  }

  const merged = normalized.length > 0 ? mergeGeometries(normalized, false) : null;
  for (let i = 0; i < normalized.length; i++) normalized[i].dispose();
  return merged;
}

function jitterGeometry(geo, amount, seed = 1) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    // Deterministic hash by quantized vertex coordinate so seams move together
    const h = hashString(`${seed}:${Math.round(vx * 50)},${Math.round(vy * 50)},${Math.round(vz * 50)}`);
    const n1 = ((h & 0xff) / 255) * 2 - 1;
    const n2 = (((h >>> 8) & 0xff) / 255) * 2 - 1;
    const n3 = (((h >>> 16) & 0xff) / 255) * 2 - 1;
    pos.setXYZ(i, vx + n1 * amount, vy + n2 * amount * 0.75, vz + n3 * amount);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createInstancedMesh(geometry, material, transforms, colors, options = {}) {
  const count = transforms.length;
  if (count === 0 || !geometry) return null;

  const mesh = new THREE.InstancedMesh(geometry, material, count);
  if (options.name) mesh.name = options.name;
  mesh.castShadow = Boolean(options.castShadow);
  mesh.receiveShadow = options.receiveShadow !== false;
  mesh.frustumCulled = true;
  if (options.renderOrder !== undefined) mesh.renderOrder = options.renderOrder;

  const dummy = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const scl = new THREE.Vector3();
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const t = transforms[i];
    pos.set(t.x, t.y, t.z);
    euler.set(t.rotX || 0, t.rotY || 0, t.rotZ || 0, 'YXZ');
    quat.setFromEuler(euler);
    scl.set(t.sx ?? 1, t.sy ?? 1, t.sz ?? 1);
    dummy.compose(pos, quat, scl);
    mesh.setMatrixAt(i, dummy);

    if (colors && i < colors.length) {
      c.setHex(colors[i]);
      mesh.setColorAt(i, c);
    }
  }

  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere?.();
  return mesh;
}

// ---------------------------------------------------------------------------
// Procedural Canvas Textures
// ---------------------------------------------------------------------------

function createLampHaloTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 224, 150, 0.92)');
  grad.addColorStop(0.24, 'rgba(255, 192, 102, 0.56)');
  grad.addColorStop(0.55, 'rgba(255, 155, 68, 0.18)');
  grad.addColorStop(0.88, 'rgba(255, 130, 48, 0.03)');
  grad.addColorStop(1.0, 'rgba(255, 120, 40, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createStopSignTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const r = size * 0.46;
  const cx = size * 0.5;
  const cy = size * 0.5;

  const drawOct = (radius, fill, stroke = null, lineWidth = 0) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  ctx.clearRect(0, 0, size, size);
  drawOct(r, '#c91f26', '#ffffff', 5.5);
  drawOct(r - 7, '#c91f26');

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DUR', cx, cy + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createYieldSignTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  ctx.beginPath();
  ctx.moveTo(14, 20);
  ctx.lineTo(114, 20);
  ctx.lineTo(64, 110);
  ctx.closePath();
  ctx.lineJoin = 'round';
  ctx.fillStyle = '#f5f4f0';
  ctx.fill();
  ctx.strokeStyle = '#d1262c';
  ctx.lineWidth = 14;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSpeedSignTexture(label = '50') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  ctx.clearRect(0, 0, size, size);
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
  ctx.fillStyle = '#f6f5f2';
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#cf242b';
  ctx.stroke();

  ctx.fillStyle = '#181b20';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, cx, cy + 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Procedural Asset Geometries (all centered at y=0 ground base)
// ---------------------------------------------------------------------------

function createLampGeometries() {
  // Tapered steel pole + subtle base collar
  const plinth = new THREE.CylinderGeometry(0.155, 0.19, 0.42, 7);
  plinth.translate(0, 0.14, 0);
  const poleShaft = new THREE.CylinderGeometry(0.062, 0.11, 6.05, 7);
  poleShaft.translate(0, 3.02, 0);

  // Curved overhanging arm pointing along +Z
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 5.88, 0.0),
    new THREE.Vector3(0, 6.22, 0.36),
    new THREE.Vector3(0, 6.50, 0.92),
    new THREE.Vector3(0, 6.56, 1.48),
  ]);
  const arm = new THREE.TubeGeometry(armCurve, 7, 0.048, 6, false);

  // Sleek luminaire cobra-head housing
  const head = new THREE.BoxGeometry(0.30, 0.11, 0.62);
  head.translate(0, 6.56, 1.56);
  const visor = new THREE.BoxGeometry(0.34, 0.05, 0.44);
  visor.translate(0, 6.62, 1.46);

  const poleGeo = safeMergeGeometries([plinth, poleShaft, arm, head, visor]);

  // Glowing warm amber lens under lamp head
  const bulbGeo = new THREE.SphereGeometry(0.14, 8, 6);
  bulbGeo.scale(0.85, 0.36, 1.65);
  bulbGeo.translate(0, 6.49, 1.60);

  // Ground radial light pool decal (offset over sidewalk/curb edge)
  const haloGeo = new THREE.PlaneGeometry(7.2, 7.2);
  haloGeo.rotateX(-Math.PI / 2);
  haloGeo.translate(0, 0.03, 1.55);

  return { poleGeo, bulbGeo, haloGeo };
}

function createBroadleafTreeGeometries() {
  // Flared root collar + organic branching trunk reaching into upper canopy
  const rootFlare = new THREE.CylinderGeometry(0.24, 0.36, 0.55, 7);
  rootFlare.translate(0, 0.25, 0);
  const trunk = new THREE.CylinderGeometry(0.14, 0.24, 2.75, 7);
  trunk.translate(0, 1.55, 0);

  const branchSpecs = [
    { r1: 0.055, r2: 0.115, len: 1.75, rz: 0.56, rx: 0.18, x: -0.46, y: 3.15, z: 0.18 },
    { r1: 0.055, r2: 0.11, len: 1.65, rz: -0.52, rx: -0.22, x: 0.42, y: 3.22, z: -0.20 },
    { r1: 0.048, r2: 0.10, len: 1.50, rz: 0.22, rx: -0.54, x: 0.16, y: 3.32, z: -0.42 },
    { r1: 0.048, r2: 0.095, len: 1.45, rz: -0.18, rx: 0.50, x: -0.14, y: 3.28, z: 0.38 },
  ];
  const trunkParts = [rootFlare, trunk];
  for (const bs of branchSpecs) {
    const b = new THREE.CylinderGeometry(bs.r1, bs.r2, bs.len, 6);
    b.rotateZ(bs.rz);
    b.rotateX(bs.rx);
    b.translate(bs.x, bs.y, bs.z);
    trunkParts.push(b);
  }
  const trunkGeo = safeMergeGeometries(trunkParts);

  // Rich 3D multi-card alpha-cutout canopy (no faceted Dodecahedron blobs)
  const cardSpecs = [
    { w: 3.65, h: 3.20, ry: 0.0, rx: 0.12, x: 0.0, y: 4.30, z: 0.0 },
    { w: 3.65, h: 3.20, ry: Math.PI / 3, rx: -0.14, x: 0.0, y: 4.38, z: 0.0 },
    { w: 3.65, h: 3.20, ry: (2 * Math.PI) / 3, rx: 0.14, x: 0.0, y: 4.28, z: 0.0 },
    { w: 3.15, h: 2.85, ry: Math.PI / 6, rx: -0.28, x: -0.55, y: 3.80, z: 0.35 },
    { w: 3.05, h: 2.75, ry: (5 * Math.PI) / 6, rx: 0.28, x: 0.55, y: 3.86, z: -0.35 },
    { w: 3.10, h: 2.75, ry: Math.PI * 0.5, rx: 0.24, x: -0.32, y: 3.72, z: -0.45 },
    { w: 3.15, h: 2.85, ry: Math.PI / 4, rx: 0.34, x: 0.0, y: 4.78, z: 0.0 },
  ];
  const canopyParts = cardSpecs.map((cs) => {
    const g = new THREE.PlaneGeometry(cs.w, cs.h);
    g.rotateX(cs.rx);
    g.rotateY(cs.ry);
    g.translate(cs.x, cs.y, cs.z);
    return g;
  });
  const canopyGeo = safeMergeGeometries(canopyParts);
  return { trunkGeo, canopyGeo };
}

function createCypressTreeGeometries() {
  const rootFlare = new THREE.CylinderGeometry(0.15, 0.23, 0.42, 6);
  rootFlare.translate(0, 0.19, 0);
  const trunk = new THREE.CylinderGeometry(0.08, 0.15, 1.55, 6);
  trunk.translate(0, 0.92, 0);
  const trunkGeo = safeMergeGeometries([rootFlare, trunk]);

  // Intersecting vertical flame-silhouette needle cards (4 azimuth angles) starting naturally low
  const cardParts = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.PlaneGeometry(2.35, 6.6);
    g.rotateY((i * Math.PI) / 4);
    g.translate(0, 3.85, 0);
    cardParts.push(g);
  }
  const canopyGeo = safeMergeGeometries(cardParts);
  return { trunkGeo, canopyGeo };
}

function createBushGeometry() {
  const bushParts = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.PlaneGeometry(1.65, 1.25);
    g.rotateX((i % 2 === 0 ? 1 : -1) * 0.18);
    g.rotateY((i * Math.PI) / 4);
    g.translate(0, 0.56, 0);
    bushParts.push(g);
  }
  return safeMergeGeometries(bushParts);
}

function createBenchGeometries() {
  const slat1 = new THREE.BoxGeometry(1.75, 0.045, 0.15);
  slat1.translate(0, 0.46, 0.14);
  const slat2 = new THREE.BoxGeometry(1.75, 0.045, 0.15);
  slat2.translate(0, 0.46, -0.05);
  const slat3 = new THREE.BoxGeometry(1.75, 0.045, 0.15);
  slat3.translate(0, 0.46, -0.22);

  const back1 = new THREE.BoxGeometry(1.75, 0.14, 0.045);
  back1.rotateX(-0.22);
  back1.translate(0, 0.70, -0.28);
  const back2 = new THREE.BoxGeometry(1.75, 0.14, 0.045);
  back2.rotateX(-0.22);
  back2.translate(0, 0.87, -0.32);

  const woodGeo = safeMergeGeometries([slat1, slat2, slat3, back1, back2]);

  const legParts = [];
  for (const lx of [-0.74, 0.74]) {
    const front = new THREE.BoxGeometry(0.06, 0.46, 0.06);
    front.translate(lx, 0.22, 0.16);
    const rear = new THREE.BoxGeometry(0.06, 0.90, 0.06);
    rear.rotateX(-0.14);
    rear.translate(lx, 0.43, -0.24);
    const seatBar = new THREE.BoxGeometry(0.06, 0.055, 0.48);
    seatBar.translate(lx, 0.42, -0.02);
    legParts.push(front, rear, seatBar);
  }
  const frameGeo = safeMergeGeometries(legParts);
  return { woodGeo, frameGeo };
}

function createBinGeometry() {
  const body = new THREE.CylinderGeometry(0.24, 0.20, 0.82, 8);
  body.translate(0, 0.40, 0);
  const rim = new THREE.CylinderGeometry(0.265, 0.26, 0.08, 8);
  rim.translate(0, 0.82, 0);
  const lid = new THREE.CylinderGeometry(0.18, 0.25, 0.08, 8);
  lid.translate(0, 0.90, 0);
  return safeMergeGeometries([body, rim, lid]);
}

function createSignGeometries() {
  const poleGeo = new THREE.CylinderGeometry(0.032, 0.038, 2.6, 6);
  poleGeo.translate(0, 1.24, 0);

  const plateGeo = new THREE.PlaneGeometry(0.68, 0.68);
  plateGeo.translate(0, 2.48, 0.05);

  return { poleGeo, plateGeo };
}

// ---------------------------------------------------------------------------
// Polygon Classification & Sampling Helpers
// ---------------------------------------------------------------------------

function extractGreenAreas(osmData) {
  const rawLists = [
    osmData?.landuses,
    osmData?.landuse,
    osmData?.areas,
    osmData?.parks,
    osmData?.greens,
  ];
  const areas = [];
  const seen = new Set();

  for (let l = 0; l < rawLists.length; l++) {
    const list = rawLists[l];
    if (!Array.isArray(list)) continue;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item || seen.has(item)) continue;
      seen.add(item);

      const poly = normalizePolygon(item.outer || item.points || item.polygon || item.poly);
      if (!poly) continue;
      const area = polygonArea2D(poly);
      if (area < 25) continue;

      const tags = item.tags || {};
      const kind = String(
        item.type ||
          item.kind ||
          item.category ||
          tags.landuse ||
          tags.leisure ||
          tags.natural ||
          tags.amenity ||
          ''
      ).toLowerCase();

      const validKinds = new Set([
        'park',
        'grass',
        'forest',
        'wood',
        'meadow',
        'cemetery',
        'playground',
        'school',
        'garden',
        'orchard',
        'scrub',
        'heath',
        'grassland',
        'greenfield',
        'recreation_ground',
        'place_of_worship',
      ]);

      const resolvedKind = validKinds.has(kind)
        ? kind
        : validKinds.has(tags.landuse)
          ? tags.landuse
          : validKinds.has(tags.leisure)
            ? tags.leisure
            : validKinds.has(tags.natural)
              ? tags.natural
              : validKinds.has(tags.amenity)
                ? tags.amenity
                : null;

      if (!resolvedKind) continue;
      const holes = Array.isArray(item.holes)
        ? item.holes.map(normalizePolygon).filter(Boolean)
        : [];
      areas.push({ poly, holes, area, bbox: computeBBox(poly), kind: resolvedKind });
    }
  }
  return areas;
}

function isInsideAreaWithHoles(x, z, areaItem) {
  if (!pointInPolygon(x, z, areaItem.poly)) return false;
  for (let i = 0; i < areaItem.holes.length; i++) {
    if (pointInPolygon(x, z, areaItem.holes[i])) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Main Builder
// ---------------------------------------------------------------------------

export function buildStreetProps({
  osmData = {},
  mapData = {},
  buildingColliders = [],
  spawnPos = null,
  terrain = null,
  scene = null,
} = {}) {
  const terrainY = (x, z) => (terrain?.loaded ? terrain.getTerrainHeight(x, z) : 0);
  const rand = seededRandom(hashString('haci-osman-street-props-v1'));
  const group = new THREE.Group();
  group.name = 'StreetPropsGroup';

  const buildings = new BuildingSpatialIndex(buildingColliders);
  const roadSegments = normalizeRoadSegments(mapData, osmData);
  const roads = new RoadSpatialIndex(roadSegments);

  const sx = spawnPos?.x ?? 0;
  const sz = spawnPos?.z ?? 0;
  const hasSpawn = Boolean(spawnPos && typeof spawnPos.x === 'number' && typeof spawnPos.z === 'number');
  const distToSpawn = (x, z) => (hasSpawn ? Math.hypot(x - sx, z - sz) : Infinity);
  const spawnCamX = hasSpawn ? sx - Math.sin(spawnPos.heading || 0) * 6.4 : 0;
  const spawnCamZ = hasSpawn ? sz + Math.cos(spawnPos.heading || 0) * 6.4 : 0;
  const protoCamX = PROTOTYPE_CORRIDOR.spawnX - Math.sin(PROTOTYPE_CORRIDOR.spawnHeading) * 6.4;
  const protoCamZ = PROTOTYPE_CORRIDOR.spawnZ + Math.cos(PROTOTYPE_CORRIDOR.spawnHeading) * 6.4;
  const blocksSpawnCamera = (x, z) => {
    if (hasSpawn && (Math.hypot(x - sx, z - sz) < 5.5 || Math.hypot(x - spawnCamX, z - spawnCamZ) < 6.5)) {
      return true;
    }
    if (
      Math.hypot(x - PROTOTYPE_CORRIDOR.spawnX, z - PROTOTYPE_CORRIDOR.spawnZ) < 5.5 ||
      Math.hypot(x - protoCamX, z - protoCamZ) < 6.5
    ) {
      return true;
    }
    return false;
  };
  // Long ways run far past the downloaded area; don't spend prop budgets out there.
  const bounds = osmData?.bounds;
  const inMap = (x, z) =>
    !bounds || (x >= bounds.minX && x <= bounds.maxX && z >= bounds.minZ && z <= bounds.maxZ);

  const lampGrid = new PointHashGrid(18);
  const treeGrid = new PointHashGrid(12);
  const carGrid = new PointHashGrid(14);
  const benchGrid = new PointHashGrid(12);
  const binGrid = new PointHashGrid(10);
  const signGrid = new PointHashGrid(16);

  const lampTransforms = [];
  const broadleafTransforms = [];
  const broadleafColors = [];
  const cypressTransforms = [];
  const cypressColors = [];
  const bushTransforms = [];
  const bushColors = [];
  const carTransforms = [];
  const carColors = [];
  const benchTransforms = [];
  const binTransforms = [];
  const signPoleTransforms = [];
  const signStopTransforms = [];
  const signYieldTransforms = [];
  const signSpeedTransforms = [];

  const totalTrees = () => broadleafTransforms.length + cypressTransforms.length;

  const pick = (arr) => arr[Math.floor(rand() * arr.length)];

  // -------------------------------------------------------------------------
  // 1. Street Lamps (along drivable roads with sidewalks + OSM lamps)
  // -------------------------------------------------------------------------
  // Major roads first, so the cap never leaves avenues dark.
  const lampOrder = roadSegments
    .map((_, i) => i)
    .sort((a, b) => roadSegments[b].priority - roadSegments[a].priority);
  for (let n = 0; n < lampOrder.length && lampTransforms.length < CAPS.lamps; n++) {
    const i = lampOrder[n];
    const seg = roadSegments[i];
    if (!seg.drivable || !seg.sidewalk || seg.len < 18) continue;

    const spacing = seg.priority >= 7 ? 34 : 31;
    const count = Math.floor((seg.len - 10) / spacing) + 1;
    const offset = seg.halfWidth + 0.55;

    for (let k = 0; k < count && lampTransforms.length < CAPS.lamps; k++) {
      const dist = count === 1 ? seg.len * 0.5 : 6 + (k / (count - 1)) * (seg.len - 12);
      const side = (k + i) % 2 === 0 ? 1 : -1;
      const px = seg.x1 + seg.tx * dist + seg.nx * offset * side;
      const pz = seg.z1 + seg.tz * dist + seg.nz * offset * side;

      if (!inMap(px, pz)) continue;
      if (blocksSpawnCamera(px, pz)) continue;
      if (lampGrid.hasNearby(px, pz, 14)) continue;
      if (buildings.containsPoint(px, pz, 0.7)) continue;
      if (roads.isOnRoad(px, pz, 0.15, i, true)) continue;

      // Face arm inward toward road centerline (+Z in lamp local space)
      const inX = -seg.nx * side;
      const inZ = -seg.nz * side;
      const rotY = Math.atan2(inX, inZ);

      lampTransforms.push({ x: px, y: LAYERS.sidewalk, z: pz, rotY, sx: 1, sy: 1, sz: 1 });
      lampGrid.add(px, pz);
    }
  }

  // Real OSM lamps if present
  if (Array.isArray(osmData?.lamps)) {
    for (let i = 0; i < osmData.lamps.length && lampTransforms.length < CAPS.lamps; i++) {
      const pt = getPointXY(osmData.lamps[i]);
      if (!pt) continue;
      if (!inMap(pt.x, pt.z)) continue;
      if (blocksSpawnCamera(pt.x, pt.z)) continue;
      if (lampGrid.hasNearby(pt.x, pt.z, 8)) continue;
      if (buildings.containsPoint(pt.x, pt.z, 0.6)) continue;
      if (roads.isOnRoad(pt.x, pt.z, 0.1, -1, true)) continue;
      lampTransforms.push({
        x: pt.x,
        y: LAYERS.sidewalk,
        z: pt.z,
        rotY: rand() * Math.PI * 2,
        sx: 1,
        sy: 1,
        sz: 1,
      });
      lampGrid.add(pt.x, pt.z);
    }
  }

  // -------------------------------------------------------------------------
  // 2. Trees & Bushes (OSM trees + Street Trees + Green Area Scatter)
  // -------------------------------------------------------------------------
  const tryAddTree = (x, z, forceCypress = false, scaleMin = 0.75, scaleMax = 1.55, baseY = LAYERS.landuseAccent, minSpacing = 4.2, roadMargin = 1.0) => {
    if (totalTrees() >= MAX_TOTAL_TREES) return false;
    if (!inMap(x, z) || distToSpawn(x, z) < 10) return false;
    if (treeGrid.hasNearby(x, z, minSpacing)) return false;
    if (buildings.containsPoint(x, z, 1.3)) return false;
    if (roads.isOnRoad(x, z, roadMargin)) return false;

    const isCypress = forceCypress && cypressTransforms.length < CAPS.cypressTrees;
    if (isCypress) {
      const s = 0.78 + rand() * 0.58;
      cypressTransforms.push({
        x,
        y: baseY,
        z,
        rotY: rand() * Math.PI * 2,
        sx: s * (0.9 + rand() * 0.2),
        sy: s * (0.9 + rand() * 0.3),
        sz: s * (0.9 + rand() * 0.2),
      });
      cypressColors.push(pick(CYPRESS_COLORS));
      treeGrid.add(x, z);
      return true;
    }

    if (broadleafTransforms.length >= CAPS.broadleafTrees) return false;
    const s = scaleMin + rand() * (scaleMax - scaleMin);
    broadleafTransforms.push({
      x,
      y: baseY,
      z,
      rotY: rand() * Math.PI * 2,
      sx: s * (0.88 + rand() * 0.24),
      sy: s * (0.85 + rand() * 0.32),
      sz: s * (0.88 + rand() * 0.24),
    });
    broadleafColors.push(pick(BROADLEAF_COLORS));
    treeGrid.add(x, z);
    return true;
  };

  const tryAddBush = (x, z, baseY = LAYERS.landuseAccent) => {
    if (bushTransforms.length >= CAPS.bushes) return false;
    if (!inMap(x, z) || distToSpawn(x, z) < 8) return false;
    if (buildings.containsPoint(x, z, 0.8)) return false;
    if (roads.isOnRoad(x, z, 0.6)) return false;

    const s = 0.75 + rand() * 0.85;
    bushTransforms.push({
      x,
      y: baseY,
      z,
      rotY: rand() * Math.PI * 2,
      sx: s * (0.9 + rand() * 0.25),
      sy: s * (0.75 + rand() * 0.35),
      sz: s * (0.9 + rand() * 0.25),
    });
    bushColors.push(pick(BUSH_COLORS));
    return true;
  };

  // 2a. Real OSM tree nodes
  if (Array.isArray(osmData?.trees)) {
    for (let i = 0; i < osmData.trees.length; i++) {
      const t = osmData.trees[i];
      const pt = getPointXY(t);
      if (!pt) continue;
      const species = String(t?.tags?.species || t?.tags?.taxon || t?.tags?.leaf_type || '').toLowerCase();
      const wantCypress = species.includes('cupressus') || species.includes('cypress') || species.includes('servi') || rand() < 0.12;
      tryAddTree(pt.x, pt.z, wantCypress, 0.85, 1.48, LAYERS.landuseBase, 3.0, 0.5);
    }
  }

  // 2b. Street trees along wider roads with sidewalks
  for (let i = 0; i < roadSegments.length && totalTrees() < MAX_TOTAL_TREES; i++) {
    const seg = roadSegments[i];
    if (!seg.drivable || !seg.sidewalk || seg.len < 22) continue;
    const eligible =
      seg.type === 'trunk' ||
      seg.type === 'primary' ||
      seg.type === 'secondary' ||
      seg.type === 'tertiary' ||
      (seg.type === 'residential' && seg.width >= 7.0);
    if (!eligible) continue;

    const spacing = seg.priority >= 7 ? 24 : 29;
    const offset = seg.halfWidth + 1.18;
    const count = Math.floor((seg.len - 12) / spacing) + 1;

    for (let k = 0; k < count && totalTrees() < MAX_TOTAL_TREES; k++) {
      const dist = count === 1 ? seg.len * 0.5 : 8 + (k / (count - 1)) * (seg.len - 16);
      for (const side of [1, -1]) {
        // Keep residential streets airier (~55% fill)
        if (seg.type === 'residential' && rand() > 0.55) continue;
        const px = seg.x1 + seg.tx * dist + seg.nx * offset * side;
        const pz = seg.z1 + seg.tz * dist + seg.nz * offset * side;

        if (lampGrid.hasNearby(px, pz, 4.8)) continue;
        if (roads.isNearIntersection(px, pz, 11)) continue;
        const wantCypress = seg.priority >= 7 && rand() < 0.10;
        tryAddTree(px, pz, wantCypress, 0.78, 1.24, LAYERS.sidewalk, 8.5, 0.65);
      }
    }
  }

  // 2c. Green areas (parks, forests, woods, grass, cemeteries, playgrounds, schools, etc.)
  const greenAreas = extractGreenAreas(osmData);
  // Sort larger forests & parks evenly by prioritizing parks/cemeteries/schools before huge peripheral scrub
  const priorityOrder = {
    park: 0,
    garden: 1,
    cemetery: 2,
    place_of_worship: 3,
    playground: 4,
    school: 5,
    orchard: 6,
    forest: 7,
    wood: 8,
    grass: 9,
    meadow: 10,
    scrub: 11,
    heath: 12,
    grassland: 13,
  };
  greenAreas.sort((a, b) => (priorityOrder[a.kind] ?? 20) - (priorityOrder[b.kind] ?? 20));

  for (let i = 0; i < greenAreas.length; i++) {
    const g = greenAreas[i];
    let density = 0.0045; // trees per m²
    let perAreaCap = 90;
    let cypressChance = 0.10;
    let bushTarget = Math.min(28, Math.floor(g.area * 0.0032));
    let minSpacing = 6.2;

    if (g.kind === 'forest' || g.kind === 'wood') {
      density = 0.0068;
      perAreaCap = 120;
      cypressChance = 0.08;
      minSpacing = 5.4;
      bushTarget = Math.min(32, Math.floor(g.area * 0.0035));
    } else if (g.kind === 'park' || g.kind === 'garden') {
      density = 0.0055;
      perAreaCap = 60;
      cypressChance = 0.22;
      minSpacing = 6.5;
      bushTarget = Math.min(26, Math.floor(g.area * 0.0045));
    } else if (g.kind === 'cemetery' || g.kind === 'place_of_worship') {
      density = 0.0055;
      perAreaCap = 45;
      cypressChance = 0.65;
      minSpacing = 5.2;
      bushTarget = Math.min(14, Math.floor(g.area * 0.002));
    } else if (g.kind === 'orchard') {
      density = 0.0065;
      perAreaCap = 55;
      cypressChance = 0.02;
      minSpacing = 5.6;
    } else if (g.kind === 'school' || g.kind === 'playground') {
      density = 0.0028;
      perAreaCap = 20;
      cypressChance = 0.18;
      minSpacing = 8.0;
      bushTarget = Math.min(12, Math.floor(g.area * 0.0022));
    } else if (g.kind === 'scrub' || g.kind === 'heath') {
      density = 0.0022;
      perAreaCap = 40;
      cypressChance = 0.06;
      minSpacing = 7.8;
      bushTarget = Math.min(30, Math.floor(g.area * 0.0055));
    }

    const treeTarget = Math.min(perAreaCap, Math.max(1, Math.floor(g.area * density)));
    const { minX, maxX, minZ, maxZ } = g.bbox;
    const spanX = maxX - minX;
    const spanZ = maxZ - minZ;

    if (totalTrees() < MAX_TOTAL_TREES) {
      let placed = 0;
      const maxAttempts = treeTarget * 7;
      for (let a = 0; a < maxAttempts && placed < treeTarget && totalTrees() < MAX_TOTAL_TREES; a++) {
        const px = minX + rand() * spanX;
        const pz = minZ + rand() * spanZ;
        if (!isInsideAreaWithHoles(px, pz, g)) continue;
        const isCyp = rand() < cypressChance;
        if (tryAddTree(px, pz, isCyp, 0.78, 1.55, LAYERS.landuseAccent, minSpacing, 1.4)) {
          placed++;
        }
      }
    }

    if (bushTransforms.length < CAPS.bushes && bushTarget > 0) {
      let bPlaced = 0;
      const maxBAttempts = bushTarget * 6;
      for (let a = 0; a < maxBAttempts && bPlaced < bushTarget && bushTransforms.length < CAPS.bushes; a++) {
        const px = minX + rand() * spanX;
        const pz = minZ + rand() * spanZ;
        if (!isInsideAreaWithHoles(px, pz, g)) continue;
        if (tryAddBush(px, pz, LAYERS.landuseAccent)) {
          bPlaced++;
        }
      }
    }

    // Add park benches along parks, gardens, and playgrounds
    if (
      (g.kind === 'park' || g.kind === 'garden' || g.kind === 'playground') &&
      benchTransforms.length < CAPS.benches &&
      g.area > 160
    ) {
      const benchTarget = Math.min(6, Math.max(1, Math.floor(g.area / 650)));
      const center = polygonCentroid(g.poly);
      let bp = 0;
      for (let a = 0; a < benchTarget * 8 && bp < benchTarget && benchTransforms.length < CAPS.benches; a++) {
        const px = minX + rand() * spanX;
        const pz = minZ + rand() * spanZ;
        if (!inMap(px, pz) || !isInsideAreaWithHoles(px, pz, g)) continue;
        if (distToSpawn(px, pz) < 8) continue;
        if (benchGrid.hasNearby(px, pz, 9)) continue;
        if (buildings.containsPoint(px, pz, 1.4)) continue;
        if (roads.isOnRoad(px, pz, 1.2)) continue;
        const rotY = Math.atan2(center.x - px, center.z - pz) + (rand() - 0.5) * 0.5;
        benchTransforms.push({ x: px, y: LAYERS.landuseAccent, z: pz, rotY, sx: 1, sy: 1, sz: 1 });
        benchGrid.add(px, pz);
        bp++;

        // Pair a trash bin beside ~60% of park benches
        if (binTransforms.length < CAPS.bins && rand() < 0.6) {
          const tx = Math.cos(rotY);
          const tz = -Math.sin(rotY);
          const bx = px + tx * 1.45;
          const bz = pz + tz * 1.45;
          if (inMap(bx, bz) && !binGrid.hasNearby(bx, bz, 6) && !buildings.containsPoint(bx, bz, 0.8) && !roads.isOnRoad(bx, bz, 0.5)) {
            binTransforms.push({ x: bx, y: LAYERS.landuseAccent, z: bz, rotY: 0, sx: 1, sy: 1, sz: 1 });
            binGrid.add(bx, bz);
          }
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3. Parked Cars (parallel to curbs on residential/unclassified/tertiary/secondary)
  // -------------------------------------------------------------------------
  const carEligibleTypes = new Set(['residential', 'unclassified', 'tertiary', 'secondary']);
  // Shuffle segment traversal deterministically so cars spread across the whole neighborhood
  const segIndices = [];
  for (let i = 0; i < roadSegments.length; i++) {
    const seg = roadSegments[i];
    if (seg.drivable && carEligibleTypes.has(seg.type) && seg.len >= 32) {
      segIndices.push(i);
    }
  }
  for (let i = segIndices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = segIndices[i];
    segIndices[i] = segIndices[j];
    segIndices[j] = tmp;
  }

  for (let si = 0; si < segIndices.length && carTransforms.length < CAPS.parkedCars; si++) {
    const segIdx = segIndices[si];
    const seg = roadSegments[segIdx];
    const isNarrow = seg.width < 8.4;
    const curbOffset = Math.max(1.2, seg.halfWidth - 1.12);
    const sides = isNarrow ? [rand() < 0.5 ? 1 : -1] : [1, -1];

    for (let sd = 0; sd < sides.length && carTransforms.length < CAPS.parkedCars; sd++) {
      const side = sides[sd];
      let cursor = 14 + rand() * 8;
      const limit = seg.len - 14;

      while (cursor < limit && carTransforms.length < CAPS.parkedCars) {
        // Natural gaps between parked cars
        if (rand() < 0.36) {
          cursor += 6.5 + rand() * 9.0;
          continue;
        }

        const px = seg.x1 + seg.tx * cursor + seg.nx * curbOffset * side;
        const pz = seg.z1 + seg.tz * cursor + seg.nz * curbOffset * side;

        const minCarSpacing = isNarrow ? 9.5 : 7.0;
        if (
          inMap(px, pz) &&
          distToSpawn(px, pz) >= 20 &&
          !roads.isNearIntersection(px, pz, 20) &&
          !carGrid.hasNearby(px, pz, minCarSpacing) &&
          !buildings.containsPoint(px, pz, 1.35) &&
          !roads.isOnRoad(px, pz, 0.3, segIdx, true)
        ) {
          // Face along the right-hand lane direction (parallel to curb) + pitch cleanly with hillside slope
          const dirSign = side >= 0 ? 1 : -1;
          const fx = seg.tx * dirSign;
          const fz = seg.tz * dirSign;
          const rotY = Math.atan2(fx, fz);
          let rotX = 0;
          if (terrain?.loaded) {
            const yf = terrainY(px + fx * 1.4, pz + fz * 1.4);
            const yb = terrainY(px - fx * 1.4, pz - fz * 1.4);
            rotX = THREE.MathUtils.clamp(-Math.atan2(yf - yb, 2.8), -0.25, 0.25);
          }
          const rollArch = rand();
          const arch = rollArch < 0.42 ? 0 : rollArch < 0.77 ? 1 : 2;
          carTransforms.push({ x: px, y: seg.layer, z: pz, rotX, rotY, sx: 1, sy: 1, sz: 1, arch });
          carColors.push(pick(CAR_COLORS));
          carGrid.add(px, pz);
        }

        cursor += 6.2 + rand() * 4.8;
      }
    }
  }

  // -------------------------------------------------------------------------
  // 4. Street Furniture: OSM Benches, Sidewalk Benches & Trash Bins
  // -------------------------------------------------------------------------
  if (Array.isArray(osmData?.benches)) {
    for (let i = 0; i < osmData.benches.length && benchTransforms.length < CAPS.benches; i++) {
      const pt = getPointXY(osmData.benches[i]);
      if (!pt || !inMap(pt.x, pt.z) || distToSpawn(pt.x, pt.z) < 8) continue;
      if (benchGrid.hasNearby(pt.x, pt.z, 3)) continue;
      if (buildings.containsPoint(pt.x, pt.z, 0.9)) continue;
      if (roads.isOnRoad(pt.x, pt.z, 0.5)) continue;
      benchTransforms.push({
        x: pt.x,
        y: LAYERS.landuseAccent,
        z: pt.z,
        rotY: rand() * Math.PI * 2,
        sx: 1,
        sy: 1,
        sz: 1,
      });
      benchGrid.add(pt.x, pt.z);
    }
  }

  // Occasional sidewalk benches along wide avenues
  for (let i = 0; i < roadSegments.length && benchTransforms.length < CAPS.benches; i++) {
    const seg = roadSegments[i];
    if (!seg.drivable || !seg.sidewalk || seg.priority < 7 || seg.len < 42) continue;
    if (rand() > 0.35) continue;
    const dist = seg.len * (0.35 + rand() * 0.3);
    const side = rand() < 0.5 ? 1 : -1;
    const offset = seg.halfWidth + 1.5;
    const px = seg.x1 + seg.tx * dist + seg.nx * offset * side;
    const pz = seg.z1 + seg.tz * dist + seg.nz * offset * side;

    if (!inMap(px, pz) || distToSpawn(px, pz) < 10) continue;
    if (benchGrid.hasNearby(px, pz, 28)) continue;
    if (lampGrid.hasNearby(px, pz, 2.6)) continue;
    if (treeGrid.hasNearby(px, pz, 2.4)) continue;
    if (buildings.containsPoint(px, pz, 1.2)) continue;
    if (roads.isOnRoad(px, pz, 0.6, i)) continue;

    const rotY = Math.atan2(-seg.nx * side, -seg.nz * side);
    benchTransforms.push({ x: px, y: LAYERS.sidewalk, z: pz, rotY, sx: 1, sy: 1, sz: 1 });
    benchGrid.add(px, pz);

    if (binTransforms.length < CAPS.bins) {
      const bx = px + seg.tx * 1.6;
      const bz = pz + seg.tz * 1.6;
      if (inMap(bx, bz) && !binGrid.hasNearby(bx, bz, 8) && !buildings.containsPoint(bx, bz, 0.8) && !roads.isOnRoad(bx, bz, 0.4, i)) {
        binTransforms.push({ x: bx, y: LAYERS.sidewalk, z: bz, rotY: 0, sx: 1, sy: 1, sz: 1 });
        binGrid.add(bx, bz);
      }
    }
  }

  // Trash bins near OSM bus stops & crossings
  const binAnchors = [];
  if (Array.isArray(osmData?.busStops)) binAnchors.push(...osmData.busStops);
  if (Array.isArray(osmData?.crossings)) binAnchors.push(...osmData.crossings);

  for (let i = 0; i < binAnchors.length && binTransforms.length < CAPS.bins; i++) {
    const pt = getPointXY(binAnchors[i]);
    if (!pt) continue;
    // Offset slightly off center so bin lands near sidewalk curb
    const angle = rand() * Math.PI * 2;
    const bx = pt.x + Math.cos(angle) * 3.8;
    const bz = pt.z + Math.sin(angle) * 3.8;
    if (!inMap(bx, bz) || binGrid.hasNearby(bx, bz, 8)) continue;
    if (buildings.containsPoint(bx, bz, 0.8)) continue;
    if (roads.isOnRoad(bx, bz, 0.3, -1, true)) continue;
    binTransforms.push({ x: bx, y: LAYERS.sidewalk, z: bz, rotY: 0, sx: 1, sy: 1, sz: 1 });
    binGrid.add(bx, bz);
  }

  // -------------------------------------------------------------------------
  // 5. Traffic Signs (DUR / Yield / 50 near major intersections)
  // -------------------------------------------------------------------------
  const interList = roads.majorIntersections;
  for (let i = 0; i < interList.length && signPoleTransforms.length < CAPS.signs; i++) {
    const inter = interList[i];
    // Pick up to 2 incoming road legs per intersection
    const legsToMark = Math.min(2, inter.segs.length);
    for (let k = 0; k < legsToMark && signPoleTransforms.length < CAPS.signs; k++) {
      const segRef = inter.segs[k];
      const seg = roadSegments[segRef.idx];
      if (!seg || !seg.sidewalk || seg.len < 16) continue;

      // Stand ~8m back from the intersection center along the leg, on the right curb edge
      const backX = inter.x + segRef.tx * 8.5;
      const backZ = inter.z + segRef.tz * 8.5;
      const rightX = segRef.tz;
      const rightZ = -segRef.tx;
      const offset = seg.halfWidth + 0.52;
      const px = backX + rightX * offset;
      const pz = backZ + rightZ * offset;

      if (!inMap(px, pz) || distToSpawn(px, pz) < 8) continue;
      if (signGrid.hasNearby(px, pz, 9)) continue;
      if (buildings.containsPoint(px, pz, 0.6)) continue;
      if (roads.isOnRoad(px, pz, 0.25, segRef.idx, true)) continue;

      // Face oncoming traffic (looking away from intersection back along the road)
      const rotY = Math.atan2(segRef.tx, segRef.tz);
      const tf = { x: px, y: LAYERS.sidewalk, z: pz, rotY, sx: 1, sy: 1, sz: 1 };
      signPoleTransforms.push(tf);
      signGrid.add(px, pz);

      const roll = rand();
      // Clone transform object so liftAll never applies terrainY twice!
      if (seg.priority >= 7 && roll < 0.45) {
        signSpeedTransforms.push({ ...tf });
      } else if (roll < 0.52) {
        signStopTransforms.push({ ...tf });
      } else {
        signYieldTransforms.push({ ...tf });
      }
    }
  }

  // Ground all instanced street props onto real Copernicus DEM terrain
  if (terrain?.loaded) {
    const liftAll = (arr) => {
      for (let i = 0; i < arr.length; i++) {
        arr[i].y += terrainY(arr[i].x, arr[i].z);
      }
    };
    liftAll(lampTransforms);
    liftAll(broadleafTransforms);
    liftAll(cypressTransforms);
    liftAll(bushTransforms);
    liftAll(carTransforms);
    liftAll(benchTransforms);
    liftAll(binTransforms);
    liftAll(signPoleTransforms);
    liftAll(signStopTransforms);
    liftAll(signYieldTransforms);
    liftAll(signSpeedTransforms);
  }

  // -------------------------------------------------------------------------
  // 6. Build Shared Materials & InstancedMeshes
  // -------------------------------------------------------------------------
  const addMesh = (mesh) => {
    if (!mesh) return false;
    group.add(mesh);
    return true;
  };

  let drawCalls = 0;

  // Street lamps
  if (lampTransforms.length > 0) {
    const { poleGeo, bulbGeo, haloGeo } = createLampGeometries();
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x262a33,
      roughness: 0.5,
      metalness: 0.72,
    });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: new THREE.Color(SUNSET_COLORS.lampGlow),
      emissiveIntensity: 2.3,
      roughness: 0.2,
      toneMapped: false,
    });
    const haloTex = createLampHaloTexture();
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      color: 0xffc873,
      transparent: true,
      opacity: 0.30,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });

    if (addMesh(createInstancedMesh(poleGeo, metalMat, lampTransforms, null, { name: 'LampPoles', castShadow: false, receiveShadow: true }))) drawCalls++;
    if (addMesh(createInstancedMesh(bulbGeo, bulbMat, lampTransforms, null, { name: 'LampBulbs', castShadow: false, receiveShadow: false }))) drawCalls++;
    if (addMesh(createInstancedMesh(haloGeo, haloMat, lampTransforms, null, { name: 'LampHalos', castShadow: false, receiveShadow: false, renderOrder: 2 }))) drawCalls++;
  }

  const windUniforms = { uWindTime: { value: 0 } };
  const contactTex = createContactShadowTexture();
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.65,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });

  // Shared bark material for trees
  const barkMat = new THREE.MeshStandardMaterial({
    color: 0x5c4736,
    roughness: 0.94,
    metalness: 0.0,
  });

  // Broadleaf deciduous trees with branched trunks + alpha-cutout leaf cards + GPU wind sway
  if (broadleafTransforms.length > 0) {
    const { trunkGeo, canopyGeo } = createBroadleafTreeGeometries();
    const leafTex = createLeafCardTexture('plane');
    const foliageMat = applyWindSway(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: leafTex,
      alphaTest: 0.38,
      side: THREE.DoubleSide,
      roughness: 0.84,
      metalness: 0.0,
    }), windUniforms, 0.16);
    if (addMesh(createInstancedMesh(trunkGeo, barkMat, broadleafTransforms, null, { name: 'BroadleafTrunks', castShadow: true, receiveShadow: true }))) drawCalls++;
    if (addMesh(createInstancedMesh(canopyGeo, foliageMat, broadleafTransforms, broadleafColors, { name: 'BroadleafCanopies', castShadow: false, receiveShadow: false }))) drawCalls++;
    const treeShadows = broadleafTransforms.map((t) => ({
      x: t.x,
      y: t.y + 0.03,
      z: t.z,
      rotX: -Math.PI / 2,
      rotY: 0,
      sx: 4.2 * (t.sx ?? 1),
      sy: 4.2 * (t.sz ?? 1),
      sz: 1,
    }));
    if (addMesh(createInstancedMesh(new THREE.PlaneGeometry(1, 1), contactShadowMat, treeShadows, null, { name: 'BroadleafShadows', castShadow: false, receiveShadow: false }))) drawCalls++;
  }

  // Mediterranean cypress trees with flame-shaped needle cards + GPU wind sway
  if (cypressTransforms.length > 0) {
    const { trunkGeo, canopyGeo } = createCypressTreeGeometries();
    const cypressTex = createLeafCardTexture('cypress');
    const cypressMat = applyWindSway(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: cypressTex,
      alphaTest: 0.38,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.0,
    }), windUniforms, 0.11);
    if (addMesh(createInstancedMesh(trunkGeo, barkMat, cypressTransforms, null, { name: 'CypressTrunks', castShadow: true, receiveShadow: true }))) drawCalls++;
    if (addMesh(createInstancedMesh(canopyGeo, cypressMat, cypressTransforms, cypressColors, { name: 'CypressCanopies', castShadow: false, receiveShadow: false }))) drawCalls++;
  }

  // Bushes / shrubs with alpha-cutout leaf cards + GPU wind sway
  if (bushTransforms.length > 0) {
    const bushGeo = createBushGeometry();
    const bushTex = createLeafCardTexture('bush');
    const bushMat = applyWindSway(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: bushTex,
      alphaTest: 0.38,
      side: THREE.DoubleSide,
      roughness: 0.88,
      metalness: 0.0,
    }), windUniforms, 0.06);
    if (addMesh(createInstancedMesh(bushGeo, bushMat, bushTransforms, bushColors, { name: 'Bushes', castShadow: false, receiveShadow: true }))) drawCalls++;
  }

  // Parked cars: 3 multi-part lofted vehicle archetypes (sedan, hatchback, SUV)
  if (carTransforms.length > 0) {
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.56,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.25,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x162230,
      roughness: 0.10,
      metalness: 0.35,
      clearcoat: 1.0,
      envMapIntensity: 1.45,
    });
    const trimWheelMat = new THREE.MeshStandardMaterial({
      color: 0x1d2026,
      roughness: 0.78,
      metalness: 0.22,
    });
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xb82222,
      emissive: 0x991b1b,
      emissiveIntensity: 0.82,
      roughness: 0.24,
    });
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xede7db,
      emissive: 0x453b28,
      emissiveIntensity: 0.42,
      roughness: 0.16,
      metalness: 0.65,
    });

    const archBuckets = [[], [], []];
    const archColors = [[], [], []];
    for (let i = 0; i < carTransforms.length; i++) {
      const idx = carTransforms[i].arch ?? 0;
      archBuckets[idx].push(carTransforms[i]);
      archColors[idx].push(carColors[i]);
    }

    for (let a = 0; a < CAR_ARCHETYPES.length; a++) {
      const tfs = archBuckets[a];
      if (!tfs.length) continue;
      const label = CAR_ARCHETYPES[a];
      const { bodyGeo, glassGeo, wheelsTrimGeo, headlightsGeo, taillightsGeo } = buildParkedCarArchetype(label);
      if (addMesh(createInstancedMesh(bodyGeo, bodyMat, tfs, archColors[a], { name: `ParkedCarBody_${label}`, castShadow: true, receiveShadow: true }))) drawCalls++;
      if (addMesh(createInstancedMesh(glassGeo, glassMat, tfs, null, { name: `ParkedCarGlass_${label}`, castShadow: false, receiveShadow: true }))) drawCalls++;
      if (addMesh(createInstancedMesh(wheelsTrimGeo, trimWheelMat, tfs, null, { name: `ParkedCarTrimWheels_${label}`, castShadow: false, receiveShadow: true }))) drawCalls++;
      if (addMesh(createInstancedMesh(taillightsGeo, tailMat, tfs, null, { name: `ParkedCarTails_${label}`, castShadow: false, receiveShadow: false }))) drawCalls++;
      if (addMesh(createInstancedMesh(headlightsGeo, headMat, tfs, null, { name: `ParkedCarHeads_${label}`, castShadow: false, receiveShadow: false }))) drawCalls++;
    }

    const carShadows = carTransforms.map((t) => ({
      x: t.x,
      y: t.y + 0.025,
      z: t.z,
      rotX: -Math.PI / 2,
      rotY: 0,
      rotZ: -(t.rotY || 0),
      sx: 2.45,
      sy: 5.05,
      sz: 1,
    }));
    if (addMesh(createInstancedMesh(new THREE.PlaneGeometry(1, 1), contactShadowMat, carShadows, null, { name: 'ParkedCarShadows', castShadow: false, receiveShadow: false }))) drawCalls++;
  }

  // Park & sidewalk benches
  if (benchTransforms.length > 0) {
    const { woodGeo, frameGeo } = createBenchGeometries();
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x7c5337,
      roughness: 0.86,
      metalness: 0.02,
    });
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x242830,
      roughness: 0.55,
      metalness: 0.7,
    });
    if (addMesh(createInstancedMesh(woodGeo, woodMat, benchTransforms, null, { name: 'BenchWood', castShadow: false, receiveShadow: true }))) drawCalls++;
    if (addMesh(createInstancedMesh(frameGeo, ironMat, benchTransforms, null, { name: 'BenchFrames', castShadow: false, receiveShadow: true }))) drawCalls++;
  }

  // Trash bins
  if (binTransforms.length > 0) {
    const binGeo = createBinGeometry();
    const binMat = new THREE.MeshStandardMaterial({
      color: 0x2c3f36,
      roughness: 0.65,
      metalness: 0.35,
    });
    if (addMesh(createInstancedMesh(binGeo, binMat, binTransforms, null, { name: 'TrashBins', castShadow: false, receiveShadow: true }))) drawCalls++;
  }

  // Traffic signs
  if (signPoleTransforms.length > 0) {
    const { poleGeo, plateGeo } = createSignGeometries();
    const poleMat = new THREE.MeshStandardMaterial({
      color: 0x8e959f,
      roughness: 0.42,
      metalness: 0.75,
    });
    if (addMesh(createInstancedMesh(poleGeo, poleMat, signPoleTransforms, null, { name: 'SignPoles', castShadow: false, receiveShadow: true }))) drawCalls++;

    const makePlateMat = (tex) =>
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.4,
        metalness: 0.15,
      });

    if (signStopTransforms.length > 0) {
      if (addMesh(createInstancedMesh(plateGeo, makePlateMat(createStopSignTexture()), signStopTransforms, null, { name: 'SignPlatesStop', castShadow: false, receiveShadow: true }))) drawCalls++;
    }
    if (signYieldTransforms.length > 0) {
      if (addMesh(createInstancedMesh(plateGeo, makePlateMat(createYieldSignTexture()), signYieldTransforms, null, { name: 'SignPlatesYield', castShadow: false, receiveShadow: true }))) drawCalls++;
    }
    if (signSpeedTransforms.length > 0) {
      if (addMesh(createInstancedMesh(plateGeo, makePlateMat(createSpeedSignTexture('50')), signSpeedTransforms, null, { name: 'SignPlatesSpeed50', castShadow: false, receiveShadow: true }))) drawCalls++;
    }
  }

  if (scene) {
    scene.add(group);
  }

  // Build 2D polygon colliders for large street obstacles (parked cars & tree trunks)
  const colliders = [];
  const makeOrientedBoxPoly = (x, z, rotY, halfW, halfL) => {
    const c = Math.cos(rotY || 0);
    const s = Math.sin(rotY || 0);
    const corners = [
      [-halfW, -halfL],
      [halfW, -halfL],
      [halfW, halfL],
      [-halfW, halfL],
    ];
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    const outer = corners.map(([lx, lz]) => {
      const wx = x + lx * c + lz * s;
      const wz = z - lx * s + lz * c;
      if (wx < minX) minX = wx;
      if (wx > maxX) maxX = wx;
      if (wz < minZ) minZ = wz;
      if (wz > maxZ) maxZ = wz;
      return { x: wx, z: wz };
    });
    return { outer, holes: [], minX, maxX, minZ, maxZ };
  };

  for (let i = 0; i < carTransforms.length; i++) {
    const t = carTransforms[i];
    const halfW = 0.92 * (t.sx ?? 1);
    const halfL = 2.15 * (t.sz ?? 1);
    const box = makeOrientedBoxPoly(t.x, t.z, t.rotY || 0, halfW, halfL);
    colliders.push({ id: `parked_${i}`, ...box });
  }

  for (let i = 0; i < broadleafTransforms.length; i++) {
    const t = broadleafTransforms[i];
    const r = 0.34 * (t.sx ?? 1);
    const box = makeOrientedBoxPoly(t.x, t.z, 0, r, r);
    colliders.push({ id: `tree_b_${i}`, ...box });
  }

  for (let i = 0; i < cypressTransforms.length; i++) {
    const t = cypressTransforms[i];
    const r = 0.30 * (t.sx ?? 1);
    const box = makeOrientedBoxPoly(t.x, t.z, 0, r, r);
    colliders.push({ id: `tree_c_${i}`, ...box });
  }

  const stats = {
    lamps: lampTransforms.length,
    trees: totalTrees(),
    bushes: bushTransforms.length,
    parkedCars: carTransforms.length,
    benches: benchTransforms.length,
    bins: binTransforms.length,
    signs: signPoleTransforms.length,
    drawCalls,
    colliders: colliders.length,
  };

  const update = (elapsed = 0) => {
    windUniforms.uWindTime.value = elapsed;
  };

  return { group, stats, colliders, update };
}
