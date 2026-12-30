import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LAYERS } from './config.js';
import { pointInPolygon } from './projection.js';

const CAMERA_MODES = [
  'Takip Kamerası',
  'Tampon Kamerası',
  'Kuşbakışı Takip',
  'Serbest Kamera',
];

// Vehicle physical & handling constants (meters, seconds, radians)
const CAR_LENGTH = 4.45;
const CAR_WIDTH = 1.86;
const WHEEL_RADIUS = 0.33;
const WHEEL_WIDTH = 0.24;
const FRONT_AXLE_Z = -1.36;
const REAR_AXLE_Z = 1.34;
const HALF_TRACK = 0.83;

const MAX_FORWARD_SPEED = 30.0; // ~108 km/h
const MAX_REVERSE_SPEED = 10.0; // ~36 km/h
const ENGINE_ACCEL = 11.8;
const REVERSE_ACCEL = 7.4;
const BRAKE_DECEL = 20.5;
const HANDBRAKE_DECEL = 24.5;
const ROLLING_DRAG = 0.58;
const AERO_DRAG = 0.011;

const MAX_STEER_LOW = 0.52;
const MAX_STEER_HIGH = 0.19;
const STEER_RATE = 3.2;
const STEER_RETURN_RATE = 5.4;

const COLLIDER_CELL_SIZE = 40;
const PROBE_RADIUS = 1.04;
const PROBE_OFFSETS = [-1.26, 0, 1.26];

function createLicensePlateTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');

  // Outer plate border
  ctx.fillStyle = '#e9ecf0';
  ctx.fillRect(0, 0, 512, 112);

  // Subtle metallic bevel gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 112);
  bgGrad.addColorStop(0, '#f4f6f8');
  bgGrad.addColorStop(0.5, '#ebedf0');
  bgGrad.addColorStop(1, '#d9dde3');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(4, 4, 504, 104);

  // Dark outer frame
  ctx.strokeStyle = '#1f2329';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 106);

  // Turkish EU-style blue left band
  ctx.fillStyle = '#0f3f96';
  ctx.fillRect(6, 6, 54, 100);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 28px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TR', 33, 74);

  // Plate characters: 41 KRF 34 (Kocaeli Körfez)
  ctx.fillStyle = '#16191e';
  ctx.font = '800 68px "JetBrains Mono", "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('41 KRF 34', 284, 59);

  // Mounting bolts
  ctx.fillStyle = '#b4bcc6';
  ctx.beginPath();
  ctx.arc(76, 20, 4, 0, Math.PI * 2);
  ctx.arc(492, 20, 4, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createHeadlightBeamTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(255, 240, 202, 0.52)');
  grad.addColorStop(0.28, 'rgba(255, 232, 186, 0.24)');
  grad.addColorStop(0.68, 'rgba(255, 224, 168, 0.06)');
  grad.addColorStop(1.0, 'rgba(255, 220, 160, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function extractColliderPolygon(collider) {
  if (!collider) return null;
  if (Array.isArray(collider) && collider.length >= 3) {
    return { outer: collider, holes: [] };
  }
  const outer = collider.outer || collider.polygon || collider.points || collider.ring;
  if (!Array.isArray(outer) || outer.length < 3) return null;
  const holes = Array.isArray(collider.holes) ? collider.holes : [];
  return { outer, holes, raw: collider };
}

function buildSpatialGrid(buildingColliders) {
  const grid = new Map();
  const items = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  const list = Array.isArray(buildingColliders) ? buildingColliders : [];
  for (let i = 0; i < list.length; i++) {
    const parsed = extractColliderPolygon(list[i]);
    if (!parsed) continue;
    const { outer, holes } = parsed;

    let bMinX = Infinity;
    let bMaxX = -Infinity;
    let bMinZ = Infinity;
    let bMaxZ = -Infinity;
    for (let j = 0; j < outer.length; j++) {
      const p = outer[j];
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) continue;
      if (p.x < bMinX) bMinX = p.x;
      if (p.x > bMaxX) bMaxX = p.x;
      if (p.z < bMinZ) bMinZ = p.z;
      if (p.z > bMaxZ) bMaxZ = p.z;
    }
    if (!Number.isFinite(bMinX)) continue;

    if (bMinX < minX) minX = bMinX;
    if (bMaxX > maxX) maxX = bMaxX;
    if (bMinZ < minZ) minZ = bMinZ;
    if (bMaxZ > maxZ) maxZ = bMaxZ;

    const item = {
      id: items.length,
      outer,
      holes,
      minX: bMinX,
      maxX: bMaxX,
      minZ: bMinZ,
      maxZ: bMaxZ,
    };
    items.push(item);

    const cx0 = Math.floor((bMinX - PROBE_RADIUS) / COLLIDER_CELL_SIZE);
    const cx1 = Math.floor((bMaxX + PROBE_RADIUS) / COLLIDER_CELL_SIZE);
    const cz0 = Math.floor((bMinZ - PROBE_RADIUS) / COLLIDER_CELL_SIZE);
    const cz1 = Math.floor((bMaxZ + PROBE_RADIUS) / COLLIDER_CELL_SIZE);

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const key = `${cx},${cz}`;
        let bucket = grid.get(key);
        if (!bucket) {
          bucket = [];
          grid.set(key, bucket);
        }
        bucket.push(item);
      }
    }
  }

  return {
    grid,
    items,
    bounds: Number.isFinite(minX)
      ? { minX, maxX, minZ, maxZ }
      : { minX: -1500, maxX: 1500, minZ: -1500, maxZ: 1500 },
  };
}

function closestPointOnSegment2D(px, pz, ax, az, bx, bz) {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz;
  if (lenSq < 1e-8) return { x: ax, z: az, distSq: (px - ax) ** 2 + (pz - az) ** 2 };
  let t = ((px - ax) * abx + (pz - az) * abz) / lenSq;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const cx = ax + abx * t;
  const cz = az + abz * t;
  const dx = px - cx;
  const dz = pz - cz;
  return { x: cx, z: cz, distSq: dx * dx + dz * dz };
}

function testCirclePolygon(px, pz, radius, poly) {
  const n = poly.length;
  if (n < 3) return null;

  let bestDistSq = Infinity;
  let bestCx = 0;
  let bestCz = 0;

  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const res = closestPointOnSegment2D(px, pz, a.x, a.z, b.x, b.z);
    if (res.distSq < bestDistSq) {
      bestDistSq = res.distSq;
      bestCx = res.x;
      bestCz = res.z;
    }
  }

  const inside = pointInPolygon(px, pz, poly);
  const rSq = radius * radius;
  if (!inside && bestDistSq >= rSq) return null;

  const dist = Math.sqrt(bestDistSq);
  let nx = 0;
  let nz = -1;
  if (dist > 1e-5) {
    if (inside) {
      // Point is inside polygon: push toward nearest edge outward
      nx = (bestCx - px) / dist;
      nz = (bestCz - pz) / dist;
    } else {
      // Point is outside polygon: push away from nearest edge
      nx = (px - bestCx) / dist;
      nz = (pz - bestCz) / dist;
    }
  }

  const penetration = inside ? dist + radius : radius - dist;
  return { nx, nz, penetration, inside };
}

function normalizeRoadResult(res) {
  if (!res) return null;
  const x = res.x ?? res.closestPoint?.x ?? res.point?.x ?? res.position?.x;
  const z = res.z ?? res.closestPoint?.z ?? res.point?.z ?? res.position?.z;
  if (!Number.isFinite(x) || !Number.isFinite(z)) return null;

  let heading = res.heading;
  if (!Number.isFinite(heading)) {
    const tx = res.tangent?.x ?? res.dir?.x ?? res.direction?.x ?? res.segment?.dirX;
    const tz = res.tangent?.z ?? res.dir?.z ?? res.direction?.z ?? res.segment?.dirZ;
    if (Number.isFinite(tx) && Number.isFinite(tz) && (Math.abs(tx) > 1e-4 || Math.abs(tz) > 1e-4)) {
      heading = Math.atan2(tx, -tz);
    } else {
      heading = 0;
    }
  }

  const name = res.name || res.roadName || res.streetName || res.segment?.name || res.road?.name || '';
  const height = Number.isFinite(res.height)
    ? res.height
    : Number.isFinite(res.roadY)
      ? res.roadY
      : Number.isFinite(res.segment?.layer)
        ? res.segment.layer
        : undefined;
  return { x, z, heading, name, height };
}

function computeGear(speed) {
  const kmh = Math.abs(speed) * 3.6;
  if (speed < -0.6) return 'R';
  if (kmh < 2.2) return 'N';
  if (kmh < 22) return '1';
  if (kmh < 42) return '2';
  if (kmh < 64) return '3';
  if (kmh < 86) return '4';
  return '5';
}

function createWheelAssembly(materials, disposables, isFront) {
  const steerPivot = new THREE.Group();
  const spinGroup = new THREE.Group();
  steerPivot.add(spinGroup);

  // Tire (cylinder axis along X)
  const tireGeo = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, WHEEL_WIDTH, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, materials.tire);
  tire.castShadow = true;
  tire.receiveShadow = true;
  spinGroup.add(tire);
  disposables.geometries.push(tireGeo);

  // Sidewall shoulder rings for sculpted tire profile
  const shoulderGeo = new THREE.TorusGeometry(WHEEL_RADIUS - 0.045, 0.048, 8, 24);
  shoulderGeo.rotateY(Math.PI / 2);
  for (const side of [-1, 1]) {
    const sh = new THREE.Mesh(shoulderGeo, materials.tire);
    sh.position.x = side * (WHEEL_WIDTH * 0.5 - 0.025);
    spinGroup.add(sh);
  }
  disposables.geometries.push(shoulderGeo);

  // Alloy rim barrel
  const rimRadius = WHEEL_RADIUS * 0.67;
  const rimGeo = new THREE.CylinderGeometry(rimRadius, rimRadius, WHEEL_WIDTH + 0.012, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, materials.darkAlloy);
  spinGroup.add(rim);
  disposables.geometries.push(rimGeo);

  // Outer alloy lip ring
  const lipGeo = new THREE.TorusGeometry(rimRadius, 0.019, 8, 24);
  lipGeo.rotateY(Math.PI / 2);
  for (const side of [-1, 1]) {
    const lip = new THREE.Mesh(lipGeo, materials.alloy);
    lip.position.x = side * (WHEEL_WIDTH * 0.5 + 0.004);
    spinGroup.add(lip);
  }
  disposables.geometries.push(lipGeo);

  // Brake disc visible behind spokes
  const discGeo = new THREE.CylinderGeometry(rimRadius * 0.78, rimRadius * 0.78, 0.04, 16);
  discGeo.rotateZ(Math.PI / 2);
  const disc = new THREE.Mesh(discGeo, materials.brakeDisc);
  disc.position.x = 0;
  spinGroup.add(disc);
  disposables.geometries.push(discGeo);

  // 5-spoke sculpted alloy design (both faces so either side reads crisply)
  const spokeGeo = new THREE.BoxGeometry(0.026, rimRadius * 0.88, 0.042);
  const hubGeo = new THREE.CylinderGeometry(0.056, 0.062, WHEEL_WIDTH + 0.032, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, materials.alloy);
  spinGroup.add(hub);
  disposables.geometries.push(spokeGeo, hubGeo);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, materials.alloy);
      spoke.position.set(
        side * (WHEEL_WIDTH * 0.5 - 0.004),
        Math.cos(angle) * (rimRadius * 0.45),
        Math.sin(angle) * (rimRadius * 0.45)
      );
      spoke.rotation.x = angle;
      spinGroup.add(spoke);
    }
  }

  // Subtle crimson brake caliper hint (non-spinning, mounted on steerPivot)
  const caliperGeo = new THREE.BoxGeometry(0.09, 0.14, 0.08);
  const caliper = new THREE.Mesh(caliperGeo, materials.caliper);
  caliper.position.set(0, 0.05, isFront ? 0.14 : -0.14);
  steerPivot.add(caliper);
  disposables.geometries.push(caliperGeo);

  return { steerPivot, spinGroup };
}

function buildSedanMesh(disposables) {
  const carRoot = new THREE.Group();
  carRoot.name = 'haci-osman-sedan';

  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'sedan-body';
  carRoot.add(bodyGroup);

  const plateTex = createLicensePlateTexture();
  const beamTex = createHeadlightBeamTexture();
  disposables.textures.push(plateTex, beamTex);

  const materials = {
    paint: new THREE.MeshPhysicalMaterial({
      color: 0x8f282a,
      metalness: 0.58,
      roughness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.05,
    }),
    darkTrim: new THREE.MeshStandardMaterial({
      color: 0x181a1f,
      metalness: 0.24,
      roughness: 0.62,
    }),
    grille: new THREE.MeshStandardMaterial({
      color: 0x111216,
      metalness: 0.38,
      roughness: 0.52,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xd9dde4,
      metalness: 0.90,
      roughness: 0.20,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x101822,
      metalness: 0.48,
      roughness: 0.10,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      envMapIntensity: 1.15,
    }),
    interior: new THREE.MeshStandardMaterial({
      color: 0x1c181a,
      metalness: 0.1,
      roughness: 0.9,
    }),
    tire: new THREE.MeshStandardMaterial({
      color: 0x17181b,
      metalness: 0.05,
      roughness: 0.92,
    }),
    alloy: new THREE.MeshStandardMaterial({
      color: 0xcfd5de,
      metalness: 0.88,
      roughness: 0.22,
    }),
    darkAlloy: new THREE.MeshStandardMaterial({
      color: 0x22262e,
      metalness: 0.7,
      roughness: 0.35,
    }),
    brakeDisc: new THREE.MeshStandardMaterial({
      color: 0x6f757e,
      metalness: 0.8,
      roughness: 0.38,
    }),
    caliper: new THREE.MeshStandardMaterial({
      color: 0xb22825,
      metalness: 0.5,
      roughness: 0.35,
    }),
    headlight: new THREE.MeshStandardMaterial({
      color: 0xfff8e6,
      emissive: 0xfff1cc,
      emissiveIntensity: 2.8,
      roughness: 0.12,
      metalness: 0.1,
    }),
    drl: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff4d8,
      emissiveIntensity: 2.1,
      roughness: 0.15,
    }),
    taillight: new THREE.MeshStandardMaterial({
      color: 0x7c1014,
      emissive: 0xff2222,
      emissiveIntensity: 0.7,
      roughness: 0.16,
      metalness: 0.2,
    }),
    reverseLight: new THREE.MeshStandardMaterial({
      color: 0xd9dce0,
      emissive: 0xffffff,
      emissiveIntensity: 0.0,
      roughness: 0.18,
    }),
    plate: new THREE.MeshStandardMaterial({
      map: plateTex,
      roughness: 0.42,
      metalness: 0.12,
    }),
    beamCone: new THREE.MeshBasicMaterial({
      map: beamTex,
      color: 0xffefc9,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  };
  disposables.materials.push(...Object.values(materials));

  const addBox = (w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = true) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    bodyGroup.add(mesh);
    disposables.geometries.push(geo);
    return mesh;
  };

  // Helper: lofted automotive shell ordered from front (-Z) to rear (+Z)
  const buildHeroLofted = (stations, useRoof = false) => {
    const rings = [];
    for (let i = 0; i < stations.length; i++) {
      const s = stations[i];
      const topY = useRoof && s.yRoof !== undefined ? s.yRoof : s.yBelt;
      const topHW = useRoof && s.hwRoof !== undefined ? s.hwRoof : s.hwBelt * 0.92;
      const midY = s.yBot + (s.yBelt - s.yBot) * 0.48;
      const crownY = topY + (useRoof ? 0.028 : 0.018);
      rings.push([
        [0, crownY, s.z],
        [topHW, topY, s.z],
        [s.hwBelt, s.yBelt, s.z],
        [s.hwFlare, midY, s.z],
        [s.hwSill, s.yBot, s.z],
        [0, s.yBot - 0.016, s.z],
        [-s.hwSill, s.yBot, s.z],
        [-s.hwFlare, midY, s.z],
        [-s.hwBelt, s.yBelt, s.z],
        [-topHW, topY, s.z],
      ]);
    }
    const pos = [];
    const pushTri = (a, b, c) => pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    const rl = rings[0].length;
    for (let i = 0; i < rings.length - 1; i++) {
      const r0 = rings[i];
      const r1 = rings[i + 1];
      for (let j = 0; j < rl; j++) {
        const jn = (j + 1) % rl;
        pushTri(r0[j], r1[j], r1[jn]);
        pushTri(r0[j], r1[jn], r0[jn]);
      }
    }
    const s0 = stations[0];
    const c0 = [0, (s0.yBot + (useRoof && s0.yRoof ? s0.yRoof : s0.yBelt)) * 0.5, s0.z - 0.02];
    for (let j = 0; j < rl; j++) pushTri(c0, rings[0][j], rings[0][(j + 1) % rl]);
    const sL = stations[stations.length - 1];
    const cL = [0, (sL.yBot + (useRoof && sL.yRoof ? sL.yRoof : sL.yBelt)) * 0.5, sL.z + 0.02];
    for (let j = 0; j < rl; j++) pushTri(cL, rings[rings.length - 1][(j + 1) % rl], rings[rings.length - 1][j]);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    disposables.geometries.push(geo);
    return geo;
  };

  // Sculpted tapered lower body hull (muscular rear haunches, tucked front nose & tail)
  const lowerStations = [
    { z: -2.24, hwSill: 0.62, hwFlare: 0.69, hwBelt: 0.62, yBot: 0.28, yBelt: 0.56 },
    { z: -2.08, hwSill: 0.77, hwFlare: 0.85, hwBelt: 0.78, yBot: 0.25, yBelt: 0.72 },
    { z: -1.62, hwSill: 0.85, hwFlare: 0.93, hwBelt: 0.86, yBot: 0.24, yBelt: 0.86 },
    { z: -0.92, hwSill: 0.86, hwFlare: 0.94, hwBelt: 0.88, yBot: 0.23, yBelt: 0.94 },
    { z: 0.55, hwSill: 0.86, hwFlare: 0.94, hwBelt: 0.89, yBot: 0.23, yBelt: 0.95 },
    { z: 1.38, hwSill: 0.87, hwFlare: 0.96, hwBelt: 0.89, yBot: 0.24, yBelt: 0.97 },
    { z: 1.98, hwSill: 0.82, hwFlare: 0.89, hwBelt: 0.82, yBot: 0.26, yBelt: 0.94 },
    { z: 2.22, hwSill: 0.68, hwFlare: 0.76, hwBelt: 0.69, yBot: 0.29, yBelt: 0.86 },
  ];
  const lowerMesh = new THREE.Mesh(buildHeroLofted(lowerStations, false), materials.paint);
  lowerMesh.castShadow = true;
  lowerMesh.receiveShadow = true;
  bodyGroup.add(lowerMesh);

  // Hood sculpted power creases
  for (const side of [-1, 1]) {
    addBox(0.14, 0.03, 1.08, materials.paint, side * 0.36, 0.88, -1.50, 0.13, side * 0.06, 0);
  }
  addBox(0.62, 0.032, 1.12, materials.paint, 0, 0.885, -1.48, 0.13);

  // Dark aerodynamic undertray & sculpted side skirts
  addBox(CAR_WIDTH - 0.26, 0.08, CAR_LENGTH - 0.52, materials.darkTrim, 0, 0.23, 0, 0, 0, 0, false);

  for (const side of [-1, 1]) {
    addBox(0.08, 0.085, 2.05, materials.darkTrim, side * (CAR_WIDTH * 0.5 - 0.03), 0.26, 0);
    // Brushed alloy lower door trim line
    addBox(0.024, 0.02, 1.88, materials.chrome, side * (CAR_WIDTH * 0.5 - 0.004), 0.34, 0, 0, 0, 0, false);

    // Recessed wheel arch liners + muscular painted arch lips
    for (const az of [FRONT_AXLE_Z, REAR_AXLE_Z]) {
      const linerGeo = new THREE.CylinderGeometry(WHEEL_RADIUS + 0.072, WHEEL_RADIUS + 0.072, 0.30, 20, 1, false, 0, Math.PI);
      linerGeo.rotateZ(Math.PI / 2);
      const liner = new THREE.Mesh(linerGeo, materials.grille);
      liner.position.set(side * (HALF_TRACK - 0.06), WHEEL_RADIUS + 0.01, az);
      bodyGroup.add(liner);
      disposables.geometries.push(linerGeo);

      const flareGeo = new THREE.TorusGeometry(WHEEL_RADIUS + 0.076, 0.030, 8, 20, Math.PI);
      flareGeo.rotateY(Math.PI / 2);
      const flare = new THREE.Mesh(flareGeo, materials.paint);
      flare.position.set(side * (CAR_WIDTH * 0.5 - 0.015), WHEEL_RADIUS + 0.01, az);
      bodyGroup.add(flare);
      disposables.geometries.push(flareGeo);
    }
  }

  // Cockpit interior visible through tinted glass (dashboard cowl, steering wheel, center console, seats)
  addBox(1.26, 0.24, 0.42, materials.interior, 0, 0.99, -0.58, 0, 0, 0, false); // dash
  addBox(0.24, 0.14, 0.05, materials.darkAlloy, 0, 1.13, -0.50, -0.15, 0, 0, false); // central display
  const wheelRimGeo = new THREE.TorusGeometry(0.14, 0.022, 8, 18);
  const steerWheel = new THREE.Mesh(wheelRimGeo, materials.darkTrim);
  steerWheel.position.set(-0.34, 1.07, -0.34);
  steerWheel.rotation.x = 0.38;
  bodyGroup.add(steerWheel);
  disposables.geometries.push(wheelRimGeo);
  for (const sx of [-0.34, 0.34]) {
    addBox(0.42, 0.38, 0.16, materials.interior, sx, 1.08, 0.24, -0.18, 0, 0, false); // seatback
    addBox(0.22, 0.16, 0.10, materials.interior, sx, 1.29, 0.28, -0.10, 0, 0, false); // headrest
  }
  addBox(1.18, 0.26, 0.34, materials.interior, 0, 1.05, 0.88, -0.22, 0, 0, false); // rear seatbacks

  // Smooth tapered greenhouse glazing (22° tumblehome inward lean from beltline to roof)
  const glassStations = [
    { z: -1.10, hwSill: 0.78, hwFlare: 0.77, hwBelt: 0.75, hwRoof: 0.62, yBot: 0.90, yBelt: 0.94, yRoof: 0.97 },
    { z: -0.44, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.79, hwRoof: 0.64, yBot: 0.92, yBelt: 1.00, yRoof: 1.38 },
    { z: 0.56, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.79, hwRoof: 0.64, yBot: 0.92, yBelt: 1.00, yRoof: 1.38 },
    { z: 1.48, hwSill: 0.78, hwFlare: 0.77, hwBelt: 0.75, hwRoof: 0.61, yBot: 0.93, yBelt: 0.96, yRoof: 1.00 },
  ];
  const cabinGlassMesh = new THREE.Mesh(buildHeroLofted(glassStations, true), materials.glass);
  bodyGroup.add(cabinGlassMesh);

  // Painted roof panel (sculpted flush over greenhouse)
  const roofStations = [
    { z: -0.46, hwSill: 0.66, hwFlare: 0.66, hwBelt: 0.66, hwRoof: 0.62, yBot: 1.365, yBelt: 1.38, yRoof: 1.415 },
    { z: 0.06, hwSill: 0.665, hwFlare: 0.665, hwBelt: 0.665, hwRoof: 0.63, yBot: 1.375, yBelt: 1.39, yRoof: 1.425 },
    { z: 0.58, hwSill: 0.655, hwFlare: 0.655, hwBelt: 0.655, hwRoof: 0.62, yBot: 1.365, yBelt: 1.38, yRoof: 1.412 },
  ];
  const roofMesh = new THREE.Mesh(buildHeroLofted(roofStations, true), materials.paint);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  bodyGroup.add(roofMesh);

  // Exact endpoint-to-endpoint strut helper so pillars never poke above roof or twist
  const addStrut = (ax, ay, az, bx, by, bz, w, h, mat, cast = true) => {
    const pA = new THREE.Vector3(ax, ay, az);
    const pB = new THREE.Vector3(bx, by, bz);
    const len = pA.distanceTo(pB);
    const geo = new THREE.BoxGeometry(w, h, len);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pA).add(pB).multiplyScalar(0.5);
    mesh.lookAt(pB);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    bodyGroup.add(mesh);
    disposables.geometries.push(geo);
    return mesh;
  };

  // Painted A-pillars, C-pillars, cantrails, gloss black B-pillars, chrome beltline & mirrors
  for (const side of [-1, 1]) {
    // Sleek A-pillar framing windshield edge
    addStrut(side * 0.74, 0.94, -1.08, side * 0.625, 1.385, -0.44, 0.072, 0.068, materials.paint);
    // Muscular fastback C-pillar framing rear glass cleanly to trunk deck
    addStrut(side * 0.625, 1.385, 0.56, side * 0.75, 0.96, 1.46, 0.115, 0.072, materials.paint);
    // Upper painted roof rail connecting A-pillar to C-pillar
    addStrut(side * 0.635, 1.385, -0.45, side * 0.635, 1.385, 0.57, 0.065, 0.055, materials.paint);
    // Gloss black B-pillar divider flush with side window tumblehome
    addStrut(side * 0.785, 0.98, 0.10, side * 0.64, 1.375, 0.10, 0.042, 0.11, materials.darkTrim, false);
    // Chrome lower window beltline accent
    addBox(0.025, 0.022, 1.98, materials.chrome, side * 0.79, 0.96, 0.20, 0, 0, 0, false);

    // Aerodynamic wing mirrors
    addBox(0.11, 0.038, 0.055, materials.darkTrim, side * 0.85, 0.97, -0.60, 0, 0, 0, false);
    addBox(0.18, 0.088, 0.11, materials.paint, side * 0.96, 1.00, -0.58, 0, side * -0.12, 0);
    addBox(0.03, 0.068, 0.08, materials.chrome, side * 0.96, 1.00, -0.525, 0, 0, 0, false);

    // Flush door handles + crisp vertical door shut-line seams
    addBox(0.032, 0.028, 0.17, materials.chrome, side * (CAR_WIDTH * 0.5 - 0.015), 0.84, -0.18, 0, 0, 0, false);
    addBox(0.032, 0.028, 0.17, materials.chrome, side * (CAR_WIDTH * 0.5 - 0.015), 0.86, 0.68, 0, 0, 0, false);
    addBox(0.016, 0.56, 0.018, materials.darkTrim, side * (CAR_WIDTH * 0.5 - 0.01), 0.62, -0.68, 0, 0, 0, false);
    addBox(0.016, 0.58, 0.018, materials.darkTrim, side * (CAR_WIDTH * 0.5 - 0.01), 0.63, 0.12, 0, 0, 0, false);
    addBox(0.016, 0.48, 0.018, materials.darkTrim, side * (CAR_WIDTH * 0.5 - 0.01), 0.68, 0.96, 0, 0, 0, false);
    // Subtle sculpted side character crease along doors
    addBox(0.020, 0.018, 1.94, materials.darkTrim, side * (CAR_WIDTH * 0.5 - 0.008), 0.66, 0.08, 0, 0, 0, false);
  }

  // Roof shark-fin antenna
  const finGeo = new THREE.ConeGeometry(0.04, 0.13, 4);
  finGeo.scale(0.55, 1.0, 2.0);
  finGeo.rotateX(-0.28);
  const fin = new THREE.Mesh(finGeo, materials.darkTrim);
  fin.position.set(0, 1.48, 0.42);
  bodyGroup.add(fin);
  disposables.geometries.push(finGeo);

  // Subtle integrated trunk ducktail lip spoiler
  addBox(1.32, 0.038, 0.14, materials.paint, 0, 0.97, 2.06, -0.22);

  // Front fascia: sculpted honeycomb grille with chrome surround + emblem + lower air dam
  addBox(0.92, 0.21, 0.08, materials.grille, 0, 0.55, -2.23, 0.08, 0, 0, false);
  addBox(0.96, 0.026, 0.09, materials.chrome, 0, 0.65, -2.225, 0, 0, 0, false);
  addBox(0.94, 0.026, 0.09, materials.chrome, 0, 0.45, -2.24, 0, 0, 0, false);
  const emblemGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.025, 16);
  emblemGeo.rotateX(Math.PI / 2);
  const emblem = new THREE.Mesh(emblemGeo, materials.chrome);
  emblem.position.set(0, 0.56, -2.27);
  bodyGroup.add(emblem);
  disposables.geometries.push(emblemGeo);

  // Front lower splitter & side air curtains
  addBox(1.56, 0.06, 0.16, materials.darkTrim, 0, 0.26, -2.20);
  addBox(0.96, 0.08, 0.08, materials.grille, 0, 0.34, -2.23, 0, 0, 0, false);
  for (const side of [-1, 1]) {
    addBox(0.24, 0.13, 0.09, materials.grille, side * 0.62, 0.39, -2.16, 0, side * -0.24, 0, false);
  }

  // Rear fascia: recessed plate pocket, finned diffuser & dual chrome exhaust tips
  addBox(1.48, 0.14, 0.14, materials.darkTrim, 0, 0.31, 2.20);
  for (const fx of [-0.36, -0.12, 0.12, 0.36]) {
    addBox(0.028, 0.11, 0.16, materials.darkTrim, fx, 0.30, 2.22, 0, 0, 0, false);
  }
  for (const side of [-1, 1]) {
    const exhaustGeo = new THREE.CylinderGeometry(0.044, 0.048, 0.12, 14);
    exhaustGeo.rotateX(Math.PI / 2);
    const exhaust = new THREE.Mesh(exhaustGeo, materials.chrome);
    exhaust.position.set(side * 0.54, 0.29, 2.25);
    bodyGroup.add(exhaust);
    disposables.geometries.push(exhaustGeo);
    // Rear bumper red reflector strips
    addBox(0.24, 0.024, 0.06, materials.taillight, side * 0.56, 0.42, 2.205, 0, side * 0.16, 0, false);
  }

  // Turkish License Plates (41 KRF 34) - Front & Rear
  const frontPlateGeo = new THREE.PlaneGeometry(0.52, 0.114);
  const frontPlate = new THREE.Mesh(frontPlateGeo, materials.plate);
  frontPlate.position.set(0, 0.40, -2.278);
  frontPlate.rotation.y = Math.PI;
  bodyGroup.add(frontPlate);

  const rearPlate = new THREE.Mesh(frontPlateGeo, materials.plate);
  rearPlate.position.set(0, 0.58, 2.245);
  bodyGroup.add(rearPlate);
  disposables.geometries.push(frontPlateGeo);

  // Recessed LED Headlight clusters + signature DRL strips
  for (const side of [-1, 1]) {
    addBox(0.32, 0.095, 0.11, materials.grille, side * 0.60, 0.64, -2.14, 0.06, side * -0.26, 0, false);
    addBox(0.28, 0.075, 0.11, materials.headlight, side * 0.60, 0.645, -2.155, 0.06, side * -0.26, 0, false);
    addBox(0.31, 0.022, 0.115, materials.drl, side * 0.59, 0.59, -2.165, 0.06, side * -0.26, 0, false);
  }

  // Wrap-around ruby LED taillight bar + sculpted side clusters + reverse lamps
  addBox(1.38, 0.036, 0.08, materials.taillight, 0, 0.81, 2.205, 0, 0, 0, false);
  addBox(0.14, 0.05, 0.06, materials.chrome, 0, 0.87, 2.21, 0, 0, 0, false); // trunk emblem
  for (const side of [-1, 1]) {
    addBox(0.34, 0.095, 0.10, materials.taillight, side * 0.59, 0.805, 2.185, 0, side * 0.24, 0, false);
    addBox(0.15, 0.028, 0.085, materials.reverseLight, side * 0.52, 0.74, 2.195, 0, side * 0.18, 0, false);
  }

  // Dual real SpotLights attached to front bumper pointing forward-downward
  const headlights = [];
  for (const side of [-1, 1]) {
    const spot = new THREE.SpotLight(0xfff0d0, 42, 58, Math.PI / 4.8, 0.68, 1.45);
    spot.position.set(side * 0.62, 0.66, -2.28);
    spot.castShadow = false;
    const target = new THREE.Object3D();
    target.position.set(side * 0.45, -0.35, -18.0);
    bodyGroup.add(spot);
    bodyGroup.add(target);
    spot.target = target;
    headlights.push({ spot, target });

    // Soft additive volumetric headlight cone pointing along -Z (forward)
    const coneLength = 12.5;
    const coneGeo = new THREE.ConeGeometry(2.35, coneLength, 18, 1, true);
    // Open cone base at -Y; rotateX(+PI/2) sends -Y to -Z (forward!)
    coneGeo.translate(0, -coneLength * 0.5, 0);
    coneGeo.rotateX(Math.PI / 2);
    const cone = new THREE.Mesh(coneGeo, materials.beamCone);
    cone.position.set(side * 0.62, 0.62, -2.28);
    cone.rotation.x = -0.09; // negative X pitch tilts local -Z slightly downward toward asphalt
    cone.rotation.y = side * -0.04;
    cone.renderOrder = 4;
    bodyGroup.add(cone);
    disposables.geometries.push(coneGeo);
  }

  // 4 Wheels (mounted directly to carRoot so suspension pitch/roll leaves tires grounded)
  const wheelCoords = [
    { x: -HALF_TRACK, z: FRONT_AXLE_Z, front: true },
    { x: HALF_TRACK, z: FRONT_AXLE_Z, front: true },
    { x: -HALF_TRACK, z: REAR_AXLE_Z, front: false },
    { x: HALF_TRACK, z: REAR_AXLE_Z, front: false },
  ];

  const wheels = wheelCoords.map(({ x, z, front }) => {
    const w = createWheelAssembly(materials, disposables, front);
    w.steerPivot.position.set(x, WHEEL_RADIUS, z);
    carRoot.add(w.steerPivot);
    return { ...w, front };
  });

  return {
    carRoot,
    bodyGroup,
    wheels,
    headlights,
    taillightMat: materials.taillight,
    reverseLightMat: materials.reverseLight,
  };
}

export function createCar({
  scene,
  camera,
  domElement,
  mapData,
  buildingColliders = [],
  spawnPos = null,
  terrain = null,
}) {
  const disposables = {
    geometries: [],
    materials: [],
    textures: [],
  };

  const { carRoot, bodyGroup, wheels, taillightMat, reverseLightMat } =
    buildSedanMesh(disposables);
  scene.add(carRoot);

  const colliderIndex = buildSpatialGrid(buildingColliders);

  // Soft world boundary padding beyond buildings/map bounds
  const rawBounds = mapData?.bounds || colliderIndex.bounds;
  const WORLD_PAD = 240;
  const worldBounds = {
    minX: (rawBounds?.minX ?? -1500) - WORLD_PAD,
    maxX: (rawBounds?.maxX ?? 1500) + WORLD_PAD,
    minZ: (rawBounds?.minZ ?? -1500) - WORLD_PAD,
    maxZ: (rawBounds?.maxZ ?? 1500) + WORLD_PAD,
  };

  // Resolve initial spawn pose
  const initialRoad = spawnPos
    ? normalizeRoadResult(spawnPos)
    : normalizeRoadResult(mapData?.getNearestRoad?.(0, 0));

  const startX = initialRoad?.x ?? 0;
  const startZ = initialRoad?.z ?? 0;
  const startHeading = initialRoad?.heading ?? 0;
  const sampleRoadHeight = (x, z, refY = null) => {
    const h = mapData?.getRoadHeightAt?.(x, z, refY);
    return Number.isFinite(h) ? h : LAYERS.roadLocal;
  };
  const startY = Number.isFinite(mapData?.getRoadHeightAt?.(startX, startZ))
    ? sampleRoadHeight(startX, startZ)
    : (initialRoad?.height ?? LAYERS.roadLocal);

  const _slopeNormal = new THREE.Vector3(0, 1, 0);
  function computeTerrainSlope(x, z, heading) {
    if (!terrain?.loaded) return { pitch: 0, roll: 0 };
    terrain.getTerrainNormal(x, z, _slopeNormal);
    const nfx = Math.sin(heading);
    const nfz = -Math.cos(heading);
    const nrx = Math.cos(heading);
    const nrz = Math.sin(heading);
    const fwdDot = _slopeNormal.x * nfx + _slopeNormal.z * nfz;
    const rightDot = _slopeNormal.x * nrx + _slopeNormal.z * nrz;
    // Uphill along local -Z means normal tilts backward (fwdDot < 0); positive rotation.x pitches nose UP
    const pitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(-fwdDot, -0.45, 0.45)), -0.32, 0.32);
    const roll = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(-rightDot, -0.45, 0.45)), -0.25, 0.25);
    return { pitch, roll };
  }
  const initSlope = computeTerrainSlope(startX, startZ, startHeading);

  const state = {
    x: startX,
    y: startY,
    z: startZ,
    heading: startHeading,
    vx: 0,
    vz: 0,
    speed: 0,
    speedKmh: 0,
    steerAngle: 0,
    wheelSpin: 0,
    gear: 'N',
    braking: false,
    handbraking: false,
    reversing: false,
    colliding: false,
    streetName: initialRoad?.name || '',
    cameraMode: 0,
    pitch: 0,
    roll: 0,
    bodyBounce: 0,
    accelSmoothed: 0,
    latAccelSmoothed: 0,
    vibPhase: 0,
    terrainPitch: initSlope.pitch,
    terrainRoll: initSlope.roll,
  };

  // Camera & OrbitControls setup
  const orbitControls = domElement ? new OrbitControls(camera, domElement) : null;
  if (orbitControls) {
    orbitControls.enabled = false;
    orbitControls.enableDamping = true;
    orbitControls.dampingFactor = 0.08;
    orbitControls.maxPolarAngle = Math.PI * 0.485;
    orbitControls.minDistance = 6;
    orbitControls.maxDistance = 420;
  }

  const camPos = new THREE.Vector3(
    startX - Math.sin(startHeading) * 9,
    startY + 4.2,
    startZ + Math.cos(startHeading) * 9
  );
  const camTarget = new THREE.Vector3(startX, startY + 1.2, startZ);
  camera.position.copy(camPos);
  camera.lookAt(camTarget);

  const desiredCamPos = new THREE.Vector3();
  const desiredCamTarget = new THREE.Vector3();
  let lastCameraMode = 0;

  // Collision deduplication scratch set
  const checkedIds = new Set();

  function applyWorldTransform() {
    carRoot.position.set(state.x, state.y, state.z);
    carRoot.rotation.order = 'YXZ';
    // In Three.js (+Y up), local -Z points to (-sin(rotY), 0, -cos(rotY)).
    // Setting rotY = -heading aligns local -Z with (sin(heading), 0, -cos(heading)).
    carRoot.rotation.y = -state.heading;
    carRoot.rotation.x = state.terrainPitch || 0;
    carRoot.rotation.z = state.terrainRoll || 0;

    bodyGroup.rotation.x = state.pitch;
    bodyGroup.rotation.z = state.roll;
    bodyGroup.position.y = state.bodyBounce;

    for (let i = 0; i < wheels.length; i++) {
      const w = wheels[i];
      if (w.front) {
        w.steerPivot.rotation.y = -state.steerAngle;
      }
      w.spinGroup.rotation.x = state.wheelSpin;
    }
  }

  function resolveCollisions() {
    const fx = Math.sin(state.heading);
    const fz = -Math.cos(state.heading);
    let hitAny = false;

    // 2 light relaxation iterations handle corners smoothly
    for (let iter = 0; iter < 2; iter++) {
      checkedIds.clear();
      let pushX = 0;
      let pushZ = 0;
      let maxPen = 0;
      let bestNx = 0;
      let bestNz = 0;

      for (let p = 0; p < PROBE_OFFSETS.length; p++) {
        checkedIds.clear();
        const offset = PROBE_OFFSETS[p];
        const px = state.x + fx * offset;
        const pz = state.z + fz * offset;

        const cx = Math.floor(px / COLLIDER_CELL_SIZE);
        const cz = Math.floor(pz / COLLIDER_CELL_SIZE);

        for (let dx = -1; dx <= 1; dx++) {
          for (let dz = -1; dz <= 1; dz++) {
            const bucket = colliderIndex.grid.get(`${cx + dx},${cz + dz}`);
            if (!bucket) continue;

            for (let k = 0; k < bucket.length; k++) {
              const item = bucket[k];
              if (checkedIds.has(item.id)) continue;
              checkedIds.add(item.id);
              if (
                px + PROBE_RADIUS < item.minX ||
                px - PROBE_RADIUS > item.maxX ||
                pz + PROBE_RADIUS < item.minZ ||
                pz - PROBE_RADIUS > item.maxZ
              ) {
                continue;
              }
              const hit = testCirclePolygon(px, pz, PROBE_RADIUS, item.outer);
              if (!hit) continue;

              // Respect building courtyard holes if strictly inside a hole
              if (hit.inside && item.holes.length > 0) {
                let inHole = false;
                for (let h = 0; h < item.holes.length; h++) {
                  if (pointInPolygon(px, pz, item.holes[h])) {
                    inHole = true;
                    break;
                  }
                }
                if (inHole) continue;
              }

              if (hit.penetration > maxPen) {
                maxPen = hit.penetration;
                bestNx = hit.nx;
                bestNz = hit.nz;
              }
              pushX += hit.nx * hit.penetration;
              pushZ += hit.nz * hit.penetration;
              hitAny = true;
            }
          }
        }
      }

      if (maxPen > 0) {
        // Push out along combined dominant normal clamped to max penetration
        const len = Math.hypot(pushX, pushZ);
        const nx = len > 1e-5 ? pushX / len : bestNx;
        const nz = len > 1e-5 ? pushZ / len : bestNz;
        const correction = Math.min(maxPen + 0.015, 2.5);
        state.x += nx * correction;
        state.z += nz * correction;

        // Remove velocity component moving into the wall; keep tangential slide
        const vn = state.vx * nx + state.vz * nz;
        if (vn < 0) {
          state.vx -= vn * nx;
          state.vz -= vn * nz;
          // Mild scraping friction
          state.vx *= 0.92;
          state.vz *= 0.92;
          // Subtle impact suspension jolt
          if (iter === 0 && Math.abs(vn) > 2.0) {
            state.bodyBounce += Math.min(0.05, Math.abs(vn) * 0.004);
          }
        }
      } else {
        break;
      }
    }

    // Soft world bounds clamp
    if (state.x < worldBounds.minX) {
      state.x = worldBounds.minX;
      if (state.vx < 0) state.vx *= -0.15;
    } else if (state.x > worldBounds.maxX) {
      state.x = worldBounds.maxX;
      if (state.vx > 0) state.vx *= -0.15;
    }
    if (state.z < worldBounds.minZ) {
      state.z = worldBounds.minZ;
      if (state.vz < 0) state.vz *= -0.15;
    } else if (state.z > worldBounds.maxZ) {
      state.z = worldBounds.maxZ;
      if (state.vz > 0) state.vz *= -0.15;
    }

    state.colliding = hitAny;
  }

  function updateCamera(dt) {
    const mode = state.cameraMode;
    const fx = Math.sin(state.heading);
    const fz = -Math.cos(state.heading);
    const absSpeed = Math.abs(state.speed);
    const speedRatio = Math.min(1, absSpeed / MAX_FORWARD_SPEED);

    // Entering Free Camera mode: unlock OrbitControls smoothly from current camera pose
    if (mode === 3 && lastCameraMode !== 3) {
      if (orbitControls) {
        orbitControls.enabled = true;
        orbitControls.target.set(state.x, state.y + 1.5, state.z);
        orbitControls.update();
      }
    } else if (mode !== 3 && lastCameraMode === 3) {
      if (orbitControls) {
        orbitControls.enabled = false;
      }
      camPos.copy(camera.position);
      camTarget.set(state.x, state.y + 1.2, state.z);
    }
    lastCameraMode = mode;

    if (mode === 3) {
      if (orbitControls) {
        orbitControls.update();
      }
      return;
    }

    let targetFov = 54;

    if (mode === 0) {
      // Takip Kamerası: smooth third-person chase cam with speed pull-back
      const dist = 7.8 + speedRatio * 2.2;
      const height = 3.15 + speedRatio * 0.45;
      desiredCamPos.set(
        state.x - fx * dist,
        state.y + height,
        state.z - fz * dist
      );
      desiredCamTarget.set(
        state.x + fx * (4.6 + speedRatio * 3.5),
        state.y + 1.15,
        state.z + fz * (4.6 + speedRatio * 3.5)
      );
      targetFov = 53 + speedRatio * 11;

      const posAlpha = 1 - Math.exp(-6.2 * dt);
      const tgtAlpha = 1 - Math.exp(-10.5 * dt);
      camPos.lerp(desiredCamPos, posAlpha);
      camTarget.lerp(desiredCamTarget, tgtAlpha);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    } else if (mode === 1) {
      // Tampon Kamerası: clear front-bumper POV ahead of hood/headlights, pitched with DEM slope
      const slopeTan = Math.tan(state.terrainPitch || 0);
      desiredCamPos.set(
        state.x + fx * 2.38,
        state.y + 1.02 + state.bodyBounce * 0.4,
        state.z + fz * 2.38
      );
      desiredCamTarget.set(
        state.x + fx * 24.0,
        state.y + 0.92 + slopeTan * 21.6,
        state.z + fz * 24.0
      );
      targetFov = 60 + speedRatio * 10;

      camPos.copy(desiredCamPos);
      camTarget.copy(desiredCamTarget);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    } else if (mode === 2) {
      // Kuşbakışı Takip: high cinematic overhead follow cam (~52m up)
      desiredCamPos.set(
        state.x + fx * 2.0,
        state.y + 52.0,
        state.z + fz * 2.0 + 18.0
      );
      desiredCamTarget.set(
        state.x + fx * 5.0,
        state.y + 0.5,
        state.z + fz * 5.0
      );
      targetFov = 50 + speedRatio * 4;

      const posAlpha = 1 - Math.exp(-4.5 * dt);
      const tgtAlpha = 1 - Math.exp(-6.5 * dt);
      camPos.lerp(desiredCamPos, posAlpha);
      camTarget.lerp(desiredCamTarget, tgtAlpha);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    }

    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-5.0 * dt));
      camera.updateProjectionMatrix();
    }
  }

  let streetPollTimer = 0;

  function update(rawDt, keys = {}) {
    const dt = Math.min(Math.max(rawDt || 0.016, 0.001), 0.05);

    const throttle = keys.forward ? 1 : 0;
    const brakeOrRev = keys.backward ? 1 : 0;
    const steerInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); // +1 right, -1 left
    const handbrake = !!keys.handbrake;

    // Basis vectors for current heading
    const fx = Math.sin(state.heading);
    const fz = -Math.cos(state.heading);
    const rx = Math.cos(state.heading);
    const rz = Math.sin(state.heading);

    // Decompose world velocity into forward & lateral components
    let forwardVel = state.vx * fx + state.vz * fz;
    let lateralVel = state.vx * rx + state.vz * rz;

    const prevForwardVel = forwardVel;
    let braking = false;
    let reversing = false;

    if (handbrake) {
      braking = true;
      if (Math.abs(forwardVel) > 0.15) {
        const dec = HANDBRAKE_DECEL * dt;
        forwardVel = Math.abs(forwardVel) <= dec ? 0 : forwardVel - Math.sign(forwardVel) * dec;
      } else {
        forwardVel = 0;
      }
    } else if (throttle && !brakeOrRev) {
      if (forwardVel < -0.5) {
        braking = true;
        forwardVel += BRAKE_DECEL * dt;
      } else {
        // Taper torque slightly near top speed for realistic curve
        const speedNorm = Math.max(0, forwardVel / MAX_FORWARD_SPEED);
        const accelFactor = 1.0 - 0.55 * speedNorm * speedNorm;
        forwardVel += ENGINE_ACCEL * accelFactor * dt;
      }
    } else if (brakeOrRev && !throttle) {
      if (forwardVel > 0.5) {
        braking = true;
        forwardVel -= BRAKE_DECEL * dt;
        if (forwardVel < 0) forwardVel = 0;
      } else {
        reversing = true;
        forwardVel -= REVERSE_ACCEL * dt;
      }
    } else {
      // Natural rolling resistance & aerodynamic drag
      const drag = (ROLLING_DRAG + AERO_DRAG * Math.abs(forwardVel)) * dt;
      if (Math.abs(forwardVel) <= drag) {
        forwardVel = 0;
      } else {
        forwardVel -= Math.sign(forwardVel) * drag;
      }
    }

    // Clamp speeds
    if (forwardVel > MAX_FORWARD_SPEED) forwardVel = MAX_FORWARD_SPEED;
    if (forwardVel < -MAX_REVERSE_SPEED) forwardVel = -MAX_REVERSE_SPEED;

    // Gentle aero drag while accelerating
    if (!handbrake && (throttle || brakeOrRev)) {
      forwardVel *= 1 - Math.min(0.06, 0.008 * Math.abs(forwardVel) * dt);
    }

    // Speed-dependent steering
    const speedFactor = Math.min(1, Math.abs(forwardVel) / MAX_FORWARD_SPEED);
    const maxSteer = MAX_STEER_LOW + (MAX_STEER_HIGH - MAX_STEER_LOW) * Math.sqrt(speedFactor);
    const targetSteer = steerInput * maxSteer;
    const steerBlendRate = steerInput !== 0 ? STEER_RATE : STEER_RETURN_RATE;
    state.steerAngle += (targetSteer - state.steerAngle) * (1 - Math.exp(-steerBlendRate * dt));

    // Yaw turning (positive steerAngle = RIGHT = heading increases when moving forward)
    const minSpeedForTurn = Math.min(1, Math.abs(forwardVel) / 2.2);
    const reverseSign = forwardVel >= -0.05 ? 1 : -1;
    const driftBoost = handbrake && Math.abs(forwardVel) > 3.0 ? 1.38 : 1.0;
    const yawRate = state.steerAngle * (2.65 - 0.55 * speedFactor) * minSpeedForTurn * driftBoost * reverseSign;
    state.heading += yawRate * dt;

    // Keep heading in [-PI, PI] for numerical tidiness
    if (state.heading > Math.PI) state.heading -= Math.PI * 2;
    else if (state.heading < -Math.PI) state.heading += Math.PI * 2;

    // Lateral tire grip (looser during handbrake for slight rear slip)
    const grip = handbrake ? 2.1 : 8.5;
    lateralVel *= Math.exp(-grip * dt);

    // Recompute world velocity from new heading
    const nfx = Math.sin(state.heading);
    const nfz = -Math.cos(state.heading);
    const nrx = Math.cos(state.heading);
    const nrz = Math.sin(state.heading);

    state.vx = nfx * forwardVel + nrx * lateralVel;
    state.vz = nfz * forwardVel + nrz * lateralVel;

    // Integrate position
    state.x += state.vx * dt;
    state.z += state.vz * dt;

    // Resolve building collisions with smooth sliding
    resolveCollisions();

    // Update scalar speed from post-collision velocity
    const postForward = state.vx * nfx + state.vz * nfz;
    state.speed = postForward;
    state.speedKmh = Math.round(Math.abs(postForward) * 3.6);
    state.braking = braking || (brakeOrRev && forwardVel > 0.2);
    state.handbraking = handbrake;
    state.reversing = reversing || postForward < -0.35;
    state.gear = computeGear(postForward);

    // Smooth road elevation tracking (preserving tunnel vs overpass layer continuity)
    const targetY = sampleRoadHeight(state.x, state.z, state.y);
    state.y += (targetY - state.y) * (1 - Math.exp(-12.0 * dt));

    // Wheel spin (negative X rotation rolls local -Z forward)
    state.wheelSpin -= (postForward / WHEEL_RADIUS) * dt;

    // Body suspension physics (pitch squat/dive, turn roll, micro vibration)
    const longAccel = (postForward - prevForwardVel) / dt;
    const clampedLongAccel = Math.max(-22, Math.min(16, longAccel));
    state.accelSmoothed += (clampedLongAccel - state.accelSmoothed) * (1 - Math.exp(-7.5 * dt));

    const latAccel = yawRate * postForward;
    const clampedLatAccel = Math.max(-18, Math.min(18, latAccel));
    state.latAccelSmoothed += (clampedLatAccel - state.latAccelSmoothed) * (1 - Math.exp(-8.5 * dt));

    // Acceleration squats nose UP (+rotation.x); braking dives nose DOWN (-rotation.x)
    const targetPitch = state.accelSmoothed * 0.0028;
    // Right turn (latAccel > 0) leans cabin roof LEFT (+rotation.z)
    const targetRoll = state.latAccelSmoothed * 0.0044;

    state.pitch += (targetPitch - state.pitch) * (1 - Math.exp(-9.0 * dt));
    state.roll += (targetRoll - state.roll) * (1 - Math.exp(-9.0 * dt));

    // Align chassis gently to Copernicus DEM terrain slope
    if (terrain?.loaded) {
      const targetSlope = computeTerrainSlope(state.x, state.z, state.heading);
      const slopeAlpha = 1 - Math.exp(-6.5 * dt);
      state.terrainPitch += (targetSlope.pitch - state.terrainPitch) * slopeAlpha;
      state.terrainRoll += (targetSlope.roll - state.terrainRoll) * slopeAlpha;
    }

    // Gentle engine / road micro-vibration
    state.vibPhase += dt * (10 + Math.abs(postForward) * 1.15);
    const vibAmp = Math.abs(postForward) > 0.35 ? 0.006 + speedFactor * 0.005 : 0.0018;
    const vibTarget = Math.sin(state.vibPhase) * vibAmp;
    state.bodyBounce += (vibTarget - state.bodyBounce) * (1 - Math.exp(-18.0 * dt));

    // Brake / taillight & reverse light emissives
    const brakeLightTarget = state.braking || state.handbraking || state.reversing ? 3.6 : 0.7;
    taillightMat.emissiveIntensity +=
      (brakeLightTarget - taillightMat.emissiveIntensity) * (1 - Math.exp(-18.0 * dt));
    reverseLightMat.emissiveIntensity = state.reversing ? 2.2 : 0.0;

    // Periodic street name lookup
    streetPollTimer += dt;
    if (streetPollTimer >= 0.18 && (mapData?.getNearestRoadName || mapData?.getNearestRoad)) {
      streetPollTimer = 0;
      const road = mapData?.getNearestRoad
        ? normalizeRoadResult(mapData.getNearestRoad(state.x, state.z))
        : null;
      const fallbackName =
        !road?.name && mapData?.getNearestRoadName
          ? mapData.getNearestRoadName(state.x, state.z)
          : '';
      if (road || fallbackName) {
        state.streetName = road?.name || fallbackName || '';
      }
    }

    applyWorldTransform();
    updateCamera(dt);
  }

  function setCameraMode(index) {
    const wrapped = ((index % CAMERA_MODES.length) + CAMERA_MODES.length) % CAMERA_MODES.length;
    state.cameraMode = wrapped;
    return CAMERA_MODES[wrapped];
  }

  function cycleCameraMode() {
    return setCameraMode(state.cameraMode + 1);
  }

  function getCameraModeLabel() {
    return CAMERA_MODES[state.cameraMode] || CAMERA_MODES[0];
  }

  function snapCameraImmediate() {
    applyWorldTransform();
    const fx = Math.sin(state.heading);
    const fz = -Math.cos(state.heading);
    if (state.cameraMode === 3 && orbitControls) {
      orbitControls.target.set(state.x, state.y + 1.5, state.z);
      orbitControls.update();
    } else if (state.cameraMode === 1) {
      const slopeTan = Math.tan(state.terrainPitch || 0);
      camPos.set(state.x + fx * 2.38, state.y + 1.02, state.z + fz * 2.38);
      camTarget.set(state.x + fx * 24.0, state.y + 0.92 + slopeTan * 21.6, state.z + fz * 24.0);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    } else if (state.cameraMode === 2) {
      camPos.set(state.x + fx * 2.0, state.y + 52.0, state.z + fz * 2.0 + 18.0);
      camTarget.set(state.x + fx * 5.0, state.y + 0.5, state.z + fz * 5.0);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    } else {
      camPos.set(state.x - fx * 7.8, state.y + 3.15, state.z - fz * 7.8);
      camTarget.set(state.x + fx * 4.6, state.y + 1.15, state.z + fz * 4.6);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
    }
  }

  function teleport(x, z, heading = null, streetName = '', opts = null) {
    state.x = x;
    state.z = z;
    if (Number.isFinite(heading)) state.heading = heading;
    const refY = Number.isFinite(opts?.refY)
      ? opts.refY
      : opts?.preferTunnel && terrain?.loaded
        ? terrain.getTerrainHeight(x, z) + terrain.getD100TunnelOffset(x, z)
        : null;
    const sampledH = mapData?.getRoadHeightAt?.(x, z, refY);
    state.y = Number.isFinite(sampledH) ? sampledH : sampleRoadHeight(x, z, refY);
    const slope = computeTerrainSlope(state.x, state.z, state.heading);
    state.terrainPitch = slope.pitch;
    state.terrainRoll = slope.roll;
    state.vx = 0;
    state.vz = 0;
    state.speed = 0;
    state.speedKmh = 0;
    state.steerAngle = 0;
    state.gear = 'N';
    state.pitch = 0;
    state.roll = 0;
    state.bodyBounce = 0;
    state.accelSmoothed = 0;
    state.latAccelSmoothed = 0;
    state.braking = false;
    state.handbraking = false;
    state.reversing = false;
    state.colliding = false;
    if (streetName) state.streetName = streetName;
    else if (mapData?.getNearestRoadName) {
      const nearestName = mapData.getNearestRoadName(x, z);
      if (nearestName) state.streetName = nearestName;
    }
    snapCameraImmediate();
  }

  function resetToNearestRoad() {
    const road =
      normalizeRoadResult(mapData?.getNearestRoad?.(state.x, state.z, 120, true)) ||
      normalizeRoadResult(spawnPos) || { x: 0, z: 0, heading: 0, name: '' };

    teleport(road.x, road.z, road.heading, road.name || '');
    return road;
  }

  function getState() {
    return {
      x: state.x,
      y: state.y,
      z: state.z,
      heading: state.heading,
      speed: state.speed,
      speedKmh: state.speedKmh,
      gear: state.gear,
      braking: state.braking || state.handbraking,
      handbraking: state.handbraking,
      reversing: state.reversing,
      steerAngle: state.steerAngle,
      streetName: state.streetName,
      cameraMode: state.cameraMode,
      isMoving: Math.abs(state.speed) > 0.25,
      colliding: state.colliding,
    };
  }

  function dispose() {
    if (orbitControls) {
      orbitControls.dispose();
    }
    scene.remove(carRoot);
    for (const g of disposables.geometries) g.dispose();
    for (const m of disposables.materials) m.dispose();
    for (const t of disposables.textures) t.dispose();
  }

  applyWorldTransform();

  return {
    mesh: carRoot,
    state,
    update,
    cycleCameraMode,
    setCameraMode,
    resetToNearestRoad,
    teleport,
    getCameraModeLabel,
    getState,
    dispose,
  };
}
