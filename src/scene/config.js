// Shared configuration and elevation layer constants (meters).
// All geometry heights are strictly ordered to eliminate z-fighting.

export const MAP_CONFIG = {
  name: 'Hacı Osman Mahallesi',
  district: 'Körfez',
  province: 'Kocaeli',
  originLat: 40.7756993,
  originLon: 29.7462822,
  osmUrl: `${import.meta.env.BASE_URL}data/haci-osman.osm`,
  boundaryUrl: `${import.meta.env.BASE_URL}data/boundary.json`,
  facadesManifestUrl: `${import.meta.env.BASE_URL}data/facades_manifest.json`,
  terrainMetaUrl: `${import.meta.env.BASE_URL}data/terrain_meta.json`,
  buildingHeightsUrl: `${import.meta.env.BASE_URL}data/building_heights_ext.json`,
};

// Verified ~180 m Bağdat Caddesi (OSM way 191105270, secondary) prototype corridor
// containing 3 clean, verified Panoramax facades:
// way_1339017953 (x:-573..-594), way_1339017962 HLS YAPI (x:-670..-702), way_1339017878 (x:-728..-742)
export const PROTOTYPE_CORRIDOR = {
  name: 'Bağdat Caddesi Prototip (180 m)',
  minX: -755,
  maxX: -568,
  minZ: -95,
  maxZ: -25,
  centerX: -662,
  centerZ: -64,
  spawnX: -655,
  spawnZ: -68,
  spawnHeading: Math.PI / 2, // East toward HLS YAPI / center
  chunkSize: 250,
};

export const LAYERS = {
  ground: -0.08,
  landuseBase: 0.0,
  landuseAccent: 0.04, // parks, leisure, schools, plazas, parking
  water: 0.06,
  roadFootway: 0.11,
  roadService: 0.13,
  roadLocal: 0.15,
  roadMajor: 0.17,
  roadMarkingOffset: 0.014,
  crosswalkOffset: 0.018,
  sidewalk: 0.28, // raised sidewalk ~11–13cm above asphalt
  curbBottom: 0.08,
  buildingBase: 0.12, // slightly embedded into ground/sidewalk
  boundaryLine: 0.34,
};

// Default road half-widths (total width = 2 * halfWidth) in meters
export const ROAD_STYLES = {
  motorway: { width: 14.0, layer: LAYERS.roadMajor, sidewalk: false, lanes: 4, drivable: true, curb: false, color: '#2b2d34', priority: 10 },
  motorway_link: { width: 7.5, layer: LAYERS.roadMajor, sidewalk: false, lanes: 2, drivable: true, curb: false, color: '#2d2f36', priority: 9 },
  trunk: { width: 13.0, layer: LAYERS.roadMajor, sidewalk: true, lanes: 4, drivable: true, curb: true, color: '#2d2f36', priority: 9 },
  trunk_link: { width: 7.0, layer: LAYERS.roadMajor, sidewalk: false, lanes: 2, drivable: true, curb: false, color: '#2f3138', priority: 8 },
  primary: { width: 12.0, layer: LAYERS.roadMajor, sidewalk: true, lanes: 3, drivable: true, curb: true, color: '#30323a', priority: 8 },
  primary_link: { width: 6.5, layer: LAYERS.roadMajor, sidewalk: true, lanes: 2, drivable: true, curb: true, color: '#32343c', priority: 7 },
  secondary: { width: 10.5, layer: LAYERS.roadMajor, sidewalk: true, lanes: 2, drivable: true, curb: true, color: '#32353d', priority: 7 },
  secondary_link: { width: 6.0, layer: LAYERS.roadMajor, sidewalk: true, lanes: 1, drivable: true, curb: true, color: '#34363e', priority: 6 },
  tertiary: { width: 9.0, layer: LAYERS.roadLocal, sidewalk: true, lanes: 2, drivable: true, curb: true, color: '#353740', priority: 6 },
  tertiary_link: { width: 5.5, layer: LAYERS.roadLocal, sidewalk: true, lanes: 1, drivable: true, curb: true, color: '#363942', priority: 5 },
  residential: { width: 7.4, layer: LAYERS.roadLocal, sidewalk: true, lanes: 2, drivable: true, curb: true, color: '#3a3d46', priority: 4 },
  unclassified: { width: 7.0, layer: LAYERS.roadLocal, sidewalk: true, lanes: 2, drivable: true, curb: true, color: '#3a3d46', priority: 4 },
  living_street: { width: 6.2, layer: LAYERS.roadService, sidewalk: true, lanes: 1, drivable: true, curb: true, color: '#454348', priority: 3 },
  service: { width: 4.8, layer: LAYERS.roadService, sidewalk: false, lanes: 1, drivable: true, curb: false, color: '#42444d', priority: 2 },
  track: { width: 4.0, layer: LAYERS.roadService, sidewalk: false, lanes: 1, drivable: true, curb: false, color: '#5b5247', priority: 1 },
  pedestrian: { width: 5.2, layer: LAYERS.roadFootway, sidewalk: false, lanes: 0, drivable: false, curb: false, color: '#9c9286', priority: 2 },
  footway: { width: 2.2, layer: LAYERS.roadFootway, sidewalk: false, lanes: 0, drivable: false, curb: false, color: '#a89f93', priority: 1 },
  path: { width: 1.8, layer: LAYERS.roadFootway, sidewalk: false, lanes: 0, drivable: false, curb: false, color: '#9a8c7a', priority: 1 },
  cycleway: { width: 2.4, layer: LAYERS.roadFootway, sidewalk: false, lanes: 0, drivable: false, curb: false, color: '#4b5a68', priority: 1 },
  steps: { width: 2.2, layer: LAYERS.roadFootway, sidewalk: false, lanes: 0, drivable: false, curb: false, color: '#aba297', priority: 1 },
};

export const SUNSET_COLORS = {
  fog: 0xcfb6a2,
  horizon: 0xf4be8a,
  zenith: 0x243a68,
  sun: 0xffd5a6,
  hemiSky: 0xbad0ec,
  hemiGround: 0x766c62,
  lampGlow: 0xffca72,
};
