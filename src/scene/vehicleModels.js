// Multi-part lofted 3D vehicle silhouette builder for neighborhood & corridor parked cars.
// Generates 3 realistic Turkish street car archetypes ('sedan', 'hatchback', 'suv')
// split into shared-material BufferGeometries (body, glass, trimWheels, headlights, taillights)
// for ultra-low draw-call InstancedMesh rendering (~5 draw calls per archetype).

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const CAR_ARCHETYPES = ['sedan', 'hatchback', 'suv'];

export const TURKISH_FLEET_COLORS = [
  0xe4e3de, // pearl white (most common in TR)
  0xe4e3de,
  0xd7d9dd, // silver white
  0xb2b7be, // metallic silver
  0xb2b7be,
  0x59606b, // anthracite gray
  0x262a31, // obsidian black
  0x6b2028, // deep burgundy
  0x1d314f, // dark navy
  0x765e46, // bronze / taupe
  0x364d42, // forest sage
  0xb9aa93, // champagne beige
  0x465e79, // steel blue
  0x8d2427, // crimson red
];

function normalizeMerge(parts) {
  const valid = [];
  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i];
    if (!raw) continue;
    const g = raw.index ? raw.toNonIndexed() : raw.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    const attrs = Object.keys(g.attributes);
    for (let j = 0; j < attrs.length; j++) {
      if (attrs[j] !== 'position' && attrs[j] !== 'normal') {
        g.deleteAttribute(attrs[j]);
      }
    }
    valid.push(g);
    if (raw !== g) raw.dispose();
  }
  const merged = valid.length ? mergeGeometries(valid, false) : null;
  for (let i = 0; i < valid.length; i++) valid[i].dispose();
  return merged;
}

/**
 * Builds a closed, smooth, symmetric car shell from longitudinal cross-section stations.
 * Each station: { z, hwSill, hwFlare, hwBelt, hwRoof, yBot, yBelt, yRoof, roofInset }
 * Profiles ordered from front (+Z? NO: local +Z = forward in propsBuilder & prototypeCorridor!)
 * Wait: in propsBuilder & prototypeCorridor, local +Z = forward, local -Z = rear.
 * Station array MUST be ordered monotonically from smaller Z (rear, negative) to larger Z (front, positive)
 * so our verified winding (+Z along i, CW +X->-X along j) produces outward normals!
 */
function buildLoftedHull(stations, { includeCabin = true } = {}) {
  // Build closed ring of 10 points per station (clockwise looking from +Z toward -Z):
  // 0: top center (0, topY)
  // 1: right upper shoulder / roof edge
  // 2: right beltline (hwBelt, yBelt)
  // 3: right mid-body flare (hwFlare, midY)
  // 4: right lower sill (hwSill, yBot)
  // 5: bottom center (0, yBot - 0.02)
  // 6: left lower sill (-hwSill, yBot)
  // 7: left mid-body flare (-hwFlare, midY)
  // 8: left beltline (-hwBelt, yBelt)
  // 9: left upper shoulder / roof edge
  const rings = [];
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    const topY = includeCabin && s.yRoof !== undefined ? s.yRoof : s.yBelt;
    const topHW = includeCabin && s.hwRoof !== undefined ? s.hwRoof : s.hwBelt * 0.94;
    const midY = s.yBot + (s.yBelt - s.yBot) * 0.46;
    const crownY = topY + (includeCabin && s.yRoof !== undefined ? 0.025 : 0.015);
    const ring = [
      [0, crownY, s.z],
      [topHW, topY, s.z],
      [s.hwBelt, s.yBelt, s.z],
      [s.hwFlare, midY, s.z],
      [s.hwSill, s.yBot, s.z],
      [0, s.yBot - 0.015, s.z],
      [-s.hwSill, s.yBot, s.z],
      [-s.hwFlare, midY, s.z],
      [-s.hwBelt, s.yBelt, s.z],
      [-topHW, topY, s.z],
    ];
    rings.push(ring);
  }

  const positions = [];
  const pushTri = (a, b, c) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };

  const ringLen = rings[0].length;
  for (let i = 0; i < rings.length - 1; i++) {
    const r0 = rings[i];
    const r1 = rings[i + 1];
    for (let j = 0; j < ringLen; j++) {
      const jn = (j + 1) % ringLen;
      const a = r0[j];
      const b = r0[jn];
      const c = r1[jn];
      const d = r1[j];
      pushTri(a, d, c);
      pushTri(a, c, b);
    }
  }

  // Rear cap (stations[0], lowest Z, faces -Z)
  const rRear = rings[0];
  const sRear = stations[0];
  const rearCenter = [0, (sRear.yBot + (includeCabin && sRear.yRoof ? sRear.yRoof : sRear.yBelt)) * 0.5, sRear.z - 0.02];
  for (let j = 0; j < ringLen; j++) {
    const jn = (j + 1) % ringLen;
    pushTri(rearCenter, rRear[j], rRear[jn]);
  }

  // Front cap (stations[last], highest Z, faces +Z)
  const rFront = rings[rings.length - 1];
  const sFront = stations[stations.length - 1];
  const frontCenter = [0, (sFront.yBot + (includeCabin && sFront.yRoof ? sFront.yRoof : sFront.yBelt)) * 0.5, sFront.z + 0.02];
  for (let j = 0; j < ringLen; j++) {
    const jn = (j + 1) % ringLen;
    pushTri(frontCenter, rFront[jn], rFront[j]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

function makeWheelsAndTrim(specs) {
  const { wheelRadius, wheelWidth, trackHalf, frontAxleZ, rearAxleZ, frontZ, rearZ, bodyHalfW, botY, isSuv } = specs;
  const parts = [];

  // 4 realistic tires + deep wheel-well outer trim
  for (const wx of [-trackHalf, trackHalf]) {
    for (const wz of [frontAxleZ, rearAxleZ]) {
      const tire = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 14);
      tire.rotateZ(Math.PI / 2);
      tire.translate(wx, wheelRadius, wz);
      parts.push(tire);

      // Subtle hubcap / alloy center boss proud of tire sidewall
      const hub = new THREE.CylinderGeometry(wheelRadius * 0.56, wheelRadius * 0.58, wheelWidth + 0.025, 10);
      hub.rotateZ(Math.PI / 2);
      hub.translate(wx, wheelRadius, wz);
      parts.push(hub);
    }
  }

  // Front honeycomb grille + lower splitter apron
  const grille = new THREE.BoxGeometry(bodyHalfW * 1.06, 0.20, 0.09);
  grille.translate(0, botY + 0.30, frontZ + 0.01);
  parts.push(grille);

  const frontLip = new THREE.BoxGeometry(bodyHalfW * 1.72, 0.09, 0.14);
  frontLip.translate(0, botY + 0.04, frontZ - 0.03);
  parts.push(frontLip);

  // Rear diffuser / lower bumper apron + license recess bar
  const rearDiffuser = new THREE.BoxGeometry(bodyHalfW * 1.66, 0.14, 0.12);
  rearDiffuser.translate(0, botY + 0.06, rearZ + 0.02);
  parts.push(rearDiffuser);

  // Side rocker sills
  for (const sx of [-1, 1]) {
    const skirt = new THREE.BoxGeometry(0.08, 0.09, frontAxleZ - rearAxleZ - wheelRadius * 1.5);
    skirt.translate(sx * (bodyHalfW - 0.02), botY + 0.03, (frontAxleZ + rearAxleZ) * 0.5);
    parts.push(skirt);
  }

  // SUV roof rails for clear visual distinction
  if (isSuv) {
    for (const sx of [-1, 1]) {
      const rail = new THREE.BoxGeometry(0.055, 0.05, 1.55);
      rail.translate(sx * 0.54, specs.roofY + 0.04, -0.24);
      parts.push(rail);
    }
  }

  return normalizeMerge(parts);
}

function makeLightClusters(specs) {
  const { frontZ, rearZ, bodyHalfW, headY, tailY } = specs;
  const heads = [];
  const tails = [];

  for (const sx of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.32, 0.095, 0.11);
    hl.rotateY(sx * -0.18);
    hl.translate(sx * (bodyHalfW * 0.68), headY, frontZ - 0.04);
    heads.push(hl);

    const tl = new THREE.BoxGeometry(0.38, 0.105, 0.10);
    tl.rotateY(sx * 0.14);
    tl.translate(sx * (bodyHalfW * 0.68), tailY, rearZ + 0.03);
    tails.push(tl);
  }

  return {
    headlightsGeo: normalizeMerge(heads),
    taillightsGeo: normalizeMerge(tails),
  };
}

/**
 * Build one of 3 distinct parked vehicle archetypes ('sedan', 'hatchback', 'suv').
 * Local coordinate convention: +Y up, +Z forward, origin at ground center (y = 0).
 */
export function buildParkedCarArchetype(type = 'sedan') {
  if (type === 'hatchback') {
    // Compact European 5-door hatchback (~4.02 m long)
    const lowerStations = [
      { z: -2.00, hwSill: 0.72, hwFlare: 0.80, hwBelt: 0.74, yBot: 0.25, yBelt: 0.89 },
      { z: -1.86, hwSill: 0.82, hwFlare: 0.88, hwBelt: 0.83, yBot: 0.23, yBelt: 0.94 },
      { z: -1.15, hwSill: 0.84, hwFlare: 0.90, hwBelt: 0.86, yBot: 0.22, yBelt: 0.94 },
      { z: 0.55, hwSill: 0.84, hwFlare: 0.90, hwBelt: 0.86, yBot: 0.22, yBelt: 0.92 },
      { z: 1.45, hwSill: 0.83, hwFlare: 0.88, hwBelt: 0.82, yBot: 0.23, yBelt: 0.86 },
      { z: 1.92, hwSill: 0.76, hwFlare: 0.82, hwBelt: 0.74, yBot: 0.24, yBelt: 0.72 },
      { z: 2.02, hwSill: 0.65, hwFlare: 0.71, hwBelt: 0.64, yBot: 0.27, yBelt: 0.58 },
    ];
    const cabinBodyStations = [
      { z: -1.78, hwSill: 0.78, hwFlare: 0.77, hwBelt: 0.76, hwRoof: 0.63, yBot: 0.91, yBelt: 0.96, yRoof: 1.44 },
      { z: -1.42, hwSill: 0.81, hwFlare: 0.80, hwBelt: 0.79, hwRoof: 0.66, yBot: 0.91, yBelt: 1.00, yRoof: 1.46 },
      { z: -0.25, hwSill: 0.81, hwFlare: 0.80, hwBelt: 0.79, hwRoof: 0.67, yBot: 0.90, yBelt: 1.00, yRoof: 1.47 },
      { z: 0.42, hwSill: 0.80, hwFlare: 0.79, hwBelt: 0.77, hwRoof: 0.65, yBot: 0.89, yBelt: 0.98, yRoof: 1.42 },
      { z: 1.06, hwSill: 0.78, hwFlare: 0.77, hwBelt: 0.75, hwRoof: 0.64, yBot: 0.86, yBelt: 0.90, yRoof: 0.93 },
    ];
    const glassStations = [
      { z: -1.79, hwSill: 0.79, hwFlare: 0.78, hwBelt: 0.77, hwRoof: 0.62, yBot: 0.93, yBelt: 0.98, yRoof: 1.40 },
      { z: -1.42, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.80, hwRoof: 0.64, yBot: 0.94, yBelt: 1.02, yRoof: 1.42 },
      { z: -0.25, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.80, hwRoof: 0.65, yBot: 0.93, yBelt: 1.02, yRoof: 1.42 },
      { z: 0.42, hwSill: 0.81, hwFlare: 0.80, hwBelt: 0.78, hwRoof: 0.64, yBot: 0.92, yBelt: 1.00, yRoof: 1.38 },
      { z: 1.05, hwSill: 0.77, hwFlare: 0.76, hwBelt: 0.74, hwRoof: 0.63, yBot: 0.88, yBelt: 0.92, yRoof: 0.95 },
    ];

    const lowerBody = buildLoftedHull(lowerStations, { includeCabin: false });
    const cabinShell = buildLoftedHull(cabinBodyStations, { includeCabin: true });
    // Side mirrors
    const mirrorL = new THREE.BoxGeometry(0.14, 0.08, 0.11);
    mirrorL.translate(-0.92, 0.98, 0.56);
    const mirrorR = new THREE.BoxGeometry(0.14, 0.08, 0.11);
    mirrorR.translate(0.92, 0.98, 0.56);
    const bodyGeo = normalizeMerge([lowerBody, cabinShell, mirrorL, mirrorR]);
    const glassGeo = buildLoftedHull(glassStations, { includeCabin: true });

    const specs = {
      wheelRadius: 0.30,
      wheelWidth: 0.21,
      trackHalf: 0.78,
      frontAxleZ: 1.24,
      rearAxleZ: -1.24,
      frontZ: 2.02,
      rearZ: -2.00,
      bodyHalfW: 0.86,
      botY: 0.23,
      headY: 0.66,
      tailY: 0.84,
      isSuv: false,
      roofY: 1.47,
    };
    return {
      bodyGeo,
      glassGeo,
      wheelsTrimGeo: makeWheelsAndTrim(specs),
      ...makeLightClusters(specs),
    };
  }

  if (type === 'suv') {
    // Compact urban crossover SUV (~4.38 m long, taller ground clearance & roof rails)
    const lowerStations = [
      { z: -2.16, hwSill: 0.78, hwFlare: 0.86, hwBelt: 0.80, yBot: 0.32, yBelt: 1.02 },
      { z: -2.02, hwSill: 0.87, hwFlare: 0.94, hwBelt: 0.89, yBot: 0.30, yBelt: 1.08 },
      { z: -1.20, hwSill: 0.89, hwFlare: 0.95, hwBelt: 0.91, yBot: 0.29, yBelt: 1.08 },
      { z: 0.65, hwSill: 0.89, hwFlare: 0.95, hwBelt: 0.91, yBot: 0.29, yBelt: 1.06 },
      { z: 1.62, hwSill: 0.88, hwFlare: 0.94, hwBelt: 0.87, yBot: 0.30, yBelt: 1.02 },
      { z: 2.08, hwSill: 0.80, hwFlare: 0.86, hwBelt: 0.78, yBot: 0.31, yBelt: 0.88 },
      { z: 2.19, hwSill: 0.68, hwFlare: 0.75, hwBelt: 0.68, yBot: 0.35, yBelt: 0.72 },
    ];
    const cabinBodyStations = [
      { z: -1.94, hwSill: 0.83, hwFlare: 0.82, hwBelt: 0.81, hwRoof: 0.67, yBot: 1.05, yBelt: 1.12, yRoof: 1.63 },
      { z: -1.48, hwSill: 0.86, hwFlare: 0.85, hwBelt: 0.84, hwRoof: 0.70, yBot: 1.05, yBelt: 1.16, yRoof: 1.65 },
      { z: -0.20, hwSill: 0.86, hwFlare: 0.85, hwBelt: 0.84, hwRoof: 0.71, yBot: 1.04, yBelt: 1.16, yRoof: 1.66 },
      { z: 0.50, hwSill: 0.85, hwFlare: 0.84, hwBelt: 0.82, hwRoof: 0.69, yBot: 1.03, yBelt: 1.14, yRoof: 1.61 },
      { z: 1.15, hwSill: 0.83, hwFlare: 0.82, hwBelt: 0.80, hwRoof: 0.68, yBot: 1.00, yBelt: 1.06, yRoof: 1.09 },
    ];
    const glassStations = [
      { z: -1.95, hwSill: 0.84, hwFlare: 0.83, hwBelt: 0.82, hwRoof: 0.66, yBot: 1.07, yBelt: 1.14, yRoof: 1.59 },
      { z: -1.48, hwSill: 0.87, hwFlare: 0.86, hwBelt: 0.85, hwRoof: 0.68, yBot: 1.08, yBelt: 1.18, yRoof: 1.60 },
      { z: -0.20, hwSill: 0.87, hwFlare: 0.86, hwBelt: 0.85, hwRoof: 0.69, yBot: 1.07, yBelt: 1.18, yRoof: 1.60 },
      { z: 0.50, hwSill: 0.86, hwFlare: 0.85, hwBelt: 0.83, hwRoof: 0.68, yBot: 1.06, yBelt: 1.16, yRoof: 1.57 },
      { z: 1.14, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.79, hwRoof: 0.67, yBot: 1.02, yBelt: 1.08, yRoof: 1.11 },
    ];

    const lowerBody = buildLoftedHull(lowerStations, { includeCabin: false });
    const cabinShell = buildLoftedHull(cabinBodyStations, { includeCabin: true });
    const mirrorL = new THREE.BoxGeometry(0.15, 0.09, 0.12);
    mirrorL.translate(-0.97, 1.12, 0.64);
    const mirrorR = new THREE.BoxGeometry(0.15, 0.09, 0.12);
    mirrorR.translate(0.97, 1.12, 0.64);
    const bodyGeo = normalizeMerge([lowerBody, cabinShell, mirrorL, mirrorR]);
    const glassGeo = buildLoftedHull(glassStations, { includeCabin: true });

    const specs = {
      wheelRadius: 0.35,
      wheelWidth: 0.24,
      trackHalf: 0.83,
      frontAxleZ: 1.36,
      rearAxleZ: -1.36,
      frontZ: 2.19,
      rearZ: -2.16,
      bodyHalfW: 0.91,
      botY: 0.30,
      headY: 0.82,
      tailY: 0.96,
      isSuv: true,
      roofY: 1.66,
    };
    return {
      bodyGeo,
      glassGeo,
      wheelsTrimGeo: makeWheelsAndTrim(specs),
      ...makeLightClusters(specs),
    };
  }

  // Default: sleek 4-door European sedan (~4.46 m long)
  const lowerStations = [
    { z: -2.23, hwSill: 0.72, hwFlare: 0.80, hwBelt: 0.74, yBot: 0.26, yBelt: 0.88 },
    { z: -2.08, hwSill: 0.84, hwFlare: 0.90, hwBelt: 0.85, yBot: 0.24, yBelt: 0.94 },
    { z: -1.25, hwSill: 0.86, hwFlare: 0.92, hwBelt: 0.88, yBot: 0.23, yBelt: 0.94 },
    { z: 0.58, hwSill: 0.86, hwFlare: 0.92, hwBelt: 0.88, yBot: 0.23, yBelt: 0.92 },
    { z: 1.58, hwSill: 0.85, hwFlare: 0.90, hwBelt: 0.84, yBot: 0.24, yBelt: 0.84 },
    { z: 2.10, hwSill: 0.77, hwFlare: 0.83, hwBelt: 0.75, yBot: 0.25, yBelt: 0.69 },
    { z: 2.23, hwSill: 0.64, hwFlare: 0.70, hwBelt: 0.63, yBot: 0.28, yBelt: 0.54 },
  ];
  const cabinBodyStations = [
    { z: -1.52, hwSill: 0.80, hwFlare: 0.79, hwBelt: 0.78, hwRoof: 0.65, yBot: 0.90, yBelt: 0.94, yRoof: 0.98 },
    { z: -0.90, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.80, hwRoof: 0.66, yBot: 0.91, yBelt: 0.99, yRoof: 1.41 },
    { z: 0.26, hwSill: 0.82, hwFlare: 0.81, hwBelt: 0.80, hwRoof: 0.66, yBot: 0.90, yBelt: 0.99, yRoof: 1.42 },
    { z: 1.02, hwSill: 0.79, hwFlare: 0.78, hwBelt: 0.76, hwRoof: 0.64, yBot: 0.86, yBelt: 0.90, yRoof: 0.94 },
  ];
  const glassStations = [
    { z: -1.51, hwSill: 0.80, hwFlare: 0.79, hwBelt: 0.78, hwRoof: 0.64, yBot: 0.92, yBelt: 0.96, yRoof: 1.00 },
    { z: -0.90, hwSill: 0.83, hwFlare: 0.82, hwBelt: 0.81, hwRoof: 0.64, yBot: 0.93, yBelt: 1.01, yRoof: 1.37 },
    { z: 0.26, hwSill: 0.83, hwFlare: 0.82, hwBelt: 0.81, hwRoof: 0.64, yBot: 0.92, yBelt: 1.01, yRoof: 1.37 },
    { z: 1.01, hwSill: 0.78, hwFlare: 0.77, hwBelt: 0.75, hwRoof: 0.63, yBot: 0.88, yBelt: 0.92, yRoof: 0.96 },
  ];

  const lowerBody = buildLoftedHull(lowerStations, { includeCabin: false });
  const cabinShell = buildLoftedHull(cabinBodyStations, { includeCabin: true });
  const mirrorL = new THREE.BoxGeometry(0.15, 0.085, 0.11);
  mirrorL.translate(-0.94, 0.98, 0.56);
  const mirrorR = new THREE.BoxGeometry(0.15, 0.085, 0.11);
  mirrorR.translate(0.94, 0.98, 0.56);
  const bodyGeo = normalizeMerge([lowerBody, cabinShell, mirrorL, mirrorR]);
  const glassGeo = buildLoftedHull(glassStations, { includeCabin: true });

  const specs = {
    wheelRadius: 0.31,
    wheelWidth: 0.22,
    trackHalf: 0.80,
    frontAxleZ: 1.38,
    rearAxleZ: -1.34,
    frontZ: 2.23,
    rearZ: -2.23,
    bodyHalfW: 0.88,
    botY: 0.24,
    headY: 0.63,
    tailY: 0.80,
    isSuv: false,
    roofY: 1.42,
  };
  return {
    bodyGeo,
    glassGeo,
    wheelsTrimGeo: makeWheelsAndTrim(specs),
    ...makeLightClusters(specs),
  };
}
