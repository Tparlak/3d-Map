import { LocalProjection } from './projection.js';

const DEFAULT_NEIGHBORHOOD = 'Hacı Osman Mahallesi';
const MAX_SPEED_BAR_KMH = 108;

function toLocalPoint(pt, proj) {
  if (!pt) return null;
  if (Number.isFinite(pt.x) && Number.isFinite(pt.z)) {
    return { x: pt.x, z: pt.z };
  }
  if (Number.isFinite(pt.lat) && Number.isFinite(pt.lon)) {
    return proj.latLonToLocal(pt.lat, pt.lon);
  }
  if (Array.isArray(pt) && pt.length >= 2 && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
    return proj.latLonToLocal(pt[0], pt[1]);
  }
  return null;
}

function getPointsArray(item) {
  if (!item) return [];
  if (Array.isArray(item)) return item;
  return item.outer || item.points || item.polygon || item.nodes || item.coords || [];
}

function roadPriorityScore(road) {
  const hw = road.highway || road.type || road.tags?.highway || '';
  if (hw === 'motorway' || hw === 'motorway_link') return 10;
  if (hw === 'trunk' || hw === 'trunk_link') return 9;
  if (hw === 'primary' || hw === 'primary_link') return 8;
  if (hw === 'secondary' || hw === 'secondary_link') return 7;
  if (hw === 'tertiary' || hw === 'tertiary_link') return 6;
  if (hw === 'residential' || hw === 'unclassified') return 4;
  if (hw === 'living_street' || hw === 'service' || hw === 'track') return 3;
  return 1;
}

function isAreaPark(item) {
  const kind = item.kind || item.type || item.tags?.leisure || item.tags?.landuse || item.tags?.natural || '';
  return /park|garden|grass|forest|wood|meadow|pitch|playground|recreation|green|orchard/.test(kind);
}

function isAreaWater(item) {
  const kind = item.kind || item.type || item.tags?.natural || item.tags?.waterway || item.tags?.landuse || '';
  return /water|river|stream|reservoir|basin|lake|pond/.test(kind);
}

function normalizeRings(boundaryRings, proj) {
  if (!boundaryRings) return [];
  const rawList = Array.isArray(boundaryRings)
    ? boundaryRings
    : boundaryRings.outerRings || boundaryRings.rings || [];
  const rings = [];
  for (const r of rawList) {
    const pts = getPointsArray(r)
      .map((p) => toLocalPoint(p, proj))
      .filter(Boolean);
    if (pts.length >= 3) rings.push(pts);
  }
  return rings;
}

function extractBounds(osmData, rings, mapData, proj) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  const include = (p) => {
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) return;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  };

  // Priority 1: explicit OSM <bounds> box (prevents long highways like Anadolu Otoyolu
  // from blowing up the minimap extent and shrinking the neighborhood!)
  const ob = osmData?.bounds;
  if (ob) {
    if (
      Number.isFinite(ob.minX) &&
      Number.isFinite(ob.maxX) &&
      Number.isFinite(ob.minZ) &&
      Number.isFinite(ob.maxZ)
    ) {
      minX = ob.minX;
      maxX = ob.maxX;
      minZ = ob.minZ;
      maxZ = ob.maxZ;
    } else if (
      Number.isFinite(ob.minLat ?? ob.south) &&
      Number.isFinite(ob.maxLat ?? ob.north) &&
      Number.isFinite(ob.minLon ?? ob.west) &&
      Number.isFinite(ob.maxLon ?? ob.east)
    ) {
      const s = ob.minLat ?? ob.south;
      const n = ob.maxLat ?? ob.north;
      const w = ob.minLon ?? ob.west;
      const e = ob.maxLon ?? ob.east;
      include(proj.latLonToLocal(s, w));
      include(proj.latLonToLocal(n, e));
    }
  }

  // Priority 2: neighborhood boundary rings
  if (!Number.isFinite(minX) && rings.length > 0) {
    for (const r of rings) for (const p of r) include(p);
  }

  // Priority 3: mapData bounds fallback
  if (!Number.isFinite(minX) && mapData?.bounds) {
    minX = mapData.bounds.minX ?? -1200;
    maxX = mapData.bounds.maxX ?? 1200;
    minZ = mapData.bounds.minZ ?? -900;
    maxZ = mapData.bounds.maxZ ?? 900;
  }

  if (!Number.isFinite(minX)) {
    return { minX: -1200, maxX: 1200, minZ: -900, maxZ: 900 };
  }

  // Clamp extreme extents around the neighborhood center (~±1800m E-W / ±1300m N-S)
  const pad = 180;
  minX = Math.max(-1800, minX - pad);
  maxX = Math.min(1800, maxX + pad);
  minZ = Math.max(-1300, minZ - pad);
  maxZ = Math.min(1300, maxZ + pad);

  return { minX, maxX, minZ, maxZ };
}

function drawPolygonPath(ctx, pts, toCanvasX, toCanvasY) {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(toCanvasX(pts[0].x), toCanvasY(pts[0].z));
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(toCanvasX(pts[i].x), toCanvasY(pts[i].z));
  }
  ctx.closePath();
}

export function createHud({ mapData, osmData, boundaryRings } = {}) {
  const proj = new LocalProjection();

  const els = {
    loadingScreen: document.getElementById('loading-screen'),
    loadingBarFill: document.getElementById('loading-bar-fill'),
    loadingStatus: document.getElementById('loading-status'),
    hud: document.getElementById('hud'),
    streetName: document.getElementById('hud-street-name'),
    meta: document.getElementById('hud-meta'),
    cameraMode: document.getElementById('hud-camera-mode'),
    minimapWrap: document.getElementById('minimap-wrap'),
    minimapCanvas: document.getElementById('minimap-canvas'),
    speed: document.getElementById('hud-speed'),
    gear: document.getElementById('hud-gear'),
    brake: document.getElementById('hud-brake'),
    speedBar: document.getElementById('hud-speed-bar'),
    toast: document.getElementById('hud-toast'),
  };

  // Pre-parse map geometry for ultra-fast offscreen baking
  const rawRoads = osmData?.roads || osmData?.highways || mapData?.roads || [];
  const rawBuildings = osmData?.buildings || mapData?.buildings || [];
  const rawAreas = [
    ...(osmData?.areas || []),
    ...(osmData?.landuses || []),
    ...(osmData?.parks || []),
    ...(osmData?.water || []),
    ...(osmData?.waters || []),
    ...(mapData?.areas || []),
  ];

  const roads = [];
  for (const r of rawRoads) {
    const pts = getPointsArray(r).map((p) => toLocalPoint(p, proj)).filter(Boolean);
    if (pts.length >= 2) {
      roads.push({ pts, priority: roadPriorityScore(r), raw: r });
    }
  }
  roads.sort((a, b) => a.priority - b.priority);

  const buildings = [];
  for (const b of rawBuildings) {
    const pts = getPointsArray(b).map((p) => toLocalPoint(p, proj)).filter(Boolean);
    if (pts.length >= 3) buildings.push({ pts });
  }

  const areas = [];
  for (const a of rawAreas) {
    const pts = getPointsArray(a).map((p) => toLocalPoint(p, proj)).filter(Boolean);
    if (pts.length >= 3) {
      areas.push({
        pts,
        water: isAreaWater(a),
        park: isAreaPark(a),
      });
    }
  }

  const rings = normalizeRings(boundaryRings || osmData?.boundaryRings, proj);
  const bounds = extractBounds(osmData, rings, mapData, proj);

  // Offscreen static map canvas (1px ~= 0.6–1.4m depending on extent)
  const worldW = Math.max(100, bounds.maxX - bounds.minX);
  const worldH = Math.max(100, bounds.maxZ - bounds.minZ);
  const maxTexDim = 1536;
  const bakeScale = Math.min(1.6, maxTexDim / Math.max(worldW, worldH));
  const offCanvas = document.createElement('canvas');
  offCanvas.width = Math.max(512, Math.round(worldW * bakeScale));
  offCanvas.height = Math.max(512, Math.round(worldH * bakeScale));
  const offCtx = offCanvas.getContext('2d');

  const toOffX = (wx) => (wx - bounds.minX) * bakeScale;
  const toOffY = (wz) => (wz - bounds.minZ) * bakeScale;

  // 1) Warm dark slate base
  offCtx.fillStyle = '#18151a';
  offCtx.fillRect(0, 0, offCanvas.width, offCanvas.height);

  // 2) Subtle neighborhood interior wash
  if (rings.length > 0) {
    offCtx.save();
    for (const ring of rings) {
      drawPolygonPath(offCtx, ring, toOffX, toOffY);
      offCtx.fillStyle = 'rgba(244, 162, 97, 0.045)';
      offCtx.fill();
    }
    offCtx.restore();
  }

  // 3) Landuse areas (parks & water)
  for (const a of areas) {
    drawPolygonPath(offCtx, a.pts, toOffX, toOffY);
    if (a.water) {
      offCtx.fillStyle = 'rgba(72, 108, 138, 0.42)';
      offCtx.fill();
    } else if (a.park) {
      offCtx.fillStyle = 'rgba(92, 114, 72, 0.34)';
      offCtx.fill();
    } else {
      offCtx.fillStyle = 'rgba(255, 240, 224, 0.03)';
      offCtx.fill();
    }
  }

  // 4) Building footprints
  offCtx.fillStyle = 'rgba(218, 198, 180, 0.14)';
  offCtx.strokeStyle = 'rgba(255, 240, 224, 0.08)';
  offCtx.lineWidth = Math.max(0.5, bakeScale * 0.55);
  for (const b of buildings) {
    drawPolygonPath(offCtx, b.pts, toOffX, toOffY);
    offCtx.fill();
    offCtx.stroke();
  }

  // 5) Crisp road network (priority sorted so major roads render on top)
  offCtx.lineCap = 'round';
  offCtx.lineJoin = 'round';
  for (const rd of roads) {
    const pts = rd.pts;
    offCtx.beginPath();
    offCtx.moveTo(toOffX(pts[0].x), toOffY(pts[0].z));
    for (let i = 1; i < pts.length; i++) {
      offCtx.lineTo(toOffX(pts[i].x), toOffY(pts[i].z));
    }

    if (rd.priority >= 6) {
      // Primary / secondary / tertiary / trunk / motorway: amber-tinted
      const w = Math.max(2.6, (rd.priority >= 8 ? 8.2 : 6.2) * bakeScale * 0.72);
      offCtx.strokeStyle = 'rgba(244, 162, 97, 0.76)';
      offCtx.lineWidth = w;
    } else if (rd.priority >= 3) {
      // Residential / service / living street: soft warm gray
      const w = Math.max(1.4, 3.8 * bakeScale * 0.72);
      offCtx.strokeStyle = 'rgba(220, 212, 206, 0.36)';
      offCtx.lineWidth = w;
    } else {
      // Footways / paths
      offCtx.strokeStyle = 'rgba(186, 178, 172, 0.14)';
      offCtx.lineWidth = Math.max(0.75, 1.4 * bakeScale * 0.65);
    }
    offCtx.stroke();
  }

  // 6) Hacı Osman Mahallesi boundary ring in warm gold
  if (rings.length > 0) {
    offCtx.save();
    offCtx.strokeStyle = 'rgba(244, 162, 97, 0.75)';
    offCtx.lineWidth = Math.max(1.8, 2.2 * bakeScale);
    offCtx.setLineDash([Math.max(5, 7 * bakeScale), Math.max(3, 4.5 * bakeScale)]);
    for (const ring of rings) {
      drawPolygonPath(offCtx, ring, toOffX, toOffY);
      offCtx.stroke();
    }
    offCtx.restore();
  }

  // Prepare live minimap canvas for crisp HiDPI rendering
  const mmCanvas = els.minimapCanvas;
  const mmCtx = mmCanvas ? mmCanvas.getContext('2d') : null;
  const mmLogicalSize = 200;
  if (mmCanvas && mmCtx) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    mmCanvas.width = mmLogicalSize * dpr;
    mmCanvas.height = mmLogicalSize * dpr;
    mmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Cached DOM state to avoid redundant reflows/repaints
  let lastSpeed = -1;
  let lastGear = '';
  let lastBrake = null;
  let lastStreet = null;
  let lastCamLabel = '';
  let lastBarPct = -1;
  let toastTimer = null;
  let minimapVisible = true;

  function renderMinimap(carState) {
    if (!mmCtx || !minimapVisible) return;

    const size = mmLogicalSize;
    const half = size * 0.5;
    const viewWorldRadius = 215; // meters from center to edge
    const pxPerMeter = half / viewWorldRadius;

    mmCtx.clearRect(0, 0, size, size);

    // Clip to circular viewport
    mmCtx.save();
    mmCtx.beginPath();
    mmCtx.arc(half, half, half - 1, 0, Math.PI * 2);
    mmCtx.clip();

    // Base fill
    mmCtx.fillStyle = '#18151a';
    mmCtx.fillRect(0, 0, size, size);

    // Source window on offscreen canvas centered at car
    const carOffX = toOffX(carState.x);
    const carOffY = toOffY(carState.z);
    const srcHalf = viewWorldRadius * bakeScale;

    mmCtx.drawImage(
      offCanvas,
      carOffX - srcHalf,
      carOffY - srcHalf,
      srcHalf * 2,
      srcHalf * 2,
      0,
      0,
      size,
      size
    );

    // Soft radial edge vignette
    const vig = mmCtx.createRadialGradient(half, half, half * 0.58, half, half, half);
    vig.addColorStop(0, 'rgba(18, 15, 18, 0)');
    vig.addColorStop(1, 'rgba(18, 15, 18, 0.52)');
    mmCtx.fillStyle = vig;
    mmCtx.fillRect(0, 0, size, size);

    // Subtle concentric distance ring
    mmCtx.strokeStyle = 'rgba(255, 240, 224, 0.08)';
    mmCtx.lineWidth = 1;
    mmCtx.beginPath();
    mmCtx.arc(half, half, Math.round(100 * pxPerMeter), 0, Math.PI * 2);
    mmCtx.stroke();

    // Car headlight FOV cone & golden-red chevron (North-up canvas)
    mmCtx.save();
    mmCtx.translate(half, half);
    mmCtx.rotate(carState.heading || 0);

    // Soft headlight FOV cone
    const coneLen = 46;
    const coneGrad = mmCtx.createLinearGradient(0, -4, 0, -coneLen);
    coneGrad.addColorStop(0, 'rgba(255, 232, 180, 0.34)');
    coneGrad.addColorStop(1, 'rgba(255, 220, 150, 0.0)');
    mmCtx.fillStyle = coneGrad;
    mmCtx.beginPath();
    mmCtx.moveTo(0, -4);
    mmCtx.lineTo(-19, -coneLen);
    mmCtx.arc(0, 0, coneLen, -Math.PI * 0.5 - 0.39, -Math.PI * 0.5 + 0.39);
    mmCtx.closePath();
    mmCtx.fill();

    // Golden-red chevron marker
    mmCtx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    mmCtx.shadowBlur = 4;
    mmCtx.beginPath();
    mmCtx.moveTo(0, -9);
    mmCtx.lineTo(6.8, 7.2);
    mmCtx.lineTo(0, 4.2);
    mmCtx.lineTo(-6.8, 7.2);
    mmCtx.closePath();
    const chevronGrad = mmCtx.createLinearGradient(0, -9, 0, 7);
    chevronGrad.addColorStop(0, '#f4a261');
    chevronGrad.addColorStop(1, '#c83e37');
    mmCtx.fillStyle = chevronGrad;
    mmCtx.fill();
    mmCtx.lineWidth = 1.2;
    mmCtx.strokeStyle = 'rgba(255, 248, 238, 0.88)';
    mmCtx.stroke();

    mmCtx.restore();
    mmCtx.restore();
  }

  function update(carState, cameraModeLabel) {
    if (!carState) return;

    const speedKmh = Number.isFinite(carState.speedKmh)
      ? Math.round(carState.speedKmh)
      : Math.round(Math.abs(carState.speed || 0) * 3.6);

    if (els.speed && speedKmh !== lastSpeed) {
      lastSpeed = speedKmh;
      els.speed.textContent = String(speedKmh);
    }

    const gear = carState.gear || 'N';
    if (els.gear && gear !== lastGear) {
      lastGear = gear;
      els.gear.textContent = gear;
    }

    const braking = !!(carState.braking || carState.handbraking);
    if (els.brake && braking !== lastBrake) {
      lastBrake = braking;
      els.brake.classList.toggle('active', braking);
    }

    const barPct = Math.min(100, Math.round((speedKmh / MAX_SPEED_BAR_KMH) * 100));
    if (els.speedBar && barPct !== lastBarPct) {
      lastBarPct = barPct;
      els.speedBar.style.width = `${barPct}%`;
    }

    const rawStreet = (carState.streetName || '').trim();
    const street = rawStreet.length > 0 ? rawStreet : DEFAULT_NEIGHBORHOOD;
    if (els.streetName && street !== lastStreet) {
      lastStreet = street;
      els.streetName.textContent = street;
    }

    if (els.cameraMode && cameraModeLabel && cameraModeLabel !== lastCamLabel) {
      lastCamLabel = cameraModeLabel;
      els.cameraMode.textContent = cameraModeLabel;
    }

    renderMinimap(carState);
  }

  function toggleMinimap() {
    minimapVisible = !minimapVisible;
    if (els.minimapWrap) {
      els.minimapWrap.classList.toggle('is-hidden', !minimapVisible);
    }
    return minimapVisible;
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast?.classList.remove('visible');
    }, 2200);
  }

  function setLoadingProgress(pct, text) {
    if (els.loadingBarFill) {
      const clamped = Math.max(0, Math.min(100, pct));
      els.loadingBarFill.style.width = `${clamped}%`;
    }
    if (els.loadingStatus && text) {
      els.loadingStatus.textContent = text;
    }
  }

  function hideLoading() {
    if (els.loadingScreen) {
      els.loadingScreen.classList.add('is-hidden');
      setTimeout(() => {
        if (els.loadingScreen) els.loadingScreen.style.display = 'none';
      }, 650);
    }
  }

  function showHud() {
    if (els.hud) {
      els.hud.classList.remove('hud-hidden');
      els.hud.setAttribute('aria-hidden', 'false');
    }
  }

  return {
    update,
    toggleMinimap,
    showToast,
    setLoadingProgress,
    hideLoading,
    showHud,
  };
}
