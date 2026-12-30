// Stage 3 Photorealistic Prototype Corridor — Verified ~180 m Bağdat Caddesi segment
// (x: -755..-568, z: -95..-25) containing 3 clean Panoramax facades:
//   way_1339017953, way_1339017962 (HLS YAPI), way_1339017878
//
// Upgrades ONLY buildings & street details inside this corridor (does NOT modify all 1,946 buildings).
// Uses CC0 Poly Haven PBR textures, GLSL Interior Mapping parallax windows,
// alpha-cutout leafy trees with GPU wind sway, contact shadows, awnings, signs, AC units,
// manhole covers, bollards, benches, trash bins, and grounded parked cars.

import * as THREE from 'three';
import { LAYERS } from './config.js';
import { hashString, seededRandom } from './projection.js';
import {
  createInteriorMappingMaterial,
  applyWindSway,
  createContactShadowTexture,
  createLeafCardTexture,
} from './pbrShaders.js';
import {
  CAR_ARCHETYPES,
  TURKISH_FLEET_COLORS,
  buildParkedCarArchetype,
} from './vehicleModels.js';

const SHOP_SIGNS = [
  { label: 'ECZANE', bg: '#f2ece4', fg: '#c8232c', accent: '#c8232c' },
  { label: 'FIRIN & PASTA', bg: '#3e291e', fg: '#f6d294', accent: '#b87a3d' },
  { label: 'KÖRFEZ MARKET', bg: '#1e3c5a', fg: '#f8fafc', accent: '#e59a32' },
  { label: 'KAFE', bg: '#26332c', fg: '#f2e6cf', accent: '#8b6f4e' },
  { label: 'KIRTASİYE', bg: '#2c3d68', fg: '#f6e7c6', accent: '#d8573b' },
  { label: 'BERBER', bg: '#1f2329', fg: '#e5c994', accent: '#a83434' },
  { label: 'TERZİ', bg: '#4e2b37', fg: '#f5e8dc', accent: '#d6a46c' },
  { label: 'ELEKTRİK', bg: '#243547', fg: '#ffd25a', accent: '#f39c12' },
];

const AWNING_COLORS = [0xb83832, 0x2f6d4f, 0x2d4e7c, 0x726458, 0xc26832];
const CAR_COLORS = [0x2a313b, 0xc8ccd2, 0x7c2024, 0x1e385c, 0x4d535a, 0x8b7e6d, 0x1b2028];

function makeShopSignTexture(spec) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = spec.bg;
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = spec.accent;
  ctx.fillRect(0, 0, 256, 6);
  ctx.fillRect(0, 58, 256, 6);
  ctx.fillStyle = spec.fg;
  ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.label, 128, 33);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function isNearRealEdge(realEdges, ax, az, bx, bz) {
  if (!Array.isArray(realEdges) || realEdges.length === 0) return false;
  const mx = (ax + bx) * 0.5;
  const mz = (az + bz) * 0.5;
  for (let i = 0; i < realEdges.length; i++) {
    const e = realEdges[i];
    const emx = (e.ax + e.bx) * 0.5;
    const emz = (e.az + e.bz) * 0.5;
    if (Math.hypot(mx - emx, mz - emz) < 2.2) return true;
    if (Math.hypot(ax - e.ax, az - e.az) < 0.8 && Math.hypot(bx - e.bx, bz - e.bz) < 0.8) return true;
    if (Math.hypot(ax - e.bx, az - e.bz) < 0.8 && Math.hypot(bx - e.ax, bz - e.az) < 0.8) return true;
  }
  return false;
}

function createInstancedMatrices(transforms) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  return (mesh, colors = null) => {
    for (let i = 0; i < transforms.length; i++) {
      const t = transforms[i];
      p.set(t.x, t.y, t.z);
      e.set(t.rx || 0, t.ry || 0, t.rz || 0, 'YXZ');
      q.setFromEuler(e);
      s.set(t.sx ?? 1, t.sy ?? 1, t.sz ?? 1);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
      if (colors && colors[i]) {
        mesh.setColorAt(i, colors[i]);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  };
}

function buildPrototypeTreeGeometries(variant) {
  const crossGeos = [];
  if (variant === 'cypress') {
    for (let i = 0; i < 4; i++) {
      const g = new THREE.PlaneGeometry(2.35, 6.4);
      g.rotateY((i * Math.PI) / 4);
      g.translate(0, 4.35, 0);
      crossGeos.push(g);
    }
  } else {
    const cardSpecs = [
      { w: 3.55, h: 3.15, ry: 0.0, rx: 0.12, x: 0.0, y: 4.35, z: 0.0 },
      { w: 3.55, h: 3.15, ry: Math.PI / 3, rx: -0.14, x: 0.0, y: 4.42, z: 0.0 },
      { w: 3.55, h: 3.15, ry: (2 * Math.PI) / 3, rx: 0.14, x: 0.0, y: 4.30, z: 0.0 },
      { w: 3.05, h: 2.75, ry: Math.PI / 6, rx: -0.28, x: -0.55, y: 3.85, z: 0.35 },
      { w: 2.95, h: 2.65, ry: (5 * Math.PI) / 6, rx: 0.28, x: 0.55, y: 3.92, z: -0.35 },
      { w: 3.25, h: 3.05, ry: Math.PI / 4, rx: Math.PI * 0.42, x: 0.0, y: 5.05, z: 0.0 },
    ];
    for (const cs of cardSpecs) {
      const g = new THREE.PlaneGeometry(cs.w, cs.h);
      g.rotateX(cs.rx);
      g.rotateY(cs.ry);
      g.translate(cs.x, cs.y, cs.z);
      crossGeos.push(g);
    }
  }
  // Merge manually into single BufferGeometry (position, normal, uv)
  const positions = [];
  const normals = [];
  const uvs = [];
  for (const g of crossGeos) {
    const ni = g.index ? g.toNonIndexed() : g;
    const p = ni.attributes.position;
    const n = ni.attributes.normal;
    const u = ni.attributes.uv;
    for (let k = 0; k < p.count; k++) {
      positions.push(p.getX(k), p.getY(k), p.getZ(k));
      normals.push(n.getX(k), n.getY(k), n.getZ(k));
      uvs.push(u.getX(k), u.getY(k));
    }
    ni.dispose();
    if (ni !== g) g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return merged;
}

export function buildPrototypeCorridor({
  corridor,
  buildingsMeta = [],
  mapData = null,
  terrain = null,
  pbrSets = null,
  atmosphere = null,
  scene = null,
} = {}) {
  const group = new THREE.Group();
  group.name = 'PhotorealisticPrototype_Bagdat180m';
  const lodGroup = new THREE.Group();
  lodGroup.name = 'PrototypeDetailLOD';
  group.add(lodGroup);

  const terrainY = terrain?.loaded ? (x, z) => terrain.getTerrainHeight(x, z) : () => 0;
  const disposables = { geos: [], mats: [], texs: [] };
  const trackGeo = (g) => { disposables.geos.push(g); return g; };
  const trackMat = (m) => { disposables.mats.push(m); return m; };
  const trackTex = (t) => { disposables.texs.push(t); return t; };

  const windUniforms = { uWindTime: { value: 0 } };
  const sunDir = atmosphere?.sunDirection || new THREE.Vector3(-0.85, 0.32, 0.42);
  const contactTex = trackTex(createContactShadowTexture());

  // ---------------------------------------------------------------------------
  // Shared PBR materials (Poly Haven CC0 sets)
  // ---------------------------------------------------------------------------
  const interiorMat = trackMat(createInteriorMappingMaterial(sunDir));
  const plasterMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: pbrSets?.plaster?.map || null,
    normalMap: pbrSets?.plaster?.normalMap || null,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: pbrSets?.plaster?.roughnessMap || null,
    roughness: pbrSets?.plaster?.roughnessMap ? 0.95 : 0.88,
    metalness: 0.01,
  }));
  const marbleMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xe5dfd5,
    map: pbrSets?.marble?.map || null,
    normalMap: pbrSets?.marble?.normalMap || null,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughness: 0.58,
    metalness: 0.05,
  }));
  const brickMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xd4b6a0,
    map: pbrSets?.brick?.map || null,
    normalMap: pbrSets?.brick?.normalMap || null,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: pbrSets?.brick?.roughnessMap || null,
    roughness: 0.92,
    metalness: 0.02,
  }));
  const darkMetalMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0x2a2f38,
    roughness: 0.42,
    metalness: 0.72,
  }));
  const acMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xd8d5cf,
    roughness: 0.62,
    metalness: 0.24,
  }));
  const balconyGlassMat = trackMat(new THREE.MeshPhysicalMaterial({
    color: 0x6f8ca6,
    roughness: 0.14,
    metalness: 0.1,
    transparent: true,
    opacity: 0.52,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
  }));
  const contactShadowMat = trackMat(new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  }));
  const awningMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide,
  }));

  // ---------------------------------------------------------------------------
  // 1. Prototype Building Facade Upgrades (strictly inside PROTOTYPE_CORRIDOR)
  // ---------------------------------------------------------------------------
  const protoBuildings = buildingsMeta.filter((b) => b.inPrototype && !b.isMosque);

  const windowTransforms = [];
  const sillTransforms = [];
  const frameTransforms = [];
  const balSlabTransforms = [];
  const balRailTransforms = [];
  const balGlassTransforms = [];
  const acTransforms = [];
  const awningTransforms = [];
  const awningColors = [];
  const shopSignItems = [];
  const aoStripTransforms = [];
  const skinPos = [];
  const skinNorm = [];
  const skinUv = [];
  const skinColor = [];
  const tmpSkinColor = new THREE.Color();

  const protoTintPalette = [0xffffff, 0xf7eee0, 0xefe3d2, 0xe8e2d8, 0xe6d4bc, 0xf2ded2];

  for (let bi = 0; bi < protoBuildings.length; bi++) {
    const b = protoBuildings[bi];
    const rand = seededRandom(hashString(`proto_${b.id}`));
    const outer = b.outer;
    if (!outer || outer.length < 3) continue;

    for (let i = 0; i < outer.length; i++) {
      const a = outer[i];
      const c = outer[(i + 1) % outer.length];
      const dx = c.x - a.x;
      const dz = c.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 3.6) continue;

      // Outward normal for CCW outer ring (signedArea2D < 0 => outward is right = (-dz, dx))
      // Wait: check direction away from building centroid!
      let nx = -dz / len;
      let nz = dx / len;
      const midX = (a.x + c.x) * 0.5;
      const midZ = (a.z + c.z) * 0.5;
      if ((midX - b.cx) * nx + (midZ - b.cz) * nz < 0) {
        nx = -nx;
        nz = -nz;
      }

      const yaw = Math.atan2(nx, nz); // local +Z faces outward along (nx, nz)
      const isReal = isNearRealEdge(b.realEdgeSegments, a.x, a.z, c.x, c.z);

      // Subtle grounded AO strip where every prototype facade meets sidewalk/slope
      const edgeGradeY = terrain?.loaded
        ? Math.min(terrainY(a.x, a.z), terrainY(c.x, c.z)) + LAYERS.sidewalk + 0.015
        : LAYERS.sidewalk + 0.015;
      aoStripTransforms.push({
        x: midX + nx * 0.55,
        y: edgeGradeY,
        z: midZ + nz * 0.55,
        rx: -Math.PI / 2,
        ry: 0,
        rz: -yaw,
        sx: len * 0.96,
        sy: 1.35,
        sz: 1,
      });

      // Keep real Panoramax photo facades 100% unobstructed!
      if (isReal) continue;

      const streetFacing = midZ >= -82 && midZ <= -42;
      const baseGrade = b.streetGradeY ?? (terrainY(midX, midZ) + LAYERS.buildingBase);
      const wallTop = b.roofY;
      const totalH = wallTop - baseGrade;
      if (totalH < 5.0) continue;

      // Opaque CC0 PBR plaster skin on EVERY non-real wall receiving Interior Mapping
      // (hides underlying procedural window pattern cleanly while preserving P-toggle rollback)
      const skinBottom = Math.min(b.baseY ?? baseGrade, baseGrade);
      const skinH = Math.max(2.0, wallTop - skinBottom);
      const inset = 0.0;
      const pushOff = 0.04;
      const tx = dx / len;
      const tz = dz / len;
      const x0 = a.x + tx * inset + nx * pushOff;
      const z0 = a.z + tz * inset + nz * pushOff;
      const x1 = c.x - tx * inset + nx * pushOff;
      const z1 = c.z - tz * inset + nz * pushOff;
      const spanW = Math.max(0.2, len - inset * 2);
      const uMax = spanW / 4.2;
      const vMax = skinH / 4.2;
      // Ensure front face (+outward normal) uses CCW winding in world space
      const ex = x1 - x0;
      const ez = z1 - z0;
      const crossDot = (-ez * nx + ex * nz);
      const pA = crossDot >= 0 ? [x0, z0, 0, uMax] : [x1, z1, uMax, 0];
      const pB = crossDot >= 0 ? [x1, z1, uMax, 0] : [x0, z0, 0, uMax];
      skinPos.push(
        pA[0], skinBottom, pA[1],
        pB[0], skinBottom, pB[1],
        pB[0], wallTop, pB[1],
        pA[0], skinBottom, pA[1],
        pB[0], wallTop, pB[1],
        pA[0], wallTop, pA[1]
      );
      for (let k = 0; k < 6; k++) skinNorm.push(nx, 0, nz);
      skinUv.push(pA[2], 0, pB[2], 0, pB[2], vMax, pA[2], 0, pB[2], vMax, pA[2], vMax);
      tmpSkinColor.setHex(protoTintPalette[Math.floor(rand() * protoTintPalette.length)]);
      for (let k = 0; k < 6; k++) skinColor.push(tmpSkinColor.r, tmpSkinColor.g, tmpSkinColor.b);

      // Ground-floor commercial storefront awnings & crisp Turkish signage on street-facing edges
      if (b.hasStorefront && streetFacing && len >= 5.2) {
        const bayCount = Math.max(1, Math.min(3, Math.floor(len / 5.4)));
        const bayW = (len - 0.8) / bayCount;
        const awColor = AWNING_COLORS[Math.floor(rand() * AWNING_COLORS.length)];
        for (let bay = 0; bay < bayCount; bay++) {
          const frac = (bay + 0.5) / bayCount;
          const bx = a.x + dx * (0.04 + frac * 0.92);
          const bz = a.z + dz * (0.04 + frac * 0.92);
          // Awning wall-side top edge = 2.86 + 0.71*sin(0.24) + 0.04*cos(0.24) = 3.07 m
          // Cleanly below shop sign bottom (3.55 - 0.27 = 3.28 m) => +21 cm vertical gap
          const awY = baseGrade + 2.86;
          awningTransforms.push({
            x: bx + nx * 0.75,
            y: awY,
            z: bz + nz * 0.75,
            rx: 0.24,
            ry: yaw,
            sx: bayW * 0.86,
            sy: 0.08,
            sz: 1.42,
          });
          awningColors.push(new THREE.Color(awColor));

          // Ground-floor glass shopfront display window (top at 2.66 m, cleanly below awning)
          windowTransforms.push({
            x: bx + nx * 0.095,
            y: baseGrade + 1.50,
            z: bz + nz * 0.095,
            ry: yaw,
            sx: bayW * 0.82,
            sy: 2.32,
            sz: 1,
          });

          // Shop sign fascia centered at 3.55 m (3.28..3.82 m): clear of awning (3.07 m) & upper sill (4.50 m)
          if (rand() < 0.72) {
            shopSignItems.push({
              x: bx + nx * 0.14,
              y: baseGrade + 3.55,
              z: bz + nz * 0.14,
              ry: yaw,
              w: Math.min(3.4, bayW * 0.82),
              spec: SHOP_SIGNS[Math.floor(rand() * SHOP_SIGNS.length)],
            });
          }
        }
      }

      // Upper-floor Interior Mapping parallax windows, marble sills, frames, balconies & AC units
      const startY = b.hasStorefront ? baseGrade + 4.3 : baseGrade + 3.1;
      const floorH = 3.15;
      const winCount = Math.max(1, Math.min(6, Math.floor((len - 1.2) / 3.2)));
      if (winCount < 1) continue;

      for (let fy = startY; fy + 2.0 < wallTop; fy += floorH) {
        const isBalconyFloor = len >= 6.8 && streetFacing && fy < wallTop - 1.8 && rand() < 0.58;
        for (let w = 0; w < winCount; w++) {
          const frac = (w + 0.5) / winCount;
          const wx = a.x + dx * (0.08 + frac * 0.84);
          const wz = a.z + dz * (0.08 + frac * 0.84);
          const wy = fy + 1.1;

          // Parallax window quad sitting cleanly proud of plaster skin (+0.095 vs +0.035)
          windowTransforms.push({
            x: wx + nx * 0.095,
            y: wy,
            z: wz + nz * 0.095,
            ry: yaw,
            sx: 1.54,
            sy: 1.62,
            sz: 1,
          });
          // Marble sill
          sillTransforms.push({
            x: wx + nx * 0.15,
            y: wy - 0.85,
            z: wz + nz * 0.15,
            ry: yaw,
            sx: 1.72,
            sy: 0.11,
            sz: 0.24,
          });
          // Dark aluminum top lintel
          frameTransforms.push({
            x: wx + nx * 0.12,
            y: wy + 0.85,
            z: wz + nz * 0.12,
            ry: yaw,
            sx: 1.68,
            sy: 0.08,
            sz: 0.14,
          });

          // Split AC outdoor unit next to occasional windows
          if (rand() < 0.24) {
            acTransforms.push({
              x: wx + (dx / len) * 1.05 + nx * 0.24,
              y: wy - 0.35,
              z: wz + (dz / len) * 1.05 + nz * 0.24,
              ry: yaw,
              sx: 0.72,
              sy: 0.52,
              sz: 0.34,
            });
          }
        }

        // Detailed balcony slab + glass panel + dark iron handrail
        if (isBalconyFloor) {
          const bw = Math.min(3.8, len * 0.42);
          const bOff = 0.52;
          balSlabTransforms.push({
            x: midX + nx * bOff,
            y: fy - 0.08,
            z: midZ + nz * bOff,
            ry: yaw,
            sx: bw,
            sy: 0.18,
            sz: 1.05,
          });
          balGlassTransforms.push({
            x: midX + nx * (bOff + 0.48),
            y: fy + 0.48,
            z: midZ + nz * (bOff + 0.48),
            ry: yaw,
            sx: bw - 0.14,
            sy: 0.92,
            sz: 0.04,
          });
          balRailTransforms.push({
            x: midX + nx * (bOff + 0.48),
            y: fy + 0.98,
            z: midZ + nz * (bOff + 0.48),
            ry: yaw,
            sx: bw,
            sy: 0.07,
            sz: 0.08,
          });
        }
      }
    }
  }

  // Emit building upgrade InstancedMeshes
  const addInstanced = (parent, geo, mat, transforms, name, opts = {}) => {
    if (!transforms.length) return null;
    const mesh = new THREE.InstancedMesh(trackGeo(geo), mat, transforms.length);
    mesh.name = name;
    mesh.castShadow = opts.castShadow ?? false;
    mesh.receiveShadow = opts.receiveShadow ?? true;
    createInstancedMatrices(transforms)(mesh, opts.colors || null);
    parent.add(mesh);
    return mesh;
  };

  if (skinPos.length > 0) {
    const skinGeo = trackGeo(new THREE.BufferGeometry());
    skinGeo.setAttribute('position', new THREE.Float32BufferAttribute(skinPos, 3));
    skinGeo.setAttribute('normal', new THREE.Float32BufferAttribute(skinNorm, 3));
    skinGeo.setAttribute('uv', new THREE.Float32BufferAttribute(skinUv, 2));
    skinGeo.setAttribute('color', new THREE.Float32BufferAttribute(skinColor, 3));
    const skinMesh = new THREE.Mesh(skinGeo, plasterMat);
    skinMesh.name = 'Proto_FacadeSkins';
    skinMesh.castShadow = false;
    skinMesh.receiveShadow = true;
    group.add(skinMesh);
  }
  addInstanced(group, new THREE.PlaneGeometry(1, 1), interiorMat, windowTransforms, 'Proto_InteriorWindows', { receiveShadow: false });
  addInstanced(lodGroup, new THREE.BoxGeometry(1, 1, 1), marbleMat, sillTransforms, 'Proto_WindowSills');
  addInstanced(lodGroup, new THREE.BoxGeometry(1, 1, 1), darkMetalMat, frameTransforms, 'Proto_WindowFrames');
  addInstanced(group, new THREE.BoxGeometry(1, 1, 1), marbleMat, balSlabTransforms, 'Proto_BalconySlabs', { castShadow: true });
  addInstanced(lodGroup, new THREE.BoxGeometry(1, 1, 1), balconyGlassMat, balGlassTransforms, 'Proto_BalconyGlass', { receiveShadow: false });
  addInstanced(lodGroup, new THREE.BoxGeometry(1, 1, 1), darkMetalMat, balRailTransforms, 'Proto_BalconyRails');
  addInstanced(lodGroup, new THREE.BoxGeometry(1, 1, 1), acMat, acTransforms, 'Proto_ACUnits', { castShadow: true });
  addInstanced(group, new THREE.BoxGeometry(1, 1, 1), awningMat, awningTransforms, 'Proto_Awnings', { castShadow: true, colors: awningColors });
  addInstanced(lodGroup, new THREE.PlaneGeometry(1, 1), contactShadowMat, aoStripTransforms, 'Proto_WallContactAO', { receiveShadow: false });

  // Merge shop signs via small textured sign planes (only ~10–14 signs in corridor)
  if (shopSignItems.length > 0) {
    const signGeo = trackGeo(new THREE.PlaneGeometry(1, 0.54));
    const texCache = new Map();
    const signGroup = new THREE.Group();
    signGroup.name = 'Proto_ShopSigns';
    for (let i = 0; i < Math.min(18, shopSignItems.length); i++) {
      const s = shopSignItems[i];
      let mat = texCache.get(s.spec.label);
      if (!mat) {
        const tex = trackTex(makeShopSignTexture(s.spec));
        mat = trackMat(new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.42,
          metalness: 0.1,
          emissive: new THREE.Color(s.spec.bg),
          emissiveMap: tex,
          emissiveIntensity: 0.28,
        }));
        texCache.set(s.spec.label, mat);
      }
      const m = new THREE.Mesh(signGeo, mat);
      m.position.set(s.x, s.y, s.z);
      m.rotation.y = s.ry;
      m.scale.set(s.w, 1, 1);
      signGroup.add(m);
    }
    lodGroup.add(signGroup);
  }

  // ---------------------------------------------------------------------------
  // 2. Street-level Photorealistic Details along Bağdat Caddesi (x: -750..-572)
  // ---------------------------------------------------------------------------
  const roadSegs = (mapData?.roadSegments || []).filter((seg) => {
    const mx = (seg.a.x + seg.b.x) * 0.5;
    const mz = (seg.a.z + seg.b.z) * 0.5;
    return /bağdat/i.test(seg.name || '') && mx >= corridor.minX && mx <= corridor.maxX && mz >= corridor.minZ && mz <= corridor.maxZ;
  });

  const manholeTransforms = [];
  const bollardTransforms = [];
  const benchTransforms = [];
  const binTransforms = [];
  const planeTreeTransforms = [];
  const cypressTransforms = [];
  const treeShadowTransforms = [];
  const carBodyTransforms = [];
  const carBodyColors = [];
  const carCabinTransforms = [];
  const carShadowTransforms = [];
  const wearPatchTransforms = [];

  const streetRand = seededRandom(hashString('bagdat_proto_street_v1'));

  for (let i = 0; i < roadSegs.length; i++) {
    const seg = roadSegs[i];
    const hw = seg.width * 0.5;
    const rx = -seg.dirZ;
    const rz = seg.dirX;
    const yaw = Math.atan2(seg.dirX, seg.dirZ);

    // Subtle dark tire-wear tracks & asphalt patch variation
    const wearLen = Math.max(4, seg.len - 0.8);
    const roadY = seg.layer + 0.012;
    for (const laneOff of [-hw * 0.45, hw * 0.45]) {
      const mx = seg.a.x + seg.dirX * (seg.len * 0.5) + rx * laneOff;
      const mz = seg.a.z + seg.dirZ * (seg.len * 0.5) + rz * laneOff;
      wearPatchTransforms.push({
        x: mx,
        y: roadY + terrainY(mx, mz),
        z: mz,
        rx: -Math.PI / 2,
        ry: 0,
        rz: -yaw,
        sx: 1.45,
        sy: wearLen,
        sz: 1,
      });
    }

    // Cast-iron manhole covers flush with asphalt
    if (seg.len >= 9) {
      const mx = seg.a.x + seg.dirX * (seg.len * 0.5) + rx * (streetRand() < 0.5 ? -1.4 : 1.4);
      const mz = seg.a.z + seg.dirZ * (seg.len * 0.5) + rz * (streetRand() < 0.5 ? -1.4 : 1.4);
      manholeTransforms.push({
        x: mx,
        y: roadY + 0.008 + terrainY(mx, mz),
        z: mz,
        rx: 0,
        ry: streetRand() * Math.PI,
        sx: 1,
        sy: 1,
        sz: 1,
      });
    }

    // Curbside details (both sides, spaced carefully so sidewalks remain clean)
    for (let side = -1; side <= 1; side += 2) {
      const curbOff = hw + 0.55;
      const swOff = hw + 1.55;

      // Cast-iron sidewalk bollards along straight curbs (skip cross-street intersection roadways & spawn corridor)
      for (let d = 3.2; d < seg.len - 2.8; d += 5.5) {
        const bx = seg.a.x + seg.dirX * d + rx * curbOff * side;
        const bz = seg.a.z + seg.dirZ * d + rz * curbOff * side;
        if (Math.hypot(bx - corridor.spawnX, bz - corridor.spawnZ) < 6.0) continue;
        const nr = mapData?.getNearestRoad?.(bx, bz, 7.5, true);
        if (nr && nr.dist < nr.segment.width * 0.5 + 0.22) continue;
        bollardTransforms.push({
          x: bx,
          y: terrainY(bx, bz) + LAYERS.sidewalk + 0.42,
          z: bz,
          ry: 0,
          sx: 1,
          sy: 1,
          sz: 1,
        });
      }

      // Leafy Plane / Cypress trees every ~22 m along south side (avoid covering north Panoramax facades!)
      if (side > 0 && seg.len >= 10) {
        const tx = seg.a.x + seg.dirX * (seg.len * 0.45) + rx * (hw + 1.75) * side;
        const tz = seg.a.z + seg.dirZ * (seg.len * 0.45) + rz * (hw + 1.75) * side;
        const ty = terrainY(tx, tz) + LAYERS.sidewalk;
        const sc = 0.88 + streetRand() * 0.34;
        const tObj = { x: tx, y: ty, z: tz, ry: streetRand() * Math.PI * 2, sx: sc, sy: sc, sz: sc };
        if (streetRand() < 0.72) planeTreeTransforms.push(tObj);
        else cypressTransforms.push(tObj);
        treeShadowTransforms.push({ x: tx, y: ty + 0.02, z: tz, rx: -Math.PI / 2, ry: 0, sx: 4.8 * sc, sy: 4.8 * sc, sz: 1 });
      }

      // Occasional wooden bench + cylindrical trash bin
      if (side > 0 && streetRand() < 0.42 && seg.len >= 8) {
        const px = seg.a.x + seg.dirX * (seg.len * 0.72) + rx * swOff * side;
        const pz = seg.a.z + seg.dirZ * (seg.len * 0.72) + rz * swOff * side;
        const py = terrainY(px, pz) + LAYERS.sidewalk;
        benchTransforms.push({ x: px, y: py + 0.42, z: pz, ry: yaw, sx: 1, sy: 1, sz: 1 });
        binTransforms.push({ x: px + seg.dirX * 1.6, y: py + 0.46, z: pz + seg.dirZ * 1.6, ry: 0, sx: 1, sy: 1, sz: 1 });
      }

      // Realistic parked cars along curb (south curb primarily so driving lane stays wide open)
      if (side > 0 && seg.len >= 12 && streetRand() < 0.65) {
        const cx = seg.a.x + seg.dirX * (seg.len * 0.5) + rx * (hw - 1.25) * side;
        const cz = seg.a.z + seg.dirZ * (seg.len * 0.5) + rz * (hw - 1.25) * side;
        const cy = terrainY(cx, cz) + seg.layer;
        let carRx = 0;
        if (terrain?.loaded) {
          const yf = terrainY(cx + seg.dirX * 1.4, cz + seg.dirZ * 1.4);
          const yb = terrainY(cx - seg.dirX * 1.4, cz - seg.dirZ * 1.4);
          carRx = THREE.MathUtils.clamp(-Math.atan2(yf - yb, 2.8), -0.25, 0.25);
        }
        const archRoll = streetRand();
        const arch = archRoll < 0.42 ? 0 : archRoll < 0.77 ? 1 : 2;
        const fleetCol = TURKISH_FLEET_COLORS[Math.floor(streetRand() * TURKISH_FLEET_COLORS.length)];
        carBodyTransforms.push({ x: cx, y: cy, z: cz, rx: carRx, ry: yaw, sx: 1, sy: 1, sz: 1, arch });
        carBodyColors.push(new THREE.Color(fleetCol));
        carShadowTransforms.push({ x: cx, y: cy + 0.025, z: cz, rx: -Math.PI / 2, ry: 0, rz: -yaw, sx: 2.55, sy: 5.15, sz: 1 });
      }
    }
  }

  // Asphalt wear tracks
  const wearMat = trackMat(new THREE.MeshBasicMaterial({
    color: 0x16161a,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  }));
  addInstanced(lodGroup, new THREE.PlaneGeometry(1, 1), wearMat, wearPatchTransforms, 'Proto_RoadWearTracks', { receiveShadow: false });

  // Manhole covers
  const manholeMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0x3b3d42,
    roughness: 0.62,
    metalness: 0.68,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  }));
  addInstanced(lodGroup, new THREE.CylinderGeometry(0.42, 0.44, 0.02, 16), manholeMat, manholeTransforms, 'Proto_ManholeCovers');

  // Sidewalk bollards, benches, bins
  addInstanced(lodGroup, new THREE.CylinderGeometry(0.065, 0.075, 0.84, 10), darkMetalMat, bollardTransforms, 'Proto_Bollards', { castShadow: true });
  const benchWoodMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x7a4e2e, roughness: 0.78, metalness: 0.05 }));
  addInstanced(lodGroup, new THREE.BoxGeometry(0.55, 0.14, 1.75), benchWoodMat, benchTransforms, 'Proto_Benches', { castShadow: true });
  addInstanced(lodGroup, new THREE.CylinderGeometry(0.24, 0.21, 0.92, 12), darkMetalMat, binTransforms, 'Proto_TrashBins', { castShadow: true });

  // Leafy Plane (Çınar) & Cypress (Selvi) trees with GPU wind sway & alpha cutout cards
  const barkMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x5c4938, roughness: 0.94, metalness: 0.0 }));
  const planeLeafTex = trackTex(createLeafCardTexture('plane'));
  const cypressLeafTex = trackTex(createLeafCardTexture('cypress'));
  const planeLeafMat = trackMat(applyWindSway(new THREE.MeshStandardMaterial({
    map: planeLeafTex,
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 0.82,
    metalness: 0.0,
  }), windUniforms, 0.18));
  const cypressLeafMat = trackMat(applyWindSway(new THREE.MeshStandardMaterial({
    map: cypressLeafTex,
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 0.84,
    metalness: 0.0,
  }), windUniforms, 0.12));

  if (planeTreeTransforms.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 3.6, 8);
    trunkGeo.translate(0, 1.8, 0);
    addInstanced(group, trunkGeo, barkMat, planeTreeTransforms, 'Proto_PlaneTrunks', { castShadow: true });
    addInstanced(group, buildPrototypeTreeGeometries('plane'), planeLeafMat, planeTreeTransforms, 'Proto_PlaneCanopies', { castShadow: true });
  }
  if (cypressTransforms.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.12, 0.2, 2.2, 7);
    trunkGeo.translate(0, 1.1, 0);
    addInstanced(group, trunkGeo, barkMat, cypressTransforms, 'Proto_CypressTrunks', { castShadow: true });
    addInstanced(group, buildPrototypeTreeGeometries('cypress'), cypressLeafMat, cypressTransforms, 'Proto_CypressCanopies', { castShadow: true });
  }
  addInstanced(lodGroup, new THREE.PlaneGeometry(1, 1), contactShadowMat, treeShadowTransforms, 'Proto_TreeContactShadows', { receiveShadow: false });

  // Parked cars: 3 multi-part lofted vehicle silhouettes (sedan, hatchback, SUV)
  if (carBodyTransforms.length > 0) {
    const bodyMat = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.56,
      clearcoat: 0.82,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.25,
    }));
    const glassMat = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0x162230,
      roughness: 0.10,
      metalness: 0.35,
      clearcoat: 1.0,
      envMapIntensity: 1.45,
    }));
    const trimWheelMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x1d2026,
      roughness: 0.78,
      metalness: 0.22,
    }));
    const tailMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xb82222,
      emissive: 0x991b1b,
      emissiveIntensity: 0.82,
      roughness: 0.24,
    }));
    const headMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xede7db,
      emissive: 0x453b28,
      emissiveIntensity: 0.42,
      roughness: 0.16,
      metalness: 0.65,
    }));

    const archBuckets = [[], [], []];
    const archColors = [[], [], []];
    for (let i = 0; i < carBodyTransforms.length; i++) {
      const idx = carBodyTransforms[i].arch ?? 0;
      archBuckets[idx].push(carBodyTransforms[i]);
      archColors[idx].push(carBodyColors[i]);
    }
    for (let a = 0; a < CAR_ARCHETYPES.length; a++) {
      const tfs = archBuckets[a];
      if (!tfs.length) continue;
      const label = CAR_ARCHETYPES[a];
      const { bodyGeo, glassGeo, wheelsTrimGeo, headlightsGeo, taillightsGeo } = buildParkedCarArchetype(label);
      addInstanced(group, bodyGeo, bodyMat, tfs, `Proto_ParkedCarBody_${label}`, { castShadow: true, colors: archColors[a] });
      addInstanced(group, glassGeo, glassMat, tfs, `Proto_ParkedCarGlass_${label}`);
      addInstanced(group, wheelsTrimGeo, trimWheelMat, tfs, `Proto_ParkedCarTrimWheels_${label}`);
      addInstanced(group, taillightsGeo, tailMat, tfs, `Proto_ParkedCarTails_${label}`, { receiveShadow: false });
      addInstanced(group, headlightsGeo, headMat, tfs, `Proto_ParkedCarHeads_${label}`, { receiveShadow: false });
    }
    addInstanced(lodGroup, new THREE.PlaneGeometry(1, 1), contactShadowMat, carShadowTransforms, 'Proto_ParkedCarShadows', { receiveShadow: false });
  }

  // Register 250m chunked LOD descriptor for qualityManager
  group.userData.lodGroups = [
    {
      object: lodGroup,
      cx: corridor.centerX,
      cz: corridor.centerZ,
    },
  ];

  if (scene) {
    scene.add(group);
  }

  return {
    group,
    stats: {
      corridorName: corridor.name,
      upgradedBuildings: protoBuildings.length,
      interiorWindows: windowTransforms.length,
      balconies: balSlabTransforms.length,
      acUnits: acTransforms.length,
      awnings: awningTransforms.length,
      shopSigns: Math.min(18, shopSignItems.length),
      manholeCovers: manholeTransforms.length,
      bollards: bollardTransforms.length,
      trees: planeTreeTransforms.length + cypressTransforms.length,
      benches: benchTransforms.length,
      parkedCars: carBodyTransforms.length,
      brickReady: Boolean(brickMat),
    },
    update(elapsed = 0) {
      windUniforms.uWindTime.value = elapsed;
    },
    dispose() {
      scene?.remove(group);
      for (const g of disposables.geos) g.dispose();
      for (const m of disposables.mats) m.dispose();
      for (const t of disposables.texs) t.dispose();
    },
  };
}
