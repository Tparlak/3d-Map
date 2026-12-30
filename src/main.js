import * as THREE from 'three';
import './style.css';
import { MAP_CONFIG } from './scene/config.js';
import { LocalProjection } from './scene/projection.js';
import { parseOsmXml, loadBoundary } from './scene/osmParser.js';
import { createTextures } from './scene/textures.js';
import { buildMapLayers } from './scene/mapBuilder.js';
import { buildBuildings } from './scene/buildingBuilder.js';
import { buildStreetProps } from './scene/propsBuilder.js';
import { createAtmosphere } from './scene/atmosphere.js';
import { createCar } from './scene/car.js';
import { createHud } from './scene/hud.js';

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

async function init() {
  const canvas = document.getElementById('scene-canvas');
  if (!canvas) throw new Error('Sahne canvas elemanı bulunamadı.');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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
  const atmosphere = createAtmosphere(renderer, scene, camera);
  await nextFrame();

  // Fetch boundary and real OpenStreetMap XML data
  setInitialLoading(18, 'OpenStreetMap verileri indiriliyor…');
  const projection = new LocalProjection(MAP_CONFIG.originLat, MAP_CONFIG.originLon);

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy?.() || 8;
  const [osmRes, boundaryData, realFacades] = await Promise.all([
    fetch(MAP_CONFIG.osmUrl),
    loadBoundary(MAP_CONFIG.boundaryUrl, projection).catch((err) => {
      console.warn('Mahalle sınırı yüklenemedi:', err);
      return null;
    }),
    loadRealFacades(MAP_CONFIG.facadesManifestUrl, maxAnisotropy).catch((err) => {
      console.warn('Gerçek cephe dokuları yüklenemedi, prosedürel dokular kullanılacak:', err);
      return null;
    }),
  ]);

  if (!osmRes.ok) {
    throw new Error(`OSM dosyası yüklenemedi (${osmRes.status}): ${MAP_CONFIG.osmUrl}`);
  }

  const osmXmlText = await osmRes.text();
  setInitialLoading(38, 'Harita geometrileri ayrıştırılıyor…');
  await nextFrame();

  const osmData = parseOsmXml(osmXmlText, projection);
  const boundaryRings = boundaryData?.outerRings || osmData.boundaryRings || [];

  setInitialLoading(52, 'Prosedürel bina ve yol dokuları üretiliyor…');
  await nextFrame();
  const textures = createTextures();

  setInitialLoading(64, 'Yollar, kaldırımlar ve arazi katmanları çiziliyor…');
  await nextFrame();
  const mapData = buildMapLayers({
    osmData,
    boundaryRings,
    textures,
    scene,
  });

  setInitialLoading(76, 'Binalar, cepheler ve çatılar yükseltiliyor…');
  await nextFrame();
  const buildingData = buildBuildings({
    osmData,
    textures,
    realFacades,
    scene,
  });

  const panoAttrEl = document.getElementById('hud-attribution-panoramax');
  if (panoAttrEl) {
    panoAttrEl.style.display = buildingData.stats.realFacadeWalls > 0 ? '' : 'none';
  }

  const spawnPos = mapData.findSpawnPoint();

  setInitialLoading(86, 'Sokak lambaları, ağaçlar ve park halindeki araçlar ekleniyor…');
  await nextFrame();
  const propsData = buildStreetProps({
    osmData,
    mapData,
    buildingColliders: buildingData.colliders,
    spawnPos,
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
    spawnPos,
  });

  const hud = createHud({
    mapData,
    osmData,
    boundaryRings,
  });

  // Update metadata line with real parsed counts
  const metaEl = document.getElementById('hud-meta');
  if (metaEl) {
    const bCount = buildingData.stats?.extruded ?? osmData.buildings.length;
    const rCount = osmData.roads.length;
    metaEl.textContent = `${bCount} bina · ${rCount} yol · Gün Batımı`;
  }

  // Input state
  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    handbrake: false,
  };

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
        if (isDown && !e.repeat) {
          car.cycleCameraMode();
          hud.showToast(`Kamera: ${car.getCameraModeLabel()}`);
        }
        break;
      case 'KeyR':
        if (isDown && !e.repeat) {
          car.resetToNearestRoad();
          hud.showToast('Araç en yakın yola sıfırlandı');
        }
        break;
      case 'KeyM':
        if (isDown && !e.repeat) {
          hud.toggleMinimap();
        }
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

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    atmosphere.resize(w, h);
  });

  // Expose debug/inspection handle
  const stats = {
    osm: osmData.stats,
    buildings: buildingData.stats,
    props: propsData.stats,
    spawnPos,
  };
  window.__CITY_APP__ = {
    scene,
    camera,
    renderer,
    atmosphere,
    mapData,
    osmData,
    buildingData,
    propsData,
    car,
    hud,
    stats,
    setCameraMode: (idx) => {
      car.setCameraMode(idx);
      hud.showToast(`Kamera: ${car.getCameraModeLabel()}`);
    },
    resetCar: () => car.resetToNearestRoad(),
    setKeys: (partial) => Object.assign(keys, partial),
  };

  console.info('Hacı Osman Mahallesi 3D yüklendi:', stats);

  // Warm up first frame before revealing scene
  car.update(0.016, keys);
  atmosphere.update(car.getState().position, 0);
  atmosphere.composer.render();

  hud.setLoadingProgress(100, 'Hazır!');
  await new Promise((r) => setTimeout(r, 250));
  hud.hideLoading();
  hud.showHud();

  // Main render loop
  let lastTime = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    car.update(dt, keys);
    const carState = car.getState();

    atmosphere.update(carState.position, elapsed);
    atmosphere.composer.render();

    hud.update(carState, car.getCameraModeLabel());
  }

  requestAnimationFrame(animate);
}

init().catch((err) => {
  console.error('Uygulama başlatma hatası:', err);
  const status = document.getElementById('loading-status');
  const title = document.querySelector('.loading-title');
  if (title) title.textContent = 'Yükleme Hatası';
  if (status) status.textContent = err?.message || String(err);
});
