import * as THREE from 'three';
import './style.css';
import { MAP_CONFIG, PROTOTYPE_CORRIDOR } from './scene/config.js';
import { LocalProjection } from './scene/projection.js';
import { parseOsmXml, loadBoundary } from './scene/osmParser.js';
import { createTextures } from './scene/textures.js';
import { buildMapLayers } from './scene/mapBuilder.js';
import { buildBuildings } from './scene/buildingBuilder.js';
import { buildStreetProps } from './scene/propsBuilder.js';
import { createAtmosphere } from './scene/atmosphere.js';
import { createCar } from './scene/car.js';
import { createHud } from './scene/hud.js';
import { loadTerrain } from './scene/terrain.js';
import { loadPbrTextures } from './scene/pbrShaders.js';
import { buildPrototypeCorridor } from './scene/prototypeCorridor.js';
import { createQualityManager, detectSoftwareGl, QUALITY_PROFILES } from './scene/qualityManager.js';
import { createMobileControls, detectMobileClient } from './scene/mobileControls.js';
import { createEmptyInput, mergeInputs, resolveDefaultQuality } from './scene/inputState.js';

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

function setInitialLoading(pct, text) {
  const fill = document.getElementById('loading-bar-fill');
  const status = document.getElementById('loading-status');
  if (fill) fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  if (status && text) status.textContent = text;
}

async function loadRealFacades(manifestUrl, maxAnisotropy = 8) {
  const res = await fetch(manifestUrl);
  if (!res.ok) {
    throw new Error(`Cephe manifesti yüklenemedi (${res.status})`);
  }
  const manifest = await res.json();
  if (!manifest || !Array.isArray(manifest.atlases) || !manifest.edges) {
    throw new Error('Geçersiz cephe manifest biçimi.');
  }

  const loader = new THREE.TextureLoader();
  const baseUrl = import.meta.env.BASE_URL;
  const anisotropy = Math.max(1, Math.min(8, maxAnisotropy || 8));

  const textures = await Promise.all(
    manifest.atlases.map((relPath) => {
      const url = `${baseUrl}${String(relPath).replace(/^\/+/, '')}`;
      return new Promise((resolve) => {
        loader.load(
          url,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.anisotropy = anisotropy;
            tex.generateMipmaps = true;
            tex.needsUpdate = true;
            resolve(tex);
          },
          undefined,
          (err) => {
            console.warn(`Cephe atlası yüklenemedi (${url}):`, err);
            resolve(null);
          }
        );
      });
    })
  );

  if (!textures.some(Boolean)) {
    throw new Error('Hiçbir cephe atlası yüklenemedi.');
  }

  return {
    manifest,
    textures,
    edges: manifest.edges,
    buildingHeights: manifest.buildingHeights || {},
  };
}

async function loadBuildingHeightsExt(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`building_heights_ext.json HTTP ${res.status}`);
  return res.json();
}

async function init() {
  const canvas = document.getElementById('scene-canvas');
  if (!canvas) throw new Error('Sahne canvas elemanı bulunamadı.');

  const params = new URLSearchParams(window.location.search);
  const requestedQuality = params.get('quality');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'default',
    failIfMajorPerformanceCaveat: false,
  });

  let contextLost = false;
  let resumeLoop = null;
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault();
      contextLost = true;
      console.warn('WebGL bağlamı kaybedildi; yeniden kurulması bekleniyor.');
    },
    false
  );
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      contextLost = false;
      console.info('WebGL bağlamı geri yüklendi.');
      resumeLoop?.();
    },
    false
  );

  const isSoftwareGl = detectSoftwareGl(renderer);
  const isMobile = detectMobileClient();
  const initialProfileId = resolveDefaultQuality({
    isSoftwareGl,
    isMobile,
    requestedQuality,
    availableProfiles: Object.keys(QUALITY_PROFILES),
  });
  const initialQuality = QUALITY_PROFILES[initialProfileId];

  renderer.setPixelRatio(
    isSoftwareGl ? 1.0 : Math.min(window.devicePixelRatio || 1, initialQuality.pixelRatioCap)
  );
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    58,
    window.innerWidth / window.innerHeight,
    0.25,
    6500
  );
  camera.position.set(0, 14, 24);

  setInitialLoading(8, 'Gün batımı atmosferi hazırlanıyor…');
  const atmosphere = createAtmosphere(renderer, scene, camera, {
    isSoftwareGl,
    initialShadowSize: initialQuality.shadowMapSize,
    enableShadows: initialQuality.shadows,
    enableBloom: initialQuality.bloom,
    bloomStrength: initialQuality.bloomStrength,
  });
  await nextFrame();

  // Fetch OSM, boundary, Panoramax facades, Copernicus DEM, Overture heights & CC0 PBR maps in parallel
  setInitialLoading(18, 'OpenStreetMap, DEM ve PBR verileri indiriliyor…');
  const projection = new LocalProjection(MAP_CONFIG.originLat, MAP_CONFIG.originLon);
  const maxAnisotropy = isSoftwareGl
    ? 1
    : Math.max(1, Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4));

  const [osmRes, boundaryData, realFacades, terrain, buildingHeightsExt, pbrResult] = await Promise.all([
    fetch(MAP_CONFIG.osmUrl),
    loadBoundary(MAP_CONFIG.boundaryUrl, projection).catch((err) => {
      console.warn('Mahalle sınırı yüklenemedi:', err);
      return null;
    }),
    loadRealFacades(MAP_CONFIG.facadesManifestUrl, maxAnisotropy).catch((err) => {
      console.warn('Gerçek cephe dokuları yüklenemedi, prosedürel dokular kullanılacak:', err);
      return null;
    }),
    loadTerrain(MAP_CONFIG.terrainMetaUrl),
    loadBuildingHeightsExt(MAP_CONFIG.buildingHeightsUrl).catch((err) => {
      console.warn('Dış bina yükseklik verisi yüklenemedi:', err);
      return null;
    }),
    loadPbrTextures(maxAnisotropy).catch((err) => {
      console.warn('PBR dokuları yüklenemedi:', err);
      return { sets: {}, loadedCount: 0, totalSets: 0 };
    }),
  ]);

  if (!osmRes.ok) {
    throw new Error(`OSM dosyası yüklenemedi (${osmRes.status}): ${MAP_CONFIG.osmUrl}`);
  }

  const demAttrEl = document.getElementById('hud-attribution-dem');
  if (demAttrEl) {
    demAttrEl.style.display = terrain.loaded ? '' : 'none';
  }

  const osmXmlText = await osmRes.text();
  setInitialLoading(38, 'Harita geometrileri ayrıştırılıyor…');
  await nextFrame();

  const osmData = parseOsmXml(osmXmlText, projection);
  const boundaryRings = boundaryData?.outerRings || osmData.boundaryRings || [];

  setInitialLoading(52, 'Prosedürel bina ve yol dokuları üretiliyor…');
  await nextFrame();
  const textures = createTextures(maxAnisotropy);

  setInitialLoading(64, 'Eğimli DEM arazi, yollar ve kaldırımlar çiziliyor…');
  await nextFrame();
  const mapData = buildMapLayers({
    osmData,
    boundaryRings,
    textures,
    terrain,
    pbrSets: pbrResult.sets,
    scene,
  });

  setInitialLoading(74, 'Binalar, cepheler ve çatılar yükseltiliyor…');
  await nextFrame();
  const buildingData = buildBuildings({
    osmData,
    textures,
    realFacades,
    terrain,
    buildingHeightsExt,
    pbrSets: pbrResult.sets,
    prototypeCorridor: PROTOTYPE_CORRIDOR,
    scene,
  });

  const panoAttrEl = document.getElementById('hud-attribution-panoramax');
  if (panoAttrEl) {
    panoAttrEl.style.display = buildingData.stats.realFacadeWalls > 0 ? '' : 'none';
  }

  setInitialLoading(82, 'Bağdat Caddesi 180 m fotogerçekçi prototipi oluşturuluyor…');
  await nextFrame();
  const prototypeData = buildPrototypeCorridor({
    corridor: PROTOTYPE_CORRIDOR,
    buildingsMeta: buildingData.buildingsMeta,
    mapData,
    terrain,
    pbrSets: pbrResult.sets,
    atmosphere,
    scene,
  });

  const spawnPos = mapData.findSpawnPoint();

  // Check if user opened directly in prototype mode (?proto=1)
  const startInProto = params.get('proto') === '1';
  const initialSpawn = startInProto
    ? {
        x: PROTOTYPE_CORRIDOR.spawnX,
        z: PROTOTYPE_CORRIDOR.spawnZ,
        heading: PROTOTYPE_CORRIDOR.spawnHeading,
        roadName: 'Bağdat Caddesi',
        roadY: mapData.getRoadHeightAt(PROTOTYPE_CORRIDOR.spawnX, PROTOTYPE_CORRIDOR.spawnZ),
      }
    : spawnPos;

  setInitialLoading(88, 'Sokak lambaları, ağaçlar ve park halindeki araçlar ekleniyor…');
  await nextFrame();
  const propsData = buildStreetProps({
    osmData,
    mapData,
    buildingColliders: buildingData.colliders,
    spawnPos,
    terrain,
    scene,
  });

  setInitialLoading(94, 'Araç ve sürüş fiziği hazırlanıyor…');
  await nextFrame();
  const car = createCar({
    scene,
    camera,
    domElement: canvas,
    mapData,
    buildingColliders: [...buildingData.colliders, ...(propsData.colliders || [])],
    spawnPos: initialSpawn,
    terrain,
  });

  const qualityManager = createQualityManager({
    renderer,
    scene,
    atmosphere,
    prototypeGroup: prototypeData.group,
    buildingData,
    initialProfile: initialProfileId,
    isMobile,
  });

  const hud = createHud({
    mapData,
    osmData,
    boundaryRings,
  });

  // Update metadata line with real parsed counts & quality profile
  const metaEl = document.getElementById('hud-meta');
  const updateMetaText = () => {
    if (!metaEl) return;
    const bCount = buildingData.stats?.extruded ?? osmData.buildings.length;
    const rCount = osmData.roads.length;
    metaEl.textContent = `${bCount} bina · ${rCount} yol · ${qualityManager.getProfile().label}`;
  };
  updateMetaText();

  function jumpToPrototype() {
    const road = mapData.getNearestRoad(PROTOTYPE_CORRIDOR.spawnX, PROTOTYPE_CORRIDOR.spawnZ, 60, true);
    const px = road?.closestPoint?.x ?? PROTOTYPE_CORRIDOR.spawnX;
    const pz = road?.closestPoint?.z ?? PROTOTYPE_CORRIDOR.spawnZ;
    const heading = road?.segment
      ? Math.atan2(road.segment.dirX, -road.segment.dirZ)
      : PROTOTYPE_CORRIDOR.spawnHeading;
    car.teleport(px, pz, heading, road?.segment?.name || 'Bağdat Caddesi');
    hud.showToast('Bağdat Caddesi 180 m Fotogerçekçi Prototip');
  }

  // Input state (keyboard + multi-touch merged cleanly without clobbering)
  const keys = createEmptyInput();
  let minimapVisible = true;
  let mobileControls = null;

  const syncMobileQuickState = () => {
    mobileControls?.syncState({
      minimapVisible,
      prototypeVisible: Boolean(prototypeData.group.visible),
      qualityLabel: qualityManager.getProfile().label,
    });
  };

  function cycleCameraAction() {
    car.cycleCameraMode();
    hud.update(car.getState(), car.getCameraModeLabel());
    hud.showToast(`Kamera: ${car.getCameraModeLabel()}`);
  }

  function resetCarAction() {
    car.resetToNearestRoad();
    hud.update(car.getState(), car.getCameraModeLabel());
    hud.showToast('Araç en yakın yola sıfırlandı');
  }

  function toggleMapAction() {
    minimapVisible = hud.toggleMinimap();
    syncMobileQuickState();
  }

  function cycleQualityAction() {
    const p = qualityManager.cycleProfile();
    updateMetaText();
    syncMobileQuickState();
    hud.showToast(`Kalite: ${p.label}`);
  }

  function togglePrototypeAction() {
    const nextVis = !prototypeData.group.visible;
    prototypeData.group.visible = nextVis;
    const distToProto = Math.hypot(
      car.state.x - PROTOTYPE_CORRIDOR.centerX,
      car.state.z - PROTOTYPE_CORRIDOR.centerZ
    );
    if (nextVis && distToProto > 180) {
      jumpToPrototype();
    }
    syncMobileQuickState();
    hud.showToast(`Prototip: ${nextVis ? 'AÇIK' : 'KAPALI'}`);
  }

  mobileControls = createMobileControls({
    onCycleCamera: cycleCameraAction,
    onResetCar: resetCarAction,
    onToggleMap: toggleMapAction,
    onCycleQuality: cycleQualityAction,
    onTogglePrototype: togglePrototypeAction,
  });
  syncMobileQuickState();

  function handleKey(e, isDown) {
    const code = e.code;
    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space'
    ) {
      e.preventDefault();
    }

    switch (code) {
      case 'KeyW':
      case 'ArrowUp':
        keys.forward = isDown;
        break;
      case 'KeyS':
      case 'ArrowDown':
        keys.backward = isDown;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        keys.left = isDown;
        break;
      case 'KeyD':
      case 'ArrowRight':
        keys.right = isDown;
        break;
      case 'Space':
        keys.handbrake = isDown;
        break;
      case 'KeyC':
        if (isDown && !e.repeat) cycleCameraAction();
        break;
      case 'KeyR':
        if (isDown && !e.repeat) resetCarAction();
        break;
      case 'KeyM':
        if (isDown && !e.repeat) toggleMapAction();
        break;
      case 'KeyQ':
        if (isDown && !e.repeat) cycleQualityAction();
        break;
      case 'KeyP':
        if (isDown && !e.repeat) togglePrototypeAction();
        break;
      default:
        break;
    }
  }

  window.addEventListener('keydown', (e) => handleKey(e, true));
  window.addEventListener('keyup', (e) => handleKey(e, false));
  window.addEventListener('blur', () => {
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
    keys.handbrake = false;
  });

  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    atmosphere.resize(w, h);
    if (!contextLost && !renderer.getContext().isContextLost()) {
      atmosphere.render();
    }
  };
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => {
    window.setTimeout(handleResize, 120);
  });

  // Expose debug/inspection handle
  const stats = {
    osm: osmData.stats,
    terrain: { loaded: terrain.loaded, ...terrain.getSlopeStats() },
    buildings: buildingData.stats,
    buildingHeightsExt: buildingHeightsExt?.stats || null,
    pbrLoadedSets: `${pbrResult.loadedCount}/${pbrResult.totalSets}`,
    prototype: prototypeData.stats,
    props: propsData.stats,
    quality: qualityManager.getProfile().id,
    isSoftwareGl: qualityManager.isSoftwareGl,
    spawnPos: initialSpawn,
  };
  window.__CITY_APP__ = {
    scene,
    camera,
    renderer,
    atmosphere,
    mapData,
    osmData,
    terrain,
    buildingData,
    prototypeData,
    qualityManager,
    propsData,
    car,
    hud,
    stats,
    jumpToPrototype,
    frameCount: 0,
    teleport: (x, z, heading = null, streetName = '', opts = null) => {
      car.teleport(x, z, heading, streetName, opts);
      qualityManager.update(0.016, camera.position);
      hud.update(car.getState(), car.getCameraModeLabel());
    },
    setCameraMode: (idx) => {
      car.setCameraMode(idx);
      hud.update(car.getState(), car.getCameraModeLabel());
      hud.showToast(`Kamera: ${car.getCameraModeLabel()}`);
    },
    setQuality: (id) => {
      const p = qualityManager.setProfile(id);
      updateMetaText();
      hud.showToast(`Kalite: ${p.label}`);
      return p;
    },
    resetCar: () => car.resetToNearestRoad(),
    setKeys: (partial) => Object.assign(keys, partial),
  };

  console.info('Hacı Osman Mahallesi 3D yüklendi:', stats);

  // Warm up first frame before revealing scene
  car.update(0.016, keys);
  qualityManager.update(0.016, camera.position);
  atmosphere.update(car.getState(), 0);
  prototypeData.update(0);
  if (!contextLost && !renderer.getContext().isContextLost()) {
    atmosphere.render();
  }

  hud.setLoadingProgress(100, 'Hazır!');
  await new Promise((r) => setTimeout(r, 250));
  hud.hideLoading();
  hud.showHud();

  // Main render loop (GPU: full rAF; Software WebGL: fenceSync + afterDraw pacing so main thread never starves)
  let lastTime = performance.now();
  let elapsed = 0;
  let stopped = false;

  function afterDraw(cb) {
    if (stopped || contextLost) return;
    const gl = renderer.getContext();
    if (!gl || gl.isContextLost() || typeof gl.fenceSync !== 'function') {
      window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (stopped || contextLost || gl.isContextLost()) {
        if (sync && !gl.isContextLost()) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        window.setTimeout(cb, 80);
      }
    };
    window.setTimeout(poll, 5);
  }

  function animate(now) {
    if (stopped || contextLost || renderer.getContext().isContextLost()) return;
    const ts = typeof now === 'number' ? now : performance.now();
    const dt = Math.min(Math.max((ts - lastTime) / 1000, 0.001), 0.05);
    lastTime = ts;
    elapsed += dt;

    car.update(dt, mergeInputs(keys, mobileControls.input));
    const carState = car.getState();

    prototypeData.update(elapsed);
    propsData.update?.(elapsed);
    qualityManager.update(dt, camera.position);
    atmosphere.update(carState, elapsed);
    atmosphere.render();
    if (window.__CITY_APP__) window.__CITY_APP__.frameCount += 1;

    hud.update(carState, car.getCameraModeLabel());

    if (qualityManager.isSoftwareGl) {
      afterDraw(() => requestAnimationFrame(animate));
    } else {
      requestAnimationFrame(animate);
    }
  }

  resumeLoop = () => {
    if (stopped || contextLost) return;
    lastTime = performance.now();
    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}

init().catch((err) => {
  console.error('Uygulama başlatma hatası:', err);
  const status = document.getElementById('loading-status');
  const title = document.querySelector('.loading-title');
  if (title) title.textContent = 'Yükleme Hatası';
  if (status) status.textContent = err?.message || String(err);
});
