import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYERS } from './config.js';
import { hashString, polygonArea2D, signedArea2D } from './projection.js';
import { applyWorldSurfaceShader } from './pbrShaders.js';

const GRID_CELL_SIZE = 40;
const SIDEWALK_CHUNK_LEN = 4.5;
const MARKING_CHUNK_LEN = 3.0;
const MARKING_GAP_LEN = 3.5;

const SIDEWALK_WIDTHS = {
  trunk: 2.8,
  primary: 2.8,
  primary_link: 2.0,
  secondary: 2.4,
  secondary_link: 2.0,
  tertiary: 2.0,
  tertiary_link: 1.6,
  residential: 1.6,
  unclassified: 1.6,
  living_street: 1.3,
};

const LANDUSE_BASE_STYLES = {
  residential: { color: 0xa4aa8e, yOffset: 0.0, tex: 'grass', uvScale: 12, roughness: 0.96, shaderMode: 'residential' },
  farmland: { color: 0x9aa36e, yOffset: 0.004, tex: 'grass', uvScale: 20, roughness: 0.97, shaderMode: 'farmland' },
  industrial: { color: 0x8e8d8c, yOffset: 0.006, tex: 'concrete', uvScale: 12, roughness: 0.92, shaderMode: 'industrial' },
  commercial: { color: 0xbcb3a4, yOffset: 0.008, tex: 'plaza', uvScale: 9, roughness: 0.89, shaderMode: 'commercial' },
  retail: { color: 0xc2b5a7, yOffset: 0.008, tex: 'plaza', uvScale: 9, roughness: 0.89, shaderMode: 'commercial' },
  cemetery: { color: 0x7e996b, yOffset: 0.01, tex: 'grass', uvScale: 15, roughness: 0.96, shaderMode: 'park' },
  brownfield: { color: 0x9e8c74, yOffset: 0.012, tex: 'soil', uvScale: 11, roughness: 0.98, shaderMode: 'construction' },
  construction: { color: 0xb0987b, yOffset: 0.012, tex: 'soil', uvScale: 9, roughness: 0.98, shaderMode: 'construction' },
  garages: { color: 0x868582, yOffset: 0.012, tex: 'parking', uvScale: 9, roughness: 0.92, shaderMode: 'industrial' },
  sand: { color: 0xc8b594, yOffset: 0.014, tex: 'soil', uvScale: 10, roughness: 0.96, shaderMode: 'landuse' },
  bare_rock: { color: 0x968f86, yOffset: 0.014, tex: 'concrete', uvScale: 12, roughness: 0.95, shaderMode: 'industrial' },
};

const LANDUSE_ACCENT_STYLES = {
  forest: { color: 0x678350, y: 0.028, tex: 'grass', uvScale: 20, roughness: 0.97, shaderMode: 'park' },
  wood: { color: 0x6e8b55, y: 0.029, tex: 'grass', uvScale: 20, roughness: 0.97, shaderMode: 'park' },
  scrub: { color: 0x82965e, y: 0.032, tex: 'grass', uvScale: 16, roughness: 0.96, shaderMode: 'park' },
  heath: { color: 0x929963, y: 0.032, tex: 'grass', uvScale: 16, roughness: 0.96, shaderMode: 'park' },
  meadow: { color: 0x8fa661, y: 0.033, tex: 'grass', uvScale: 18, roughness: 0.95, shaderMode: 'park' },
  orchard: { color: 0x849d5b, y: 0.033, tex: 'grass', uvScale: 16, roughness: 0.95, shaderMode: 'park' },
  park: { color: 0x84aa62, y: 0.038, tex: 'grass', uvScale: 14, roughness: 0.94, shaderMode: 'park' },
  garden: { color: 0x89b065, y: 0.039, tex: 'grass', uvScale: 13, roughness: 0.94, shaderMode: 'park' },
  grass: { color: 0x96b06d, y: 0.037, tex: 'grass', uvScale: 14, roughness: 0.95, shaderMode: 'park' },
  school: { color: 0xc0b5a4, y: 0.042, tex: 'plaza', uvScale: 9, roughness: 0.89, shaderMode: 'commercial' },
  hospital: { color: 0xc5bbb0, y: 0.042, tex: 'plaza', uvScale: 9, roughness: 0.89, shaderMode: 'commercial' },
  civic: { color: 0xc4bab0, y: 0.042, tex: 'plaza', uvScale: 9, roughness: 0.89, shaderMode: 'commercial' },
  sports_centre: { color: 0xb0aa9a, y: 0.043, tex: 'plaza', uvScale: 9, roughness: 0.90, shaderMode: 'commercial' },
  playground: { color: 0xc08c6c, y: 0.046, tex: 'soil', uvScale: 7, roughness: 0.93, shaderMode: 'landuse' },
  pitch: { color: 0x6ea35a, y: 0.048, tex: 'grass', uvScale: 10, roughness: 0.90, shaderMode: 'park' },
  track: { color: 0xb26a56, y: 0.048, tex: 'soil', uvScale: 8, roughness: 0.92, shaderMode: 'landuse' },
  marina: { color: 0xaea496, y: 0.048, tex: 'plaza', uvScale: 9, roughness: 0.90, shaderMode: 'commercial' },
  parking: { color: 0xafb4bc, y: 0.05, tex: 'parking', uvScale: 8, roughness: 0.88, shaderMode: 'asphalt' },
  plaza: { color: 0xcdc2b0, y: 0.052, tex: 'plaza', uvScale: 8, roughness: 0.87, shaderMode: 'commercial' },
};

const ASPHALT_ROAD_TYPES = new Set([
  'motorway',
  'motorway_link',
  'trunk',
  'trunk_link',
  'primary',
  'primary_link',
  'secondary',
  'secondary_link',
  'tertiary',
  'tertiary_link',
  'residential',
  'unclassified',
  'living_street',
  'service',
]);

const EDGE_LINE_TYPES = new Set([
  'motorway',
  'motorway_link',
  'trunk',
  'trunk_link',
  'primary',
]);

const CROSSWALK_ELIGIBLE_TYPES = new Set([
  'primary',
  'primary_link',
  'secondary',
  'secondary_link',
  'tertiary',
  'tertiary_link',
  'residential',
  'unclassified',
  'living_street',
]);

const SPAWN_EXCLUDED_TYPES = new Set([
  'motorway',
  'motorway_link',
  'trunk',
  'trunk_link',
]);

function prepareTexture(tex) {
  if (!tex) return null;
  const resolved = tex.isTexture ? tex : tex.map || null;
  if (!resolved) return null;
  resolved.wrapS = THREE.RepeatWrapping;
  resolved.wrapT = THREE.RepeatWrapping;
  return resolved;
}

class GeometryAccumulator {
  constructor(yOffsetFn = null) {
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.yOffsetFn = yOffsetFn;
  }

  get hasData() {
    return this.positions.length > 0;
  }

  pushVertex(x, y, z, nx, ny, nz, u, v) {
    const dy = this.yOffsetFn ? this.yOffsetFn(x, z) : 0;
    this.positions.push(x, y + dy, z);
    this.normals.push(nx, ny, nz);
    this.uvs.push(u, v);
  }

  /**
   * Emits a horizontal quad facing +Y with normal (0, 1, 0).
   * Expected corner order when looking down from +Y: aL, aR (start), bR, bL (end)
   * where a -> b is forward D and R = (-D.z, D.x) points from L to R.
   */
  addQuadUp(aLx, aLz, aRx, aRz, bRx, bRz, bLx, bLz, y, u0, v0, u1, v1) {
    // Verify orientation just once via cross-product Y; flip winding if ever inverted.
    const e1x = aRx - aLx;
    const e1z = aRz - aLz;
    const e2x = bRx - aLx;
    const e2z = bRz - aLz;
    const crossY = e1z * e2x - e1x * e2z;

    if (crossY >= 0) {
      this.pushVertex(aLx, y, aLz, 0, 1, 0, u0, v0);
      this.pushVertex(aRx, y, aRz, 0, 1, 0, u1, v0);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, u1, v1);

      this.pushVertex(aLx, y, aLz, 0, 1, 0, u0, v0);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, u1, v1);
      this.pushVertex(bLx, y, bLz, 0, 1, 0, u0, v1);
    } else {
      this.pushVertex(aLx, y, aLz, 0, 1, 0, u0, v0);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, u1, v1);
      this.pushVertex(aRx, y, aRz, 0, 1, 0, u1, v0);

      this.pushVertex(aLx, y, aLz, 0, 1, 0, u0, v0);
      this.pushVertex(bLx, y, bLz, 0, 1, 0, u0, v1);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, u1, v1);
    }
  }

  /**
   * Emits a horizontal quad with world-meter planar UVs (x/uvScale, -z/uvScale).
   */
  addQuadUpWorldUV(aLx, aLz, aRx, aRz, bRx, bRz, bLx, bLz, y, uvScale) {
    const inv = 1 / uvScale;
    const e1x = aRx - aLx;
    const e1z = aRz - aLz;
    const e2x = bRx - aLx;
    const e2z = bRz - aLz;
    const crossY = e1z * e2x - e1x * e2z;

    if (crossY >= 0) {
      this.pushVertex(aLx, y, aLz, 0, 1, 0, aLx * inv, -aLz * inv);
      this.pushVertex(aRx, y, aRz, 0, 1, 0, aRx * inv, -aRz * inv);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, bRx * inv, -bRz * inv);

      this.pushVertex(aLx, y, aLz, 0, 1, 0, aLx * inv, -aLz * inv);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, bRx * inv, -bRz * inv);
      this.pushVertex(bLx, y, bLz, 0, 1, 0, bLx * inv, -bLz * inv);
    } else {
      this.pushVertex(aLx, y, aLz, 0, 1, 0, aLx * inv, -aLz * inv);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, bRx * inv, -bRz * inv);
      this.pushVertex(aRx, y, aRz, 0, 1, 0, aRx * inv, -aRz * inv);

      this.pushVertex(aLx, y, aLz, 0, 1, 0, aLx * inv, -aLz * inv);
      this.pushVertex(bLx, y, bLz, 0, 1, 0, bLx * inv, -bLz * inv);
      this.pushVertex(bRx, y, bRz, 0, 1, 0, bRx * inv, -bRz * inv);
    }
  }

  /**
   * Emits a flat horizontal disc cap facing +Y with world-meter UVs.
   */
  addDiscUp(cx, cz, radius, y, segments, uvScale) {
    const inv = 1 / uvScale;
    const step = (Math.PI * 2) / segments;
    for (let i = 0; i < segments; i++) {
      const t0 = i * step;
      const t1 = (i + 1) * step;
      const x0 = cx + Math.cos(t0) * radius;
      const z0 = cz - Math.sin(t0) * radius;
      const x1 = cx + Math.cos(t1) * radius;
      const z1 = cz - Math.sin(t1) * radius;

      this.pushVertex(cx, y, cz, 0, 1, 0, cx * inv, -cz * inv);
      this.pushVertex(x0, y, z0, 0, 1, 0, x0 * inv, -z0 * inv);
      this.pushVertex(x1, y, z1, 0, 1, 0, x1 * inv, -z1 * inv);
    }
  }

  /**
   * Emits a vertical quad between (x0, z0) and (x1, z1) from y0 to y1,
   * automatically oriented so the face normal points along (nx, 0, nz).
   */
  addVerticalQuad(x0, z0, x1, z1, y0, y1, nx, nz, uvScale) {
    let ax = x0;
    let az = z0;
    let bx = x1;
    let bz = z1;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return;
    // Right-hand normal of (a -> b) is (-dz, dx)
    const dot = -dz * nx + dx * nz;
    if (dot < 0) {
      ax = x1;
      az = z1;
      bx = x0;
      bz = z0;
    }
    const nLen = Math.hypot(nx, nz) || 1;
    const unx = nx / nLen;
    const unz = nz / nLen;
    const uMax = len / uvScale;
    const vMax = Math.abs(y1 - y0) / uvScale;

    this.pushVertex(ax, y0, az, unx, 0, unz, 0, 0);
    this.pushVertex(bx, y0, bz, unx, 0, unz, uMax, 0);
    this.pushVertex(bx, y1, bz, unx, 0, unz, uMax, vMax);

    this.pushVertex(ax, y0, az, unx, 0, unz, 0, 0);
    this.pushVertex(bx, y1, bz, unx, 0, unz, uMax, vMax);
    this.pushVertex(ax, y1, az, unx, 0, unz, 0, vMax);
  }

  toBufferGeometry() {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    return geom;
  }
}

/**
 * Subdivides large horizontal triangles in XZ so sloped DEM polygons conform cleanly
 * without slicing through hillsides or creating z-fighting ridges.
 */
function subdivideXZTriangles(posAttr, maxEdgeLen = 24, maxPasses = 3, maxTriangles = 4500) {
  const maxEdgeSq = maxEdgeLen * maxEdgeLen;
  let tris = [];
  for (let i = 0; i + 2 < posAttr.count; i += 3) {
    tris.push(
      posAttr.getX(i), posAttr.getZ(i),
      posAttr.getX(i + 1), posAttr.getZ(i + 1),
      posAttr.getX(i + 2), posAttr.getZ(i + 2)
    );
  }

  for (let pass = 0; pass < maxPasses; pass++) {
    const curCount = tris.length / 6;
    if (curCount >= maxTriangles) break;
    let didSplit = false;
    const next = [];
    for (let i = 0; i < tris.length; i += 6) {
      const ax = tris[i], az = tris[i + 1];
      const bx = tris[i + 2], bz = tris[i + 3];
      const cx = tris[i + 4], cz = tris[i + 5];

      const d0 = (bx - ax) * (bx - ax) + (bz - az) * (bz - az);
      const d1 = (cx - bx) * (cx - bx) + (cz - bz) * (cz - bz);
      const d2 = (ax - cx) * (ax - cx) + (az - cz) * (az - cz);

      if ((d0 > maxEdgeSq || d1 > maxEdgeSq || d2 > maxEdgeSq) && next.length / 6 + 4 <= maxTriangles) {
        const abx = (ax + bx) * 0.5, abz = (az + bz) * 0.5;
        const bcx = (bx + cx) * 0.5, bcz = (bz + cz) * 0.5;
        const cax = (cx + ax) * 0.5, caz = (cz + az) * 0.5;
        next.push(ax, az, abx, abz, cax, caz);
        next.push(abx, abz, bx, bz, bcx, bcz);
        next.push(cax, caz, bcx, bcz, cx, cz);
        next.push(abx, abz, bcx, bcz, cax, caz);
        didSplit = true;
      } else {
        next.push(ax, az, bx, bz, cx, cz);
      }
    }
    tris = next;
    if (!didSplit) break;
  }
  return tris;
}

/**
 * Creates a normalized non-indexed horizontal polygon BufferGeometry from
 * outer & hole rings in world {x, z} coordinates, subdivided for DEM slope conformance.
 */
function buildPolygonGeometry(outer, holes, y, uvScale = 12, yOffsetFn = null, normalFn = null, maxEdgeLen = 24, d100ClipFn = null) {
  if (!outer || outer.length < 3) return null;

  const outerPts = signedArea2D(outer) < 0 ? outer : outer.slice().reverse();
  const shape = new THREE.Shape();
  shape.moveTo(outerPts[0].x, -outerPts[0].z);
  for (let i = 1; i < outerPts.length; i++) {
    shape.lineTo(outerPts[i].x, -outerPts[i].z);
  }
  shape.closePath();

  if (Array.isArray(holes)) {
    for (let h = 0; h < holes.length; h++) {
      const hole = holes[h];
      if (!hole || hole.length < 3) continue;
      const holePts = signedArea2D(hole) > 0 ? hole : hole.slice().reverse();
      const path = new THREE.Path();
      path.moveTo(holePts[0].x, -holePts[0].z);
      for (let i = 1; i < holePts.length; i++) {
        path.lineTo(holePts[i].x, -holePts[i].z);
      }
      path.closePath();
      shape.holes.push(path);
    }
  }

  let geom;
  try {
    geom = new THREE.ShapeGeometry(shape, 1);
  } catch {
    return null;
  }

  geom.rotateX(-Math.PI / 2);
  const nonIndexed = geom.index ? geom.toNonIndexed() : geom;
  if (geom.index) geom.dispose();

  const srcPos = nonIndexed.getAttribute('position');
  if (!srcPos || srcPos.count < 3) {
    nonIndexed.dispose();
    return null;
  }

  // Check if polygon bounds overlap D-100 trench so we subdivide tighter and cull trench interior
  let overlapsD100 = false;
  if (d100ClipFn) {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < outer.length; i++) {
      const p = outer[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    if (maxX >= -155 && minX <= 80 && maxZ >= 210 && minZ <= 275) {
      overlapsD100 = true;
    }
  }

  const effectiveMaxEdge = overlapsD100 ? Math.min(maxEdgeLen, 10) : maxEdgeLen;
  let tris = yOffsetFn
    ? subdivideXZTriangles(srcPos, effectiveMaxEdge, overlapsD100 ? 4 : 3, 4500)
    : (() => {
        const arr = [];
        for (let i = 0; i + 2 < srcPos.count; i += 3) {
          arr.push(
            srcPos.getX(i), srcPos.getZ(i),
            srcPos.getX(i + 1), srcPos.getZ(i + 1),
            srcPos.getX(i + 2), srcPos.getZ(i + 2)
          );
        }
        return arr;
      })();
  nonIndexed.dispose();

  if (overlapsD100 && d100ClipFn) {
    const filtered = [];
    for (let i = 0; i < tris.length; i += 6) {
      const cx = (tris[i] + tris[i + 2] + tris[i + 4]) / 3;
      const cz = (tris[i + 1] + tris[i + 3] + tris[i + 5]) / 3;
      if (d100ClipFn(cx, cz)) continue;
      filtered.push(tris[i], tris[i + 1], tris[i + 2], tris[i + 3], tris[i + 4], tris[i + 5]);
    }
    tris = filtered;
    if (tris.length < 6) return null;
  }

  const vertCount = tris.length / 2;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const inv = 1 / uvScale;
  const tmpNorm = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < vertCount; i++) {
    const vx = tris[i * 2];
    const vz = tris[i * 2 + 1];
    const vy = y + (yOffsetFn ? yOffsetFn(vx, vz) : 0);
    positions[i * 3] = vx;
    positions[i * 3 + 1] = vy;
    positions[i * 3 + 2] = vz;
    if (normalFn) {
      normalFn(vx, vz, tmpNorm);
      normals[i * 3] = tmpNorm.x;
      normals[i * 3 + 1] = tmpNorm.y;
      normals[i * 3 + 2] = tmpNorm.z;
    } else {
      normals[i * 3] = 0;
      normals[i * 3 + 1] = 1;
      normals[i * 3 + 2] = 0;
    }
    uvs[i * 2] = vx * inv;
    uvs[i * 2 + 1] = -vz * inv;
  }

  const outGeom = new THREE.BufferGeometry();
  outGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  outGeom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  outGeom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return outGeom;
}

function mergeNormalized(geometries) {
  if (!geometries || geometries.length === 0) return null;
  if (geometries.length === 1) return geometries[0];
  const merged = mergeGeometries(geometries, false);
  for (let i = 0; i < geometries.length; i++) geometries[i].dispose();
  return merged;
}

function distToSegmentSq(px, pz, seg) {
  const vx = seg.b.x - seg.a.x;
  const vz = seg.b.z - seg.a.z;
  const wx = px - seg.a.x;
  const wz = pz - seg.a.z;
  const lenSq = seg.len * seg.len;
  let t = 0;
  if (lenSq > 1e-8) {
    t = (wx * vx + wz * vz) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
  }
  const cx = seg.a.x + t * vx;
  const cz = seg.a.z + t * vz;
  const dx = px - cx;
  const dz = pz - cz;
  return { distSq: dx * dx + dz * dz, cx, cz, t };
}

class SpatialSegmentGrid {
  constructor(segments, cellSize = GRID_CELL_SIZE) {
    this.cellSize = cellSize;
    this.invCell = 1 / cellSize;
    this.cells = new Map();
    this.segments = segments;

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      const pad = seg.width * 0.5 + 2.0;
      const minX = Math.floor((Math.min(seg.a.x, seg.b.x) - pad) * this.invCell);
      const maxX = Math.floor((Math.max(seg.a.x, seg.b.x) + pad) * this.invCell);
      const minZ = Math.floor((Math.min(seg.a.z, seg.b.z) - pad) * this.invCell);
      const maxZ = Math.floor((Math.max(seg.a.z, seg.b.z) + pad) * this.invCell);

      for (let gx = minX; gx <= maxX; gx++) {
        for (let gz = minZ; gz <= maxZ; gz++) {
          const key = `${gx},${gz}`;
          let bucket = this.cells.get(key);
          if (!bucket) {
            bucket = [];
            this.cells.set(key, bucket);
          }
          bucket.push(i);
        }
      }
    }
  }

  queryPoint(px, pz) {
    const gx = Math.floor(px * this.invCell);
    const gz = Math.floor(pz * this.invCell);
    return this.cells.get(`${gx},${gz}`) || null;
  }

  queryRadius(px, pz, radius) {
    const minX = Math.floor((px - radius) * this.invCell);
    const maxX = Math.floor((px + radius) * this.invCell);
    const minZ = Math.floor((pz - radius) * this.invCell);
    const maxZ = Math.floor((pz + radius) * this.invCell);
    const seen = new Set();
    const out = [];
    for (let gx = minX; gx <= maxX; gx++) {
      for (let gz = minZ; gz <= maxZ; gz++) {
        const bucket = this.cells.get(`${gx},${gz}`);
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const idx = bucket[i];
          if (!seen.has(idx)) {
            seen.add(idx);
            out.push(idx);
          }
        }
      }
    }
    return out;
  }

  isInsideOtherDrivableRoad(px, pz, excludeRoadId, excludeSegIndex, margin = 0.35) {
    const candidates = this.queryRadius(px, pz, 16);
    for (let i = 0; i < candidates.length; i++) {
      const other = this.segments[candidates[i]];
      if (!other.drivable) continue;
      if (other.roadId === excludeRoadId && Math.abs(other.segIndex - excludeSegIndex) <= 1) {
        continue;
      }
      const { distSq } = distToSegmentSq(px, pz, other);
      const limit = other.width * 0.5 + margin;
      if (distSq < limit * limit) return true;
    }
    return false;
  }
}

function isOversizedPolygon(outer, maxSpan = 7500) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < outer.length; i++) {
    const p = outer[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  return maxX - minX > maxSpan || maxZ - minZ > maxSpan;
}

/**
 * Builds all layered ground, landuse, water, road, sidewalk, marking, crosswalk,
 * and boundary meshes for the Hacı Osman Mahallesi 3D map.
 *
 * Spawn heading convention:
 *   heading = Math.atan2(dirX, -dirZ)
 *   forward = (Math.sin(heading), 0, -Math.cos(heading))
 *   (0 = North / -Z, +PI/2 = East / +X, PI = South / +Z, -PI/2 = West / -X)
 */
export function buildMapLayers({ osmData, boundaryRings, textures = {}, terrain = null, pbrSets = null, scene } = {}) {
  const group = new THREE.Group();
  group.name = 'MapLayers';

  const terrainY = terrain?.loaded ? (x, z) => terrain.getTerrainHeight(x, z) : null;
  const tunnelRoadY = terrain?.loaded
    ? (x, z) => terrain.getTerrainHeight(x, z) + terrain.getD100TunnelOffset(x, z)
    : null;

  const pbrGrass = pbrSets?.grass || null;
  const pbrAsphalt = pbrSets?.asphalt || null;
  const pbrSidewalk = pbrSets?.sidewalk || null;
  const pbrConcrete = pbrSets?.concrete || null;

  const texGrass = prepareTexture(pbrGrass?.map || textures.grass || null);
  const texPlaza = prepareTexture(textures.plaza || null);
  const texConcrete = prepareTexture(pbrConcrete?.map || textures.sidewalk || null);
  const texSoil = prepareTexture(textures.soil || null);
  const texAsphalt = prepareTexture(pbrAsphalt?.map || textures.asphalt || null);
  const texSidewalk = prepareTexture(pbrSidewalk?.map || textures.sidewalk || null);
  const texParking = prepareTexture(textures.parking || null);

  const resolveLanduseMap = (texKey) => {
    if (texKey === 'grass') return texGrass;
    if (texKey === 'plaza') return texPlaza;
    if (texKey === 'concrete') return texConcrete;
    if (texKey === 'soil') return texSoil;
    if (texKey === 'asphalt') return texAsphalt;
    if (texKey === 'parking') return texParking || texAsphalt;
    return texConcrete;
  };

  const resolveLanduseNormal = (texKey) => {
    if (texKey === 'grass') return pbrGrass?.normalMap || null;
    if (texKey === 'concrete') return pbrConcrete?.normalMap || null;
    if (texKey === 'plaza') return pbrSidewalk?.normalMap || null;
    if (texKey === 'parking') return pbrAsphalt?.normalMap || null;
    if (texKey === 'soil') return pbrGrass?.normalMap || null;
    return null;
  };

  const resolveLanduseRough = (texKey) => {
    if (texKey === 'grass') return pbrGrass?.roughnessMap || textures.grass?.roughnessMap || null;
    if (texKey === 'concrete') return pbrConcrete?.roughnessMap || null;
    if (texKey === 'plaza') return pbrSidewalk?.roughnessMap || textures.plaza?.roughnessMap || null;
    if (texKey === 'parking') return pbrAsphalt?.roughnessMap || textures.parking?.roughnessMap || null;
    if (texKey === 'soil') return textures.soil?.roughnessMap || null;
    return null;
  };

  // Helper so open D-100 ramp trenches carve cleanly out of GroundPlane & adjacent landuse
  // while keeping covered tunnel roof deck (-74..-2) flush with surface cross streets.
  const d100Cfg = terrain?.meta?.d100Underpass || {
    xStart: -74.0,
    xEnd: -2.0,
    zCenter: 241.5,
    rampLenM: 75.0,
    depthM: 5.4,
    halfWidthM: 16.0,
  };
  const d100CenterZAt = (x) => 241.0 + (x + 38.0) * 0.116;
  const D100_MAINLINE_RE = /(?:841022980|841022982|987679858|987679859|987679861|987679862)/;
  // Exact trench polygon culling footprint (wall-to-wall +-12.95m across -149..+73)
  const isD100GroundTrench = (x, z) => {
    if (x < d100Cfg.xStart - d100Cfg.rampLenM + 2 || x > d100Cfg.xEnd + d100Cfg.rampLenM - 2) return false;
    return Math.abs(z - d100CenterZAt(x)) <= 12.95;
  };
  const isD100GroundCull = (x, z) => {
    if (x < d100Cfg.xStart - d100Cfg.rampLenM - 2 || x > d100Cfg.xEnd + d100Cfg.rampLenM + 2) return false;
    return Math.abs(z - d100CenterZAt(x)) <= 15.2;
  };

  const terrainSurfaceY = terrainY;
  const terrainNormalFn = terrain?.loaded ? (x, z, target) => terrain.getTerrainNormal(x, z, target) : null;

  const areas = osmData?.areas || [];
  const waters = osmData?.waters || [];
  const roads = osmData?.roads || [];
  const rings = boundaryRings || osmData?.boundaryRings || [];

  // ---------------------------------------------------------------------------
  // 1. Subdivided DEM terrain ground mesh (PBR grass + slope rock) + horizon skirt
  // ---------------------------------------------------------------------------
  const groundSegs = terrainY ? 192 : 1;
  const groundGeom = new THREE.PlaneGeometry(5200, 5200, groundSegs, groundSegs);
  groundGeom.rotateX(-Math.PI / 2);
  groundGeom.translate(300, LAYERS.ground, 0);
  {
    const gPos = groundGeom.attributes.position;
    const gUv = groundGeom.attributes.uv;
    const invGroundUv = 1 / 18;
    const tmpN = new THREE.Vector3(0, 1, 0);
    const gNorm = groundGeom.attributes.normal;
    for (let i = 0; i < gPos.count; i++) {
      const vx = gPos.getX(i);
      const vz = gPos.getZ(i);
      if (terrainY) {
        gPos.setY(i, LAYERS.ground + terrainY(vx, vz));
      }
      if (terrainNormalFn && gNorm) {
        terrainNormalFn(vx, vz, tmpN);
        gNorm.setXYZ(i, tmpN.x, tmpN.y, tmpN.z);
      }
      gUv.setXY(i, vx * invGroundUv, -vz * invGroundUv);
    }
    gPos.needsUpdate = true;
    gUv.needsUpdate = true;
    if (gNorm) gNorm.needsUpdate = true;
    if (!terrainNormalFn) groundGeom.computeVertexNormals();

    // Cull GroundPlane triangles overlapping the D-100 trench cutout so zero grass slopes enter tunnel;
    // D100Underpass adds flush outer grass shoulder aprons from wallHalfW out to +-42m.
    if (terrain?.loaded && groundGeom.index) {
      const srcIdx = groundGeom.index.array;
      const keptIdx = [];
      for (let i = 0; i + 2 < srcIdx.length; i += 3) {
        const i0 = srcIdx[i], i1 = srcIdx[i + 1], i2 = srcIdx[i + 2];
        const cx = (gPos.getX(i0) + gPos.getX(i1) + gPos.getX(i2)) / 3;
        const cz = (gPos.getZ(i0) + gPos.getZ(i1) + gPos.getZ(i2)) / 3;
        if (isD100GroundCull(cx, cz)) continue;
        keptIdx.push(i0, i1, i2);
      }
      groundGeom.setIndex(keptIdx);
    }
  }

  const groundMat = applyWorldSurfaceShader(
    new THREE.MeshStandardMaterial({
      color: texGrass ? 0xbec5aa : 0x6f7356,
      map: texGrass || null,
      normalMap: pbrGrass?.normalMap || null,
      normalScale: new THREE.Vector2(0.5, 0.5),
      roughnessMap: pbrGrass?.roughnessMap || null,
      roughness: pbrGrass?.roughnessMap ? 0.98 : 0.96,
      metalness: 0.0,
    }),
    { mode: 'terrain', slopeRockTint: 0x766c5f, drySoilTint: 0x867c5a }
  );
  const groundMesh = new THREE.Mesh(groundGeom, groundMat);
  groundMesh.receiveShadow = true;
  groundMesh.name = 'GroundPlane';
  group.add(groundMesh);

  const horizonGeom = new THREE.RingGeometry(2350, 4900, 64, 2);
  horizonGeom.rotateX(-Math.PI / 2);
  {
    const hPos = horizonGeom.attributes.position;
    const hUv = horizonGeom.attributes.uv;
    for (let i = 0; i < hPos.count; i++) {
      const vx = hPos.getX(i);
      const vz = hPos.getZ(i);
      if (terrainY) hPos.setY(i, terrainY(vx, vz));
      hUv.setXY(i, vx / 42, -vz / 42);
    }
    hPos.needsUpdate = true;
    hUv.needsUpdate = true;
    horizonGeom.computeVertexNormals();
  }
  const horizonMat = applyWorldSurfaceShader(
    new THREE.MeshStandardMaterial({
      color: texGrass ? 0x8f947c : 0x5c5347,
      map: texGrass || null,
      roughness: 0.98,
      metalness: 0.0,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    }),
    { mode: 'terrain', slopeRockTint: 0x6a6157, drySoilTint: 0x766d54 }
  );
  const horizonMesh = new THREE.Mesh(horizonGeom, horizonMat);
  horizonMesh.position.y = LAYERS.ground - 0.15;
  horizonMesh.receiveShadow = true;
  horizonMesh.name = 'HorizonRing';
  group.add(horizonMesh);

  // ---------------------------------------------------------------------------
  // 2. Landuse base & accent polygons (DEM-subdivided + full PBR textures)
  // ---------------------------------------------------------------------------
  const areaPolygons = [];
  const baseBuckets = new Map();
  const accentBuckets = new Map();

  for (let i = 0; i < areas.length; i++) {
    const area = areas[i];
    if (!area.outer || area.outer.length < 3) continue;
    if (isOversizedPolygon(area.outer)) continue;

    areaPolygons.push({
      id: area.id,
      outer: area.outer,
      holes: area.holes || [],
      kind: area.kind,
      name: area.name || '',
    });

    const polyArea = polygonArea2D(area.outer);
    if (Object.prototype.hasOwnProperty.call(LANDUSE_ACCENT_STYLES, area.kind)) {
      let list = accentBuckets.get(area.kind);
      if (!list) {
        list = [];
        accentBuckets.set(area.kind, list);
      }
      list.push({ area, polyArea });
    } else {
      const key = Object.prototype.hasOwnProperty.call(LANDUSE_BASE_STYLES, area.kind)
        ? area.kind
        : 'residential';
      let list = baseBuckets.get(key);
      if (!list) {
        list = [];
        baseBuckets.set(key, list);
      }
      list.push({ area, polyArea });
    }
  }

  // Emit landuseBase merged meshes (all categories PBR-textured + subdivided to DEM)
  for (const [kind, items] of baseBuckets.entries()) {
    const style = LANDUSE_BASE_STYLES[kind];
    items.sort((a, b) => b.polyArea - a.polyArea);
    const geoms = [];
    for (let i = 0; i < items.length; i++) {
      const rankBias = Math.min(0.002, (i / Math.max(1, items.length)) * 0.002);
      const g = buildPolygonGeometry(
        items[i].area.outer,
        items[i].area.holes,
        LAYERS.landuseBase + style.yOffset + rankBias,
        style.uvScale || 14,
        terrainSurfaceY,
        terrainNormalFn,
        24,
        terrain?.loaded ? isD100GroundTrench : null
      );
      if (g) geoms.push(g);
    }
    const merged = mergeNormalized(geoms);
    if (!merged) continue;
    const mapTex = resolveLanduseMap(style.tex);
    const normalTex = resolveLanduseNormal(style.tex);
    const roughTex = resolveLanduseRough(style.tex);
    const mat = applyWorldSurfaceShader(
      new THREE.MeshStandardMaterial({
        color: style.color,
        map: mapTex || null,
        normalMap: normalTex || null,
        normalScale: new THREE.Vector2(0.4, 0.4),
        roughnessMap: roughTex || null,
        roughness: roughTex ? 0.98 : style.roughness,
        metalness: 0.0,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
      { mode: style.shaderMode || 'landuse' }
    );
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    mesh.name = `LanduseBase_${kind}`;
    group.add(mesh);
  }

  // Emit landuseAccent merged meshes
  for (const [kind, items] of accentBuckets.entries()) {
    const style = LANDUSE_ACCENT_STYLES[kind];
    items.sort((a, b) => b.polyArea - a.polyArea);
    const geoms = [];
    for (let i = 0; i < items.length; i++) {
      const rankBias = Math.min(0.0018, (i / Math.max(1, items.length)) * 0.0018);
      const g = buildPolygonGeometry(
        items[i].area.outer,
        items[i].area.holes,
        style.y + rankBias,
        style.uvScale,
        terrainSurfaceY,
        terrainNormalFn,
        22,
        terrain?.loaded ? isD100GroundTrench : null
      );
      if (g) geoms.push(g);
    }
    const merged = mergeNormalized(geoms);
    if (!merged) continue;

    const mapTex = resolveLanduseMap(style.tex);
    const normalTex = resolveLanduseNormal(style.tex);
    const roughTex = resolveLanduseRough(style.tex);

    const mat = applyWorldSurfaceShader(
      new THREE.MeshStandardMaterial({
        color: style.color,
        map: mapTex || null,
        normalMap: normalTex || null,
        normalScale: new THREE.Vector2(0.45, 0.45),
        roughnessMap: roughTex || null,
        roughness: roughTex ? 0.98 : style.roughness,
        metalness: 0.0,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
      { mode: style.shaderMode || 'landuse' }
    );
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    mesh.name = `LanduseAccent_${kind}`;
    group.add(mesh);
  }

  // ---------------------------------------------------------------------------
  // 3. Water surfaces (natural polygons, outdoor swimming pools, linear streams)
  // ---------------------------------------------------------------------------
  const waterGeoms = [];
  const poolGeoms = [];
  const streamAcc = new GeometryAccumulator(terrainY);

  for (let i = 0; i < waters.length; i++) {
    const w = waters[i];
    if (w.isLine) {
      const pts = w.points;
      if (!pts || pts.length < 2) continue;
      const hw = (w.width || 3.0) * 0.5;
      const y = LAYERS.water + 0.001;
      for (let j = 0; j < pts.length - 1; j++) {
        const a = pts[j];
        const b = pts[j + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.hypot(dx, dz);
        if (len < 0.05) continue;
        const dirX = dx / len;
        const dirZ = dz / len;
        const rx = -dirZ * hw;
        const rz = dirX * hw;
        streamAcc.addQuadUpWorldUV(
          a.x - rx, a.z - rz,
          a.x + rx, a.z + rz,
          b.x + rx, b.z + rz,
          b.x - rx, b.z - rz,
          y,
          8
        );
        streamAcc.addDiscUp(a.x, a.z, hw, y, 8, 8);
      }
      const last = pts[pts.length - 1];
      streamAcc.addDiscUp(last.x, last.z, hw, y, 8, 8);
    } else if (w.outer && w.outer.length >= 3 && !isOversizedPolygon(w.outer)) {
      const y = w.isPool ? LAYERS.water + 0.008 : LAYERS.water;
      const g = buildPolygonGeometry(w.outer, w.holes || [], y, 10, terrainY);
      if (g) {
        if (w.isPool) poolGeoms.push(g);
        else waterGeoms.push(g);
      }
    }
  }

  if (streamAcc.hasData) {
    waterGeoms.push(streamAcc.toBufferGeometry());
  }

  const waterMeshes = [];
  const mergedWater = mergeNormalized(waterGeoms);
  if (mergedWater) {
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x2f4d66,
      roughness: 0.14,
      metalness: 0.38,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const mesh = new THREE.Mesh(mergedWater, waterMat);
    mesh.receiveShadow = true;
    mesh.name = 'WaterSurfaces';
    group.add(mesh);
    waterMeshes.push(mesh);
  }

  const mergedPools = mergeNormalized(poolGeoms);
  if (mergedPools) {
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x2a88a8,
      roughness: 0.1,
      metalness: 0.25,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const mesh = new THREE.Mesh(mergedPools, poolMat);
    mesh.receiveShadow = true;
    mesh.name = 'SwimmingPools';
    group.add(mesh);
    waterMeshes.push(mesh);
  }

  // ---------------------------------------------------------------------------
  // 4. Roads: collect segments, build smooth ribbons + rounded vertex caps
  // ---------------------------------------------------------------------------
  const roadSegments = [];
  const drivableSegments = [];
  const drivableRoads = [];
  const roadAccumulators = new Map();

  // Sort ascending by priority so lower-priority roads emit first (visual ordering helper).
  const sortedRoads = roads.slice().sort((a, b) => a.priority - b.priority);

  const getRoadAcc = (road, isTunnel = false) => {
    const isAsphalt = ASPHALT_ROAD_TYPES.has(road.type);
    const isStone = road.type === 'pedestrian' || road.type === 'footway' || road.type === 'steps';
    const matKind = isAsphalt ? 'asphalt' : isStone ? 'stone' : 'plain';
    const key = `${matKind}:${road.color}${isTunnel ? ':tunnel' : ''}`;
    let entry = roadAccumulators.get(key);
    if (!entry) {
      entry = { matKind, color: road.color, acc: new GeometryAccumulator(isTunnel ? tunnelRoadY : terrainY) };
      roadAccumulators.set(key, entry);
    }
    return entry.acc;
  };

  // Track road node info for crosswalk junction detection.
  const junctionBuckets = new Map();
  const addJunctionNode = (x, z, seg, isStart) => {
    if (!CROSSWALK_ELIGIBLE_TYPES.has(seg.type)) return;
    const bx = Math.round(x / 3.0);
    const bz = Math.round(z / 3.0);
    const key = `${bx},${bz}`;
    let entry = junctionBuckets.get(key);
    if (!entry) {
      entry = { x: 0, z: 0, count: 0, legs: [], roadIds: new Set() };
      junctionBuckets.set(key, entry);
    }
    entry.x += x;
    entry.z += z;
    entry.count++;
    entry.roadIds.add(seg.roadId);
    entry.legs.push({
      dirX: isStart ? seg.dirX : -seg.dirX,
      dirZ: isStart ? seg.dirZ : -seg.dirZ,
      seg,
    });
  };

  for (let r = 0; r < sortedRoads.length; r++) {
    const road = sortedRoads[r];
    const pts = road.points;
    if (!pts || pts.length < 2) continue;

    // Slight priority + deterministic hash micro-offset to eliminate z-fighting at crossings.
    // Max roadY: 0.17 + 10*0.001 + 0.0076 = 0.1876 (well below sidewalk 0.28).
    const idTie = (hashString(road.id) % 64) * 0.00012;
    const roadY = road.layer + road.priority * 0.001 + idTie;
    const hw = road.width * 0.5;
    const capSegs = road.width >= 6.5 ? 12 : road.width >= 4.0 ? 10 : 8;
    const uvScale = ASPHALT_ROAD_TYPES.has(road.type) ? 4.5 : 3.5;

    const isD100Tunnel = D100_MAINLINE_RE.test(String(road.id || ''));
    const acc = getRoadAcc(road, isD100Tunnel);
    if (road.drivable) {
      drivableRoads.push({
        id: road.id,
        name: road.name,
        type: road.type,
        width: road.width,
        lanes: road.lanes,
        oneway: road.oneway,
        layer: roadY,
        isD100Tunnel,
        points: pts,
      });
    }

    let runningDist = 0;
    let segIndex = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.05) continue;

      const dirX = dx / len;
      const dirZ = dz / len;
      const rx = -dirZ * hw;
      const rz = dirX * hw;

      // Subdivide long road segments so quads smoothly follow curved DEM terrain slopes
      const subSteps = terrainY && len > 16 ? Math.ceil(len / 14) : 1;
      for (let s = 0; s < subSteps; s++) {
        const t0 = s / subSteps;
        const t1 = (s + 1) / subSteps;
        const ax = a.x + dx * t0;
        const az = a.z + dz * t0;
        const bx = a.x + dx * t1;
        const bz = a.z + dz * t1;
        const u0 = -hw / uvScale;
        const u1 = hw / uvScale;
        const v0 = (runningDist + len * t0) / uvScale;
        const v1 = (runningDist + len * t1) / uvScale;
        acc.addQuadUp(
          ax - rx, az - rz,
          ax + rx, az + rz,
          bx + rx, bz + rz,
          bx - rx, bz - rz,
          roadY,
          u0, v0, u1, v1
        );
      }
      acc.addDiscUp(a.x, a.z, hw, roadY, capSegs, uvScale);

      const segRecord = {
        a: { x: a.x, z: a.z },
        b: { x: b.x, z: b.z },
        dirX,
        dirZ,
        len,
        width: road.width,
        layer: roadY,
        name: road.name,
        type: road.type,
        drivable: road.drivable,
        curb: road.curb,
        sidewalk: road.sidewalk,
        priority: road.priority,
        lanes: road.lanes,
        oneway: road.oneway,
        roadId: road.id,
        segIndex,
        isD100Tunnel,
      };
      roadSegments.push(segRecord);
      if (road.drivable) {
        drivableSegments.push(segRecord);
        addJunctionNode(a.x, a.z, segRecord, true);
        addJunctionNode(b.x, b.z, segRecord, false);
      }

      runningDist += len;
      segIndex++;
    }

    // End cap
    if (segIndex > 0) {
      const last = pts[pts.length - 1];
      acc.addDiscUp(last.x, last.z, hw, roadY, capSegs, uvScale);
    }
  }

  for (const [key, entry] of roadAccumulators.entries()) {
    if (!entry.acc.hasData) continue;
    const geom = entry.acc.toBufferGeometry();
    let mapTex = null;
    let roughness = 0.9;
    if (entry.matKind === 'asphalt') {
      mapTex = texAsphalt;
      roughness = 0.90;
    } else if (entry.matKind === 'stone') {
      mapTex = texPlaza;
      roughness = 0.90;
    }
    // Avoid multiplying dark asphalt texture by dark ROAD_STYLES hex color (previously caused near-black roads)
    const roadColor = mapTex ? new THREE.Color(entry.matKind === 'asphalt' ? 0xdcd8d2 : 0xeae4da) : new THREE.Color(entry.color);
    const useAsphaltPbr = entry.matKind === 'asphalt' && pbrAsphalt;
    const mat = new THREE.MeshStandardMaterial({
      color: roadColor,
      map: mapTex || null,
      normalMap: useAsphaltPbr ? pbrAsphalt.normalMap || null : null,
      normalScale: new THREE.Vector2(0.42, 0.42),
      roughnessMap: useAsphaltPbr ? pbrAsphalt.roughnessMap || null : null,
      roughness: useAsphaltPbr && pbrAsphalt.roughnessMap ? 0.96 : roughness,
      metalness: entry.matKind === 'asphalt' ? 0.02 : 0.01,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    if (entry.matKind === 'asphalt') {
      applyWorldSurfaceShader(mat, { mode: 'asphalt' });
    }
    const mesh = new THREE.Mesh(geom, mat);
    mesh.receiveShadow = true;
    mesh.name = `Roads_${key}`;
    group.add(mesh);
  }

  // Build spatial grids for fast clipping & queries
  const drivableGrid = new SpatialSegmentGrid(drivableSegments, GRID_CELL_SIZE);
  const allRoadsGrid = new SpatialSegmentGrid(roadSegments, GRID_CELL_SIZE);

  // ---------------------------------------------------------------------------
  // 5. Raised sidewalks & curbs (subdivided & clipped at intersecting roads)
  // ---------------------------------------------------------------------------
  const sidewalkTopAcc = new GeometryAccumulator(terrainY);
  const curbFaceAcc = new GeometryAccumulator(terrainY);
  const curbEdges = [];
  const sidewalkY = LAYERS.sidewalk;
  const curbBottomY = LAYERS.curbBottom;
  const curbHeight = sidewalkY - curbBottomY;

  for (let i = 0; i < drivableSegments.length; i++) {
    const seg = drivableSegments[i];
    if (!seg.sidewalk) continue;
    if (seg.isD100Tunnel) {
      const segMinX = Math.min(seg.a.x, seg.b.x);
      const segMaxX = Math.max(seg.a.x, seg.b.x);
      if (segMaxX >= d100Cfg.xStart - d100Cfg.rampLenM - 4 && segMinX <= d100Cfg.xEnd + d100Cfg.rampLenM + 4) {
        continue;
      }
    }
    const swWidth = SIDEWALK_WIDTHS[seg.type] || 1.6;
    const hw = seg.width * 0.5;
    const rx = -seg.dirZ;
    const rz = seg.dirX;

    const numChunks = Math.max(1, Math.ceil(seg.len / SIDEWALK_CHUNK_LEN));
    const chunkLen = seg.len / numChunks;

    for (let side = -1; side <= 1; side += 2) {
      const innerOff = hw * side;
      const outerOff = (hw + swWidth) * side;
      // Normal pointing from sidewalk toward road centerline
      const curbNx = -rx * side;
      const curbNz = -rz * side;
      // Normal pointing away from road
      const backNx = rx * side;
      const backNz = rz * side;

      for (let c = 0; c < numChunks; c++) {
        const d0 = c * chunkLen;
        const d1 = (c + 1) * chunkLen;
        const dm = (d0 + d1) * 0.5;

        // Check multiple probes along the chunk so sidewalks never block intersections.
        const probeTs = [d0 + chunkLen * 0.15, dm, d1 - chunkLen * 0.15];
        let blocked = false;
        for (let p = 0; p < probeTs.length; p++) {
          const pd = probeTs[p];
          const pxBase = seg.a.x + seg.dirX * pd;
          const pzBase = seg.a.z + seg.dirZ * pd;

          const innerX = pxBase + rx * (innerOff + 0.15 * side);
          const innerZ = pzBase + rz * (innerOff + 0.15 * side);
          if (drivableGrid.isInsideOtherDrivableRoad(innerX, innerZ, seg.roadId, seg.segIndex, 0.35)) {
            blocked = true;
            break;
          }

          const midX = pxBase + rx * ((hw + swWidth * 0.55) * side);
          const midZ = pzBase + rz * ((hw + swWidth * 0.55) * side);
          if (drivableGrid.isInsideOtherDrivableRoad(midX, midZ, seg.roadId, seg.segIndex, 0.3)) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        const aInX = seg.a.x + seg.dirX * d0 + rx * innerOff;
        const aInZ = seg.a.z + seg.dirZ * d0 + rz * innerOff;
        const bInX = seg.a.x + seg.dirX * d1 + rx * innerOff;
        const bInZ = seg.a.z + seg.dirZ * d1 + rz * innerOff;

        const aOutX = seg.a.x + seg.dirX * d0 + rx * outerOff;
        const aOutZ = seg.a.z + seg.dirZ * d0 + rz * outerOff;
        const bOutX = seg.a.x + seg.dirX * d1 + rx * outerOff;
        const bOutZ = seg.a.z + seg.dirZ * d1 + rz * outerOff;

        if (side > 0) {
          sidewalkTopAcc.addQuadUpWorldUV(
            aInX, aInZ,
            aOutX, aOutZ,
            bOutX, bOutZ,
            bInX, bInZ,
            sidewalkY,
            3.0
          );
        } else {
          sidewalkTopAcc.addQuadUpWorldUV(
            aOutX, aOutZ,
            aInX, aInZ,
            bInX, bInZ,
            bOutX, bOutZ,
            sidewalkY,
            3.0
          );
        }

        curbFaceAcc.addVerticalQuad(aInX, aInZ, bInX, bInZ, curbBottomY, sidewalkY, curbNx, curbNz, 2.0);
        curbFaceAcc.addVerticalQuad(aOutX, aOutZ, bOutX, bOutZ, curbBottomY, sidewalkY, backNx, backNz, 2.0);

        curbEdges.push({
          a: { x: aInX, z: aInZ },
          b: { x: bInX, z: bInZ },
          nx: curbNx,
          nz: curbNz,
          y: sidewalkY,
          height: curbHeight,
          roadType: seg.type,
        });
      }
    }
  }

  if (sidewalkTopAcc.hasData) {
    const swMat = new THREE.MeshStandardMaterial({
      color: texSidewalk || texPlaza ? 0xebe6de : 0xb5aba0,
      map: texSidewalk || texPlaza || null,
      normalMap: pbrSidewalk?.normalMap || null,
      normalScale: new THREE.Vector2(0.38, 0.38),
      roughnessMap: pbrSidewalk?.roughnessMap || null,
      roughness: pbrSidewalk?.roughnessMap ? 0.95 : 0.84,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const swMesh = new THREE.Mesh(sidewalkTopAcc.toBufferGeometry(), swMat);
    swMesh.receiveShadow = true;
    swMesh.name = 'Sidewalks';
    group.add(swMesh);
  }

  if (curbFaceAcc.hasData) {
    const curbMat = new THREE.MeshStandardMaterial({
      color: texConcrete || texSidewalk ? 0xcac3b8 : 0x857c71,
      map: texConcrete || texSidewalk || null,
      normalMap: pbrConcrete?.normalMap || pbrSidewalk?.normalMap || null,
      normalScale: new THREE.Vector2(0.4, 0.4),
      roughnessMap: pbrConcrete?.roughnessMap || pbrSidewalk?.roughnessMap || null,
      roughness: pbrConcrete?.roughnessMap ? 0.95 : 0.9,
      metalness: 0.02,
    });
    const curbMesh = new THREE.Mesh(curbFaceAcc.toBufferGeometry(), curbMat);
    curbMesh.receiveShadow = true;
    curbMesh.name = 'Curbs';
    group.add(curbMesh);
  }

  // ---------------------------------------------------------------------------
  // 5b. D-100 Underpass retaining walls, portal lintels, overpass deck & lighting
  // ---------------------------------------------------------------------------
  if (terrain?.loaded) {
    const underpassGroup = new THREE.Group();
    underpassGroup.name = 'D100Underpass';
    const xWestRamp = d100Cfg.xStart - d100Cfg.rampLenM;
    const xPortalW = d100Cfg.xStart;
    const xPortalE = d100Cfg.xEnd;
    const xEastRamp = d100Cfg.xEnd + d100Cfg.rampLenM;
    const wallHalfW = 13.0;

    const retWallAcc = new GeometryAccumulator(null);
    const copingAcc = new GeometryAccumulator(null);
    const floorAcc = new GeometryAccumulator(null);
    const outerApronAcc = new GeometryAccumulator(null);
    const soffitAcc = new GeometryAccumulator(null);
    const deckTopAcc = new GeometryAccumulator(null);
    const stripeAcc = new GeometryAccumulator(null);
    const lightAcc = new GeometryAccumulator(null);

    const pushSlopedUpQuad = (acc, ax, ay, az0, az1, bx, by, bz0, bz1, uvScale = 8.0, swapOrder = false) => {
      const inv = 1 / uvScale;
      if (!swapOrder) {
        acc.pushVertex(ax, ay, az0, 0, 1, 0, ax * inv, -az0 * inv);
        acc.pushVertex(ax, ay, az1, 0, 1, 0, ax * inv, -az1 * inv);
        acc.pushVertex(bx, by, bz1, 0, 1, 0, bx * inv, -bz1 * inv);
        acc.pushVertex(ax, ay, az0, 0, 1, 0, ax * inv, -az0 * inv);
        acc.pushVertex(bx, by, bz1, 0, 1, 0, bx * inv, -bz1 * inv);
        acc.pushVertex(bx, by, bz0, 0, 1, 0, bx * inv, -bz0 * inv);
      } else {
        acc.pushVertex(ax, ay, az1, 0, 1, 0, ax * inv, -az1 * inv);
        acc.pushVertex(ax, ay, az0, 0, 1, 0, ax * inv, -az0 * inv);
        acc.pushVertex(bx, by, bz0, 0, 1, 0, bx * inv, -bz0 * inv);
        acc.pushVertex(ax, ay, az1, 0, 1, 0, ax * inv, -az1 * inv);
        acc.pushVertex(bx, by, bz0, 0, 1, 0, bx * inv, -bz0 * inv);
        acc.pushVertex(bx, by, bz1, 0, 1, 0, bx * inv, -bz1 * inv);
      }
    };

    const emitRetainingRun = (x0, x1, stepM = 6) => {
      const steps = Math.max(1, Math.ceil((x1 - x0) / stepM));
      for (let s = 0; s < steps; s++) {
        const ax = x0 + ((x1 - x0) * s) / steps;
        const bx = x0 + ((x1 - x0) * (s + 1)) / steps;
        const isPortalZone = ax >= xPortalW - 0.5 && bx <= xPortalE + 0.5;
        const zcA = d100CenterZAt(ax);
        const zcB = d100CenterZAt(bx);
        const floorOffA = terrain.getD100TunnelOffset(ax, zcA);
        const floorOffB = terrain.getD100TunnelOffset(bx, zcB);

        // Smoothly sloped concrete/sub-base roadbed floor wall-to-wall under carriageways
        const bedYA = terrainY(ax, zcA) + floorOffA + LAYERS.roadMajor - 0.10;
        const bedYB = terrainY(bx, zcB) + floorOffB + LAYERS.roadMajor - 0.10;
        pushSlopedUpQuad(floorAcc, ax, bedYA, zcA - wallHalfW, zcA + wallHalfW, bx, bedYB, zcB - wallHalfW, zcB + wallHalfW, 8.0);

        for (const side of [-1, 1]) {
          const az = zcA + side * wallHalfW;
          const bz = zcB + side * wallHalfW;
          const yBotA = terrainY(ax, az) + floorOffA - 1.4;
          const yBotB = terrainY(bx, bz) + floorOffB - 1.4;
          const yTopA = terrainY(ax, az) + (isPortalZone ? 0.35 : 0.72);
          const yTopB = terrainY(bx, bz) + (isPortalZone ? 0.35 : 0.72);
          if (Math.max(yTopA - yBotA, yTopB - yBotB) >= 0.7) {
            const segLen = Math.hypot(bx - ax, bz - az) || 1;
            const uLen = segLen / 4.0;
            const vAvg = ((yTopA - yBotA) + (yTopB - yBotB)) * 0.5 / 4.0;
            const nx = 0;
            const nz = -side;

            if (side > 0) {
              retWallAcc.pushVertex(ax, yBotA, az, nx, 0, nz, 0, 0);
              retWallAcc.pushVertex(ax, yTopA, az, nx, 0, nz, 0, vAvg);
              retWallAcc.pushVertex(bx, yTopB, bz, nx, 0, nz, uLen, vAvg);
              retWallAcc.pushVertex(ax, yBotA, az, nx, 0, nz, 0, 0);
              retWallAcc.pushVertex(bx, yTopB, bz, nx, 0, nz, uLen, vAvg);
              retWallAcc.pushVertex(bx, yBotB, bz, nx, 0, nz, uLen, 0);
            } else {
              retWallAcc.pushVertex(ax, yBotA, az, nx, 0, nz, 0, 0);
              retWallAcc.pushVertex(bx, yTopB, bz, nx, 0, nz, uLen, vAvg);
              retWallAcc.pushVertex(ax, yTopA, az, nx, 0, nz, 0, vAvg);
              retWallAcc.pushVertex(ax, yBotA, az, nx, 0, nz, 0, 0);
              retWallAcc.pushVertex(bx, yBotB, bz, nx, 0, nz, uLen, 0);
              retWallAcc.pushVertex(bx, yTopB, bz, nx, 0, nz, uLen, vAvg);
            }

            const cw = isPortalZone ? 0.65 : 2.2;
            const outZ0 = az + side * cw;
            const outZ1 = bz + side * cw;
            pushSlopedUpQuad(copingAcc, ax, yTopA, az, outZ0, bx, yTopB, bz, outZ1, 4.0, side < 0);
          }

          // Watertight exterior grass apron from retaining wall outward with per-vertex DEM elevation
          const apInZ0 = zcA + side * wallHalfW;
          const apInZ1 = zcB + side * wallHalfW;
          const apOutZ0 = zcA + side * 22.0;
          const apOutZ1 = zcB + side * 22.0;
          const yInA = terrainY(ax, apInZ0) + LAYERS.ground;
          const yInB = terrainY(bx, apInZ1) + LAYERS.ground;
          const yOutA = terrainY(ax, apOutZ0) + LAYERS.ground;
          const yOutB = terrainY(bx, apOutZ1) + LAYERS.ground;
          const apInv = 1 / 18.0;
          if (side > 0) {
            outerApronAcc.pushVertex(ax, yInA, apInZ0, 0, 1, 0, ax * apInv, -apInZ0 * apInv);
            outerApronAcc.pushVertex(ax, yOutA, apOutZ0, 0, 1, 0, ax * apInv, -apOutZ0 * apInv);
            outerApronAcc.pushVertex(bx, yOutB, apOutZ1, 0, 1, 0, bx * apInv, -apOutZ1 * apInv);
            outerApronAcc.pushVertex(ax, yInA, apInZ0, 0, 1, 0, ax * apInv, -apInZ0 * apInv);
            outerApronAcc.pushVertex(bx, yOutB, apOutZ1, 0, 1, 0, bx * apInv, -apOutZ1 * apInv);
            outerApronAcc.pushVertex(bx, yInB, apInZ1, 0, 1, 0, bx * apInv, -apInZ1 * apInv);
          } else {
            outerApronAcc.pushVertex(ax, yOutA, apOutZ0, 0, 1, 0, ax * apInv, -apOutZ0 * apInv);
            outerApronAcc.pushVertex(ax, yInA, apInZ0, 0, 1, 0, ax * apInv, -apInZ0 * apInv);
            outerApronAcc.pushVertex(bx, yInB, apInZ1, 0, 1, 0, bx * apInv, -apInZ1 * apInv);
            outerApronAcc.pushVertex(ax, yOutA, apOutZ0, 0, 1, 0, ax * apInv, -apOutZ0 * apInv);
            outerApronAcc.pushVertex(bx, yInB, apInZ1, 0, 1, 0, bx * apInv, -apInZ1 * apInv);
            outerApronAcc.pushVertex(bx, yOutB, apOutZ1, 0, 1, 0, bx * apInv, -apOutZ1 * apInv);
          }
        }

        // Low concrete New Jersey center divider median down D-100 center (smoothly sloped, outward winding both sides)
        if (floorOffA < -0.5 || floorOffB < -0.5) {
          const medHalfW = 0.72;
          const mBotA = terrainY(ax, zcA) + floorOffA - 0.35;
          const mBotB = terrainY(bx, zcB) + floorOffB - 0.35;
          const mTopA = terrainY(ax, zcA) + floorOffA + 0.85;
          const mTopB = terrainY(bx, zcB) + floorOffB + 0.85;
          const segLen = Math.hypot(bx - ax, zcB - zcA) || 1;
          const uLen = segLen / 3.0;
          for (const ms of [-1, 1]) {
            const mzA = zcA + ms * medHalfW;
            const mzB = zcB + ms * medHalfW;
            if (ms > 0) {
              retWallAcc.pushVertex(ax, mBotA, mzA, 0, 0, 1, 0, 0);
              retWallAcc.pushVertex(bx, mTopB, mzB, 0, 0, 1, uLen, 0.35);
              retWallAcc.pushVertex(ax, mTopA, mzA, 0, 0, 1, 0, 0.35);
              retWallAcc.pushVertex(ax, mBotA, mzA, 0, 0, 1, 0, 0);
              retWallAcc.pushVertex(bx, mBotB, mzB, 0, 0, 1, uLen, 0);
              retWallAcc.pushVertex(bx, mTopB, mzB, 0, 0, 1, uLen, 0.35);
            } else {
              retWallAcc.pushVertex(ax, mBotA, mzA, 0, 0, -1, 0, 0);
              retWallAcc.pushVertex(ax, mTopA, mzA, 0, 0, -1, 0, 0.35);
              retWallAcc.pushVertex(bx, mTopB, mzB, 0, 0, -1, uLen, 0.35);
              retWallAcc.pushVertex(ax, mBotA, mzA, 0, 0, -1, 0, 0);
              retWallAcc.pushVertex(bx, mTopB, mzB, 0, 0, -1, uLen, 0.35);
              retWallAcc.pushVertex(bx, mBotB, mzB, 0, 0, -1, uLen, 0);
            }
          }
          pushSlopedUpQuad(copingAcc, ax, mTopA, zcA - medHalfW, zcA + medHalfW, bx, mTopB, zcB - medHalfW, zcB + medHalfW, 3.0);
        }
      }
    };

    emitRetainingRun(xWestRamp - 8, xEastRamp + 8, 6);

    if (floorAcc.hasData) {
      const fMat = applyWorldSurfaceShader(
        new THREE.MeshStandardMaterial({
          color: 0xc2beb8,
          map: texAsphalt || texConcrete || null,
          normalMap: pbrAsphalt?.normalMap || null,
          normalScale: new THREE.Vector2(0.38, 0.38),
          roughnessMap: pbrAsphalt?.roughnessMap || null,
          roughness: 0.95,
          metalness: 0.02,
        }),
        { mode: 'asphalt' }
      );
      const m = new THREE.Mesh(floorAcc.toBufferGeometry(), fMat);
      m.receiveShadow = true;
      m.name = 'D100TunnelFloor';
      underpassGroup.add(m);
    }
    if (outerApronAcc.hasData) {
      const aMesh = new THREE.Mesh(outerApronAcc.toBufferGeometry(), groundMat);
      aMesh.receiveShadow = true;
      aMesh.name = 'D100OuterGroundApron';
      underpassGroup.add(aMesh);
    }

    // Enclosed D-100 tunnel soffit underside + top overpass deck slab (terrainY - 0.02m)
    const tunSteps = 12;
    for (let s = 0; s < tunSteps; s++) {
      const ax = xPortalW + ((xPortalE - xPortalW) * s) / tunSteps;
      const bx = xPortalW + ((xPortalE - xPortalW) * (s + 1)) / tunSteps;
      const zcA = d100CenterZAt(ax);
      const zcB = d100CenterZAt(bx);
      const ceilYA = terrainY(ax, zcA) - 1.12;
      const ceilYB = terrainY(bx, zcB) - 1.12;
      const topYA = terrainY(ax, zcA) - 0.02;
      const topYB = terrainY(bx, zcB) - 0.02;
      const u0 = (ax - xPortalW) / 6.0;
      const u1 = (bx - xPortalW) / 6.0;
      const deckHalfW = 14.5;

      // Top overpass surface bridging seamlessly between GroundPlane edges under surface roads
      pushSlopedUpQuad(deckTopAcc, ax, topYA, zcA - deckHalfW, zcA + deckHalfW, bx, topYB, zcB - deckHalfW, zcB + deckHalfW, 8.0);

      // Downward-facing ceiling soffit (-Y normal)
      soffitAcc.pushVertex(ax, ceilYA, zcA - wallHalfW, 0, -1, 0, u0, 0);
      soffitAcc.pushVertex(ax, ceilYA, zcA + wallHalfW, 0, -1, 0, u0, wallHalfW * 0.35);
      soffitAcc.pushVertex(bx, ceilYB, zcB + wallHalfW, 0, -1, 0, u1, wallHalfW * 0.35);
      soffitAcc.pushVertex(ax, ceilYA, zcA - wallHalfW, 0, -1, 0, u0, 0);
      soffitAcc.pushVertex(bx, ceilYB, zcB + wallHalfW, 0, -1, 0, u1, wallHalfW * 0.35);
      soffitAcc.pushVertex(bx, ceilYB, zcB - wallHalfW, 0, -1, 0, u1, 0);

      // Warm ceiling light strip along tunnel lanes
      if (s % 2 === 0) {
        for (const laneZ of [-5.5, 5.5]) {
          const lzA = zcA + laneZ;
          const lzB = zcB + laneZ;
          lightAcc.pushVertex(ax + 0.5, ceilYA - 0.04, lzA - 0.32, 0, -1, 0, 0, 0);
          lightAcc.pushVertex(ax + 0.5, ceilYA - 0.04, lzA + 0.32, 0, -1, 0, 0, 1);
          lightAcc.pushVertex(bx - 0.5, ceilYB - 0.04, lzB + 0.32, 0, -1, 0, 1, 1);
          lightAcc.pushVertex(ax + 0.5, ceilYA - 0.04, lzA - 0.32, 0, -1, 0, 0, 0);
          lightAcc.pushVertex(bx - 0.5, ceilYB - 0.04, lzB + 0.32, 0, -1, 0, 1, 1);
          lightAcc.pushVertex(bx - 0.5, ceilYB - 0.04, lzB - 0.32, 0, -1, 0, 1, 0);
        }
      }
    }

    // West & East concrete portal headwalls
    for (const [px, nxSign] of [[xPortalW, -1], [xPortalE, 1]]) {
      const zc = d100CenterZAt(px);
      const yBottom = terrainY(px, zc) - 1.12;
      const yTop = terrainY(px, zc) + 0.45;
      retWallAcc.addVerticalQuad(
        px, zc - wallHalfW - 0.5,
        px, zc + wallHalfW + 0.5,
        yBottom, yTop,
        nxSign, 0, 4.0
      );
      stripeAcc.addVerticalQuad(
        px + nxSign * 0.05, zc - wallHalfW,
        px + nxSign * 0.05, zc + wallHalfW,
        yBottom, yBottom + 0.28,
        nxSign, 0, 3.0
      );
    }

    if (retWallAcc.hasData) {
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0xd0cbc2,
        map: textures.concreteWall?.map || texConcrete || null,
        normalMap: pbrConcrete?.normalMap || null,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughnessMap: textures.concreteWall?.roughnessMap || pbrConcrete?.roughnessMap || null,
        roughness: 0.94,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(retWallAcc.toBufferGeometry(), wallMat);
      m.receiveShadow = true;
      m.castShadow = true;
      m.name = 'D100RetainingWalls';
      underpassGroup.add(m);
    }
    if (copingAcc.hasData) {
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xb7b2aa,
        map: texConcrete || null,
        roughness: 0.88,
        metalness: 0.04,
      });
      const m = new THREE.Mesh(copingAcc.toBufferGeometry(), capMat);
      m.receiveShadow = true;
      m.name = 'D100ParapetCoping';
      underpassGroup.add(m);
    }
    if (deckTopAcc.hasData) {
      const deckMat = new THREE.MeshStandardMaterial({
        color: 0xbcb5a8,
        map: texConcrete || texPlaza || null,
        normalMap: pbrConcrete?.normalMap || null,
        roughnessMap: pbrConcrete?.roughnessMap || null,
        roughness: 0.94,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      const m = new THREE.Mesh(deckTopAcc.toBufferGeometry(), deckMat);
      m.receiveShadow = true;
      m.name = 'D100OverpassDeck';
      underpassGroup.add(m);
    }
    if (soffitAcc.hasData) {
      const sofMat = new THREE.MeshStandardMaterial({
        color: 0xa4a19b,
        map: textures.tunnelSoffit?.map || texConcrete || null,
        normalMap: pbrConcrete?.normalMap || null,
        roughnessMap: textures.tunnelSoffit?.roughnessMap || pbrConcrete?.roughnessMap || null,
        roughness: 0.92,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(soffitAcc.toBufferGeometry(), sofMat);
      m.receiveShadow = true;
      m.name = 'D100TunnelSoffit';
      underpassGroup.add(m);
    }
    if (stripeAcc.hasData) {
      const stMat = new THREE.MeshStandardMaterial({
        color: 0xe6b53a,
        roughness: 0.55,
        metalness: 0.15,
      });
      const m = new THREE.Mesh(stripeAcc.toBufferGeometry(), stMat);
      m.name = 'D100PortalClearanceBand';
      underpassGroup.add(m);
    }
    if (lightAcc.hasData) {
      const lMat = new THREE.MeshBasicMaterial({
        color: 0xffd896,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(lightAcc.toBufferGeometry(), lMat);
      m.name = 'D100TunnelLights';
      underpassGroup.add(m);
    }

    group.add(underpassGroup);
  }

  // ---------------------------------------------------------------------------
  // 6. Lane markings (dashed center lines, double yellow on trunks, edge lines)
  // ---------------------------------------------------------------------------
  const whiteMarkAcc = new GeometryAccumulator(terrainY);
  const whiteTunnelMarkAcc = new GeometryAccumulator(tunnelRoadY);
  const yellowMarkAcc = new GeometryAccumulator(terrainY);
  const yellowTunnelMarkAcc = new GeometryAccumulator(tunnelRoadY);

  const emitLineStrip = (acc, seg, lateralOffset, lineWidth, y, isDashed) => {
    const hw = lineWidth * 0.5;
    const rx = -seg.dirZ;
    const rz = seg.dirX;
    const step = isDashed ? MARKING_CHUNK_LEN + MARKING_GAP_LEN : 4.5;
    const dashLen = isDashed ? MARKING_CHUNK_LEN : 4.5;

    for (let d = 0.6; d + 0.8 < seg.len; d += step) {
      const dEnd = Math.min(d + dashLen, seg.len - 0.6);
      if (dEnd - d < 0.7) continue;
      const dMid = (d + dEnd) * 0.5;
      const mx = seg.a.x + seg.dirX * dMid + rx * lateralOffset;
      const mz = seg.a.z + seg.dirZ * dMid + rz * lateralOffset;

      if (drivableGrid.isInsideOtherDrivableRoad(mx, mz, seg.roadId, seg.segIndex, 0.9)) {
        continue;
      }

      const ax = seg.a.x + seg.dirX * d + rx * lateralOffset;
      const az = seg.a.z + seg.dirZ * d + rz * lateralOffset;
      const bx = seg.a.x + seg.dirX * dEnd + rx * lateralOffset;
      const bz = seg.a.z + seg.dirZ * dEnd + rz * lateralOffset;

      acc.addQuadUp(
        ax - rx * hw, az - rz * hw,
        ax + rx * hw, az + rz * hw,
        bx + rx * hw, bz + rz * hw,
        bx - rx * hw, bz - rz * hw,
        y,
        0, 0, 1, 1
      );
    }
  };

  for (let i = 0; i < drivableSegments.length; i++) {
    const seg = drivableSegments[i];
    const markY = seg.layer + LAYERS.roadMarkingOffset;
    const hw = seg.width * 0.5;
    const wAcc = seg.isD100Tunnel ? whiteTunnelMarkAcc : whiteMarkAcc;
    const yAcc = seg.isD100Tunnel ? yellowTunnelMarkAcc : yellowMarkAcc;

    if (seg.lanes >= 2 && seg.width >= 6.8) {
      if ((seg.type === 'trunk' || seg.type === 'primary') && seg.lanes >= 3 && !seg.oneway) {
        emitLineStrip(yAcc, seg, -0.14, 0.12, markY, false);
        emitLineStrip(yAcc, seg, 0.14, 0.12, markY, false);
        // Additional dashed lane dividers
        const laneW = seg.width / seg.lanes;
        for (let k = 1; k < seg.lanes; k++) {
          const off = -hw + k * laneW;
          if (Math.abs(off) < 0.8) continue;
          emitLineStrip(wAcc, seg, off, 0.12, markY, true);
        }
      } else if (seg.oneway && seg.lanes >= 2) {
        const laneW = seg.width / seg.lanes;
        for (let k = 1; k < seg.lanes; k++) {
          const off = -hw + k * laneW;
          emitLineStrip(wAcc, seg, off, 0.13, markY, true);
        }
      } else {
        emitLineStrip(wAcc, seg, 0, 0.15, markY, true);
      }
    }

    if (EDGE_LINE_TYPES.has(seg.type) && seg.width >= 6.4) {
      const edgeOff = hw - 0.36;
      emitLineStrip(wAcc, seg, -edgeOff, 0.14, markY, false);
      emitLineStrip(wAcc, seg, edgeOff, 0.14, markY, false);
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Crosswalks at intersections of drivable neighborhood roads
  // ---------------------------------------------------------------------------
  const crosswalkPositions = [];
  const placedJunctions = [];
  const crosswalkAcc = new GeometryAccumulator(terrainY);

  for (const entry of junctionBuckets.values()) {
    if (entry.roadIds.size < 2) continue;
    const jx = entry.x / entry.count;
    const jz = entry.z / entry.count;

    // Deduplicate nearby junction clusters
    let tooClose = false;
    for (let i = 0; i < placedJunctions.length; i++) {
      const pj = placedJunctions[i];
      if (Math.hypot(jx - pj.x, jz - pj.z) < 14.0) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    placedJunctions.push({ x: jx, z: jz });

    // Bucket legs by direction (~35 deg) and pick up to 4 distinct approach legs.
    const uniqueLegs = [];
    let maxCrossHalfW = 3.5;
    for (let i = 0; i < entry.legs.length; i++) {
      const leg = entry.legs[i];
      maxCrossHalfW = Math.max(maxCrossHalfW, leg.seg.width * 0.5);
      const angle = Math.atan2(leg.dirZ, leg.dirX);
      let duplicate = false;
      for (let j = 0; j < uniqueLegs.length; j++) {
        let diff = Math.abs(angle - uniqueLegs[j].angle);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        if (diff < 0.6) {
          duplicate = true;
          break;
        }
      }
      if (!duplicate) {
        uniqueLegs.push({ angle, ...leg });
      }
    }
    if (uniqueLegs.length < 2) continue;

    for (let i = 0; i < uniqueLegs.length && i < 4; i++) {
      const leg = uniqueLegs[i];
      const seg = leg.seg;
      if (seg.width < 6.4) continue;
      if (!CROSSWALK_ELIGIBLE_TYPES.has(seg.type)) continue;

      const offset = Math.min(9.0, maxCrossHalfW + 2.0);
      const stripeLen = 2.6;
      if (seg.len < offset + stripeLen + 1.5) continue;

      const cx = jx + leg.dirX * offset;
      const cz = jz + leg.dirZ * offset;
      const cwY = seg.layer + LAYERS.crosswalkOffset;
      const hw = seg.width * 0.5;
      const rx = -leg.dirZ;
      const rz = leg.dirX;

      const spanHalf = hw - 0.65;
      const stripeWidth = 0.42;
      const stripeGap = 0.42;
      const pitch = stripeWidth + stripeGap;
      const numStripes = Math.floor((spanHalf * 2 + stripeGap) / pitch);
      if (numStripes < 3) continue;
      const totalSpan = numStripes * stripeWidth + (numStripes - 1) * stripeGap;
      const startOff = -totalSpan * 0.5;

      for (let s = 0; s < numStripes; s++) {
        const s0 = startOff + s * pitch;
        const s1 = s0 + stripeWidth;
        const aX = cx - leg.dirX * (stripeLen * 0.5);
        const aZ = cz - leg.dirZ * (stripeLen * 0.5);
        const bX = cx + leg.dirX * (stripeLen * 0.5);
        const bZ = cz + leg.dirZ * (stripeLen * 0.5);

        crosswalkAcc.addQuadUp(
          aX + rx * s0, aZ + rz * s0,
          aX + rx * s1, aZ + rz * s1,
          bX + rx * s1, bZ + rz * s1,
          bX + rx * s0, bZ + rz * s0,
          cwY,
          0, 0, 1, 1
        );
      }

      crosswalkPositions.push({
        x: cx,
        z: cz,
        dirX: leg.dirX,
        dirZ: leg.dirZ,
        width: seg.width,
        roadName: seg.name,
      });
    }
  }

  const whiteGeoms = [];
  if (whiteMarkAcc.hasData) whiteGeoms.push(whiteMarkAcc.toBufferGeometry());
  if (whiteTunnelMarkAcc.hasData) whiteGeoms.push(whiteTunnelMarkAcc.toBufferGeometry());
  const mergedWhiteMarks = mergeNormalized(whiteGeoms);
  if (mergedWhiteMarks) {
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xe5ddc8,
      normalMap: pbrAsphalt?.normalMap || null,
      normalScale: new THREE.Vector2(0.18, 0.18),
      roughness: 0.74,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const m = new THREE.Mesh(mergedWhiteMarks, whiteMat);
    m.receiveShadow = true;
    m.name = 'LaneMarkingsWhite';
    group.add(m);
  }

  const yellowGeoms = [];
  if (yellowMarkAcc.hasData) yellowGeoms.push(yellowMarkAcc.toBufferGeometry());
  if (yellowTunnelMarkAcc.hasData) yellowGeoms.push(yellowTunnelMarkAcc.toBufferGeometry());
  const mergedYellowMarks = mergeNormalized(yellowGeoms);
  if (mergedYellowMarks) {
    const yellowMat = new THREE.MeshStandardMaterial({
      color: 0xe2af48,
      normalMap: pbrAsphalt?.normalMap || null,
      normalScale: new THREE.Vector2(0.18, 0.18),
      roughness: 0.74,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const m = new THREE.Mesh(mergedYellowMarks, yellowMat);
    m.receiveShadow = true;
    m.name = 'LaneMarkingsYellow';
    group.add(m);
  }

  if (crosswalkAcc.hasData) {
    const cwMat = new THREE.MeshStandardMaterial({
      color: 0xe6decb,
      normalMap: pbrAsphalt?.normalMap || null,
      normalScale: new THREE.Vector2(0.18, 0.18),
      roughness: 0.76,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const m = new THREE.Mesh(crosswalkAcc.toBufferGeometry(), cwMat);
    m.receiveShadow = true;
    m.name = 'Crosswalks';
    group.add(m);
  }

  // ---------------------------------------------------------------------------
  // 8. Neighborhood boundary glowing golden amber ribbon
  // ---------------------------------------------------------------------------
  if (Array.isArray(rings) && rings.length > 0) {
    const coreAcc = new GeometryAccumulator(terrainY);
    const haloAcc = new GeometryAccumulator(terrainY);
    const coreHalfW = 0.9;
    const haloHalfW = 2.6;
    const yCore = LAYERS.boundaryLine;
    const yHalo = LAYERS.boundaryLine - 0.008;

    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      if (!ring || ring.length < 3) continue;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i];
        const b = ring[(i + 1) % ring.length];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.hypot(dx, dz);
        if (len < 0.1) continue;
        const dirX = dx / len;
        const dirZ = dz / len;
        const rx = -dirZ;
        const rz = dirX;

        coreAcc.addQuadUp(
          a.x - rx * coreHalfW, a.z - rz * coreHalfW,
          a.x + rx * coreHalfW, a.z + rz * coreHalfW,
          b.x + rx * coreHalfW, b.z + rz * coreHalfW,
          b.x - rx * coreHalfW, b.z - rz * coreHalfW,
          yCore,
          0, 0, 1, 1
        );
        coreAcc.addDiscUp(a.x, a.z, coreHalfW, yCore, 6, 2);

        haloAcc.addQuadUp(
          a.x - rx * haloHalfW, a.z - rz * haloHalfW,
          a.x + rx * haloHalfW, a.z + rz * haloHalfW,
          b.x + rx * haloHalfW, b.z + rz * haloHalfW,
          b.x - rx * haloHalfW, b.z - rz * haloHalfW,
          yHalo,
          0, 0, 1, 1
        );
        haloAcc.addDiscUp(a.x, a.z, haloHalfW, yHalo, 6, 4);
      }
    }

    if (haloAcc.hasData) {
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffa94d,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      });
      const haloMesh = new THREE.Mesh(haloAcc.toBufferGeometry(), haloMat);
      haloMesh.name = 'BoundaryHalo';
      group.add(haloMesh);
    }
    if (coreAcc.hasData) {
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffcb74,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const coreMesh = new THREE.Mesh(coreAcc.toBufferGeometry(), coreMat);
      coreMesh.name = 'BoundaryLine';
      group.add(coreMesh);
    }
  }

  // ---------------------------------------------------------------------------
  // 9. Fast spatial query helpers
  // ---------------------------------------------------------------------------
  function getNearestRoad(x, z, maxDist = 120, drivableOnly = false) {
    const grid = drivableOnly ? drivableGrid : allRoadsGrid;
    const segments = drivableOnly ? drivableSegments : roadSegments;
    let best = null;
    let bestDistSq = maxDist * maxDist;
    const radii = [40, 80, maxDist];

    for (let ri = 0; ri < radii.length; ri++) {
      const r = Math.min(radii[ri], maxDist);
      const candidates = grid.queryRadius(x, z, r);
      for (let i = 0; i < candidates.length; i++) {
        const seg = segments[candidates[i]];
        const res = distToSegmentSq(x, z, seg);
        if (res.distSq < bestDistSq) {
          bestDistSq = res.distSq;
          const dist = Math.sqrt(res.distSq);
          const isTun = /841022980|841022982/.test(String(seg.roadId || ''));
          const worldRoadY =
            seg.layer +
            (terrainY ? terrainY(res.cx, res.cz) + (isTun ? terrain.getD100TunnelOffset(res.cx, res.cz) : 0) : 0);
          best = {
            segment: seg,
            dist,
            distFromEdge: Math.max(0, dist - seg.width * 0.5),
            closestPoint: { x: res.cx, z: res.cz },
            t: res.t,
            roadY: worldRoadY,
          };
        }
      }
      if (best && best.dist <= r) break;
    }
    return best;
  }

  function getNearestRoadName(x, z) {
    const nearest = getNearestRoad(x, z, 80);
    if (!nearest) return '';
    if (nearest.segment.name) return nearest.segment.name;

    // If closest segment is unnamed (e.g. short footway/service), look for a nearby named road.
    const candidates = drivableGrid.queryRadius(x, z, 35);
    let bestName = '';
    let bestDistSq = 35 * 35;
    for (let i = 0; i < candidates.length; i++) {
      const seg = drivableSegments[candidates[i]];
      if (!seg.name) continue;
      const { distSq } = distToSegmentSq(x, z, seg);
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        bestName = seg.name;
      }
    }
    return bestName;
  }

  function getRoadHeightAt(x, z, preferredRefY = null) {
    const candidates = allRoadsGrid.queryRadius(x, z, 18);
    const groundBase = terrainY ? terrainY(x, z) : 0;
    const hasPref = Number.isFinite(preferredRefY);
    let bestY = -Infinity;
    let bestDiff = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const seg = roadSegments[candidates[i]];
      const hw = seg.width * 0.5 + 0.05;
      const { distSq } = distToSegmentSq(x, z, seg);
      if (distSq > hw * hw) continue;
      const candY =
        seg.layer + groundBase + (seg.isD100Tunnel && terrain ? terrain.getD100TunnelOffset(x, z) : 0);
      if (hasPref) {
        const diff = Math.abs(candY - preferredRefY);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestY = candY;
        }
      } else if (candY > bestY) {
        bestY = candY;
      }
    }
    if (bestY > -Infinity) return bestY;
    return LAYERS.ground + groundBase;
  }

  /**
   * Finds a wide, open, straight, named drivable road segment near the neighborhood center.
   * Heading convention:
   *   heading = Math.atan2(dirX, -dirZ)
   *   forward = (Math.sin(heading), 0, -Math.cos(heading))
   */
  function findSpawnPoint() {
    let bestSeg = null;
    let bestScore = -Infinity;

    for (let i = 0; i < drivableSegments.length; i++) {
      const seg = drivableSegments[i];
      if (SPAWN_EXCLUDED_TYPES.has(seg.type)) continue;
      if (seg.len < 12) continue;

      const midX = (seg.a.x + seg.b.x) * 0.5;
      const midZ = (seg.a.z + seg.b.z) * 0.5;
      const distCenter = Math.hypot(midX, midZ);
      if (distCenter > 720) continue;

      let score = 0;
      if (seg.name) score += 28;
      if (/bağdat/i.test(seg.name)) score += 65;
      if (seg.width >= 9.0) score += 32;
      else if (seg.width >= 7.0) score += 22;
      if (seg.type === 'secondary') score += 34;
      else if (seg.type === 'tertiary') score += 24;
      else if (seg.type === 'primary') score += 16;
      else if (seg.type === 'residential') score += 10;

      score += Math.min(30, seg.len * 0.7);
      score -= distCenter * 0.08;

      if (score > bestScore) {
        bestScore = score;
        bestSeg = seg;
      }
    }

    // Fallback to any drivable segment closest to center if strict filter yields nothing.
    if (!bestSeg && drivableSegments.length > 0) {
      let minDist = Infinity;
      for (let i = 0; i < drivableSegments.length; i++) {
        const seg = drivableSegments[i];
        const d = Math.hypot((seg.a.x + seg.b.x) * 0.5, (seg.a.z + seg.b.z) * 0.5);
        if (d < minDist) {
          minDist = d;
          bestSeg = seg;
        }
      }
    }

    if (!bestSeg) {
      return {
        x: 0,
        z: 0,
        heading: 0,
        roadName: '',
        roadWidth: 8,
        roadY: LAYERS.roadLocal,
      };
    }

    const sx = (bestSeg.a.x + bestSeg.b.x) * 0.5;
    const sz = (bestSeg.a.z + bestSeg.b.z) * 0.5;
    return {
      x: sx,
      z: sz,
      heading: Math.atan2(bestSeg.dirX, -bestSeg.dirZ),
      roadName: bestSeg.name || '',
      roadWidth: bestSeg.width,
      roadY: bestSeg.layer + (terrainY ? terrainY(sx, sz) : 0),
    };
  }

  if (scene) {
    scene.add(group);
  }

  return {
    group,
    roadSegments,
    drivableRoads,
    crosswalkPositions,
    curbEdges,
    areaPolygons,
    waterMeshes,
    getNearestRoad,
    getNearestRoadName,
    getRoadHeightAt,
    findSpawnPoint,
  };
}
