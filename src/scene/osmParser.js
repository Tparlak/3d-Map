import { ROAD_STYLES } from './config.js';
import { pointInPolygon, polygonArea2D, polygonCentroid } from './projection.js';

const EPS_SQ = 1e-8;
const MIN_POLY_AREA = 0.5;
const TREE_ROW_SPACING = 8.5;

const WATERWAY_WIDTHS = {
  river: 10.0,
  canal: 6.0,
  stream: 3.2,
  ditch: 1.8,
  drain: 2.0,
};

const AREA_AMENITIES = new Set([
  'school',
  'parking',
  'marketplace',
  'hospital',
  'university',
  'college',
  'kindergarten',
  'place_of_worship',
  'community_centre',
  'townhall',
  'courthouse',
  'police',
  'theatre',
  'fuel',
]);

const SKIP_NATURAL_AREAS = new Set([
  'water',
  'tree',
  'tree_row',
  'coastline',
  'bay',
  'peninsula',
  'cliff',
  'peak',
  'ridge',
]);

function parseTags(element) {
  const tagNodes = element.getElementsByTagName('tag');
  if (tagNodes.length === 0) return null;
  const tags = {};
  for (let i = 0; i < tagNodes.length; i++) {
    const k = tagNodes[i].getAttribute('k');
    const v = tagNodes[i].getAttribute('v');
    if (k !== null && v !== null) tags[k] = v;
  }
  return tags;
}

function parseNumericMeters(raw, min = 1, max = 40) {
  if (!raw) return null;
  const cleaned = String(raw).trim().toLowerCase().replace(',', '.').replace(/\s*m$/, '');
  const val = parseFloat(cleaned);
  if (!Number.isFinite(val) || val <= 0) return null;
  return Math.min(max, Math.max(min, val));
}

function parseLanes(raw) {
  if (!raw) return null;
  const val = parseInt(String(raw).trim(), 10);
  if (!Number.isFinite(val) || val < 1 || val > 8) return null;
  return val;
}

function stripConsecutiveDuplicates(points, closeCheck = false) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (out.length === 0) {
      out.push(p);
    } else {
      const prev = out[out.length - 1];
      const dx = p.x - prev.x;
      const dz = p.z - prev.z;
      if (dx * dx + dz * dz > EPS_SQ) {
        out.push(p);
      }
    }
  }
  if (closeCheck && out.length > 1) {
    const first = out[0];
    const last = out[out.length - 1];
    const dx = first.x - last.x;
    const dz = first.z - last.z;
    if (dx * dx + dz * dz <= EPS_SQ) {
      out.pop();
    }
  }
  return out;
}

function nodeIdsToPoints(nodeIds, nodesMap, closeCheck = false) {
  const pts = [];
  for (let i = 0; i < nodeIds.length; i++) {
    const node = nodesMap.get(nodeIds[i]);
    if (node) pts.push({ x: node.x, z: node.z });
  }
  return stripConsecutiveDuplicates(pts, closeCheck);
}

function isValidPolygon(ring) {
  if (!ring || ring.length < 3) return false;
  return polygonArea2D(ring) >= MIN_POLY_AREA;
}

function stitchNodeChains(wayRefs, waysMap, nodesMap) {
  const closedRings = [];
  const openChains = [];

  for (let i = 0; i < wayRefs.length; i++) {
    const way = waysMap.get(wayRefs[i]);
    if (!way || way.nodeIds.length < 2) continue;
    const ids = way.nodeIds;
    if (ids.length >= 4 && ids[0] === ids[ids.length - 1]) {
      const pts = nodeIdsToPoints(ids, nodesMap, true);
      if (isValidPolygon(pts)) closedRings.push(pts);
    } else {
      openChains.push(ids.slice());
    }
  }

  if (openChains.length === 0) return closedRings;

  const used = new Uint8Array(openChains.length);
  const endpointMap = new Map();

  const addEndpoint = (nodeId, chainIdx, isStart) => {
    let list = endpointMap.get(nodeId);
    if (!list) {
      list = [];
      endpointMap.set(nodeId, list);
    }
    list.push({ chainIdx, isStart });
  };

  for (let i = 0; i < openChains.length; i++) {
    const c = openChains[i];
    addEndpoint(c[0], i, true);
    addEndpoint(c[c.length - 1], i, false);
  }

  for (let startIdx = 0; startIdx < openChains.length; startIdx++) {
    if (used[startIdx]) continue;
    used[startIdx] = 1;
    const ringIds = openChains[startIdx].slice();

    let extended = true;
    while (extended && ringIds[0] !== ringIds[ringIds.length - 1]) {
      extended = false;
      const tail = ringIds[ringIds.length - 1];
      const candidates = endpointMap.get(tail);
      if (candidates) {
        for (let k = 0; k < candidates.length; k++) {
          const { chainIdx, isStart } = candidates[k];
          if (used[chainIdx]) continue;
          used[chainIdx] = 1;
          const next = openChains[chainIdx];
          if (isStart) {
            for (let j = 1; j < next.length; j++) ringIds.push(next[j]);
          } else {
            for (let j = next.length - 2; j >= 0; j--) ringIds.push(next[j]);
          }
          extended = true;
          break;
        }
      }
      if (!extended) {
        const head = ringIds[0];
        const headCandidates = endpointMap.get(head);
        if (headCandidates) {
          for (let k = 0; k < headCandidates.length; k++) {
            const { chainIdx, isStart } = headCandidates[k];
            if (used[chainIdx]) continue;
            used[chainIdx] = 1;
            const prev = openChains[chainIdx];
            const prefix = isStart ? prev.slice(1).reverse() : prev.slice(0, prev.length - 1);
            ringIds.unshift(...prefix);
            extended = true;
            break;
          }
        }
      }
    }

    if (ringIds.length >= 4 && ringIds[0] === ringIds[ringIds.length - 1]) {
      const pts = nodeIdsToPoints(ringIds, nodesMap, true);
      if (isValidPolygon(pts)) closedRings.push(pts);
    }
  }

  return closedRings;
}

function buildMultipolygonGroups(relation, waysMap, nodesMap) {
  const outerRefs = [];
  const innerRefs = [];
  for (let i = 0; i < relation.members.length; i++) {
    const m = relation.members[i];
    if (m.type !== 'way') continue;
    if (m.role === 'inner') {
      innerRefs.push(m.ref);
    } else if (m.role === 'outer' || m.role === '') {
      outerRefs.push(m.ref);
    }
  }

  const outerRings = stitchNodeChains(outerRefs, waysMap, nodesMap);
  if (outerRings.length === 0) return { polygons: [], outerRefs, innerRefs };

  const innerRings = innerRefs.length > 0 ? stitchNodeChains(innerRefs, waysMap, nodesMap) : [];
  const outerMeta = outerRings.map((ring) => ({
    outer: ring,
    holes: [],
    area: polygonArea2D(ring),
  }));

  // Assign each inner hole to the smallest enclosing outer ring
  for (let i = 0; i < innerRings.length; i++) {
    const hole = innerRings[i];
    const probe = hole[0];
    const centroid = polygonCentroid(hole);
    let bestIdx = -1;
    let bestArea = Infinity;
    for (let j = 0; j < outerMeta.length; j++) {
      const om = outerMeta[j];
      if (om.area <= polygonArea2D(hole)) continue;
      if (
        (pointInPolygon(probe.x, probe.z, om.outer) ||
          pointInPolygon(centroid.x, centroid.z, om.outer)) &&
        om.area < bestArea
      ) {
        bestArea = om.area;
        bestIdx = j;
      }
    }
    if (bestIdx >= 0) {
      outerMeta[bestIdx].holes.push(hole);
    }
  }

  return {
    polygons: outerMeta.map((m) => ({ outer: m.outer, holes: m.holes })),
    outerRefs,
    innerRefs,
  };
}

function checkIsMosque(tags) {
  if (!tags) return false;
  if (tags.building === 'mosque') return true;
  if (tags.amenity === 'place_of_worship' && (tags.religion === 'muslim' || !tags.religion)) {
    return true;
  }
  if (tags.name && /\bcami/i.test(tags.name)) return true;
  return false;
}

function classifyAreaKind(tags) {
  if (!tags) return null;
  if (tags.highway === 'pedestrian' && tags.area === 'yes') return 'plaza';
  if (tags.place === 'square') return 'plaza';

  const amenity = tags.amenity;
  if (amenity) {
    if (amenity === 'parking') return 'parking';
    if (amenity === 'marketplace') return 'plaza';
    if (
      amenity === 'school' ||
      amenity === 'university' ||
      amenity === 'college' ||
      amenity === 'kindergarten'
    ) {
      return 'school';
    }
    if (amenity === 'hospital') return 'hospital';
    if (amenity === 'fuel') return 'parking';
    if (
      amenity === 'place_of_worship' ||
      amenity === 'community_centre' ||
      amenity === 'townhall' ||
      amenity === 'courthouse' ||
      amenity === 'police' ||
      amenity === 'theatre'
    ) {
      return 'plaza';
    }
  }

  const leisure = tags.leisure;
  if (leisure) {
    if (leisure === 'swimming_pool') return null; // Handled as water
    if (leisure === 'park') return 'park';
    if (leisure === 'garden') return 'garden';
    if (leisure === 'playground') return 'playground';
    if (leisure === 'pitch') return 'pitch';
    if (leisure === 'track') return 'track';
    if (leisure === 'marina') return 'marina';
    if (
      leisure === 'sports_centre' ||
      leisure === 'sports_hall' ||
      leisure === 'fitness_centre'
    ) {
      return 'sports_centre';
    }
    if (leisure === 'dog_park' || leisure === 'common' || leisure === 'nature_reserve') {
      return 'park';
    }
  }

  const landuse = tags.landuse;
  if (landuse) {
    if (landuse === 'reservoir' || landuse === 'basin') return null; // Handled as water
    if (landuse === 'forest') return 'forest';
    if (landuse === 'grass' || landuse === 'village_green' || landuse === 'recreation_ground') {
      return 'grass';
    }
    if (landuse === 'meadow' || landuse === 'allotments') return 'meadow';
    if (landuse === 'orchard' || landuse === 'vineyard') return 'orchard';
    if (landuse === 'farmland' || landuse === 'farmyard') return 'farmland';
    if (landuse === 'cemetery') return 'cemetery';
    if (landuse === 'residential') return 'residential';
    if (landuse === 'commercial') return 'commercial';
    if (landuse === 'industrial') return 'industrial';
    if (landuse === 'retail') return 'retail';
    if (landuse === 'construction') return 'construction';
    if (landuse === 'brownfield' || landuse === 'quarry') return 'brownfield';
    if (landuse === 'garages') return 'garages';
    return landuse;
  }

  const natural = tags.natural;
  if (natural && !SKIP_NATURAL_AREAS.has(natural)) {
    if (natural === 'wood') return 'wood';
    if (natural === 'scrub') return 'scrub';
    if (natural === 'heath') return 'heath';
    if (natural === 'grassland') return 'grass';
    if (natural === 'sand' || natural === 'beach') return 'sand';
    if (natural === 'bare_rock') return 'bare_rock';
    if (natural === 'wetland') return 'meadow';
    return natural;
  }

  return null;
}

function isAreaCandidate(tags) {
  if (!tags) return false;
  if (tags.building && tags.building !== 'no') return false;
  if (tags.place === 'sea' || tags.place === 'ocean') return false;
  if (tags.natural === 'bay' || tags.natural === 'peninsula' || tags.natural === 'coastline') {
    return false;
  }
  if (tags.highway === 'pedestrian' && tags.area === 'yes') return true;
  if (tags.place === 'square') return true;
  if (tags.landuse && tags.landuse !== 'reservoir' && tags.landuse !== 'basin') return true;
  if (tags.leisure && tags.leisure !== 'swimming_pool') return true;
  if (tags.natural && !SKIP_NATURAL_AREAS.has(tags.natural)) return true;
  if (tags.amenity && AREA_AMENITIES.has(tags.amenity)) return true;
  return false;
}

function isWaterPolygon(tags) {
  if (!tags) return false;
  if (tags.natural === 'water') return true;
  if (tags.water) return true;
  if (tags.landuse === 'reservoir' || tags.landuse === 'basin') return true;
  if (tags.leisure === 'swimming_pool' && tags.location !== 'roof') return true;
  return false;
}

function classifyAmenityCategory(tags) {
  if (!tags) return null;
  if (checkIsMosque(tags)) return 'mosque';
  if (
    tags.amenity === 'school' ||
    tags.amenity === 'university' ||
    tags.amenity === 'college' ||
    tags.amenity === 'kindergarten'
  ) {
    return 'school';
  }
  if (tags.leisure === 'park' || tags.leisure === 'garden' || tags.leisure === 'playground') {
    return 'park';
  }
  if (tags.leisure === 'sports_centre' || tags.leisure === 'sports_hall') return 'sports';
  if (tags.amenity === 'hospital' || tags.amenity === 'clinic' || tags.amenity === 'pharmacy') {
    return 'health';
  }
  if (tags.amenity) return tags.amenity;
  if (tags.shop) return 'shop';
  if (tags.tourism) return 'tourism';
  if (tags.historic) return 'historic';
  return null;
}

function sampleTreeRow(wayId, points, treesOut) {
  let idx = 0;
  let carry = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.1) continue;
    let d = carry;
    while (d <= segLen) {
      const t = d / segLen;
      treesOut.push({
        id: `row_${wayId}_${idx++}`,
        x: a.x + dx * t,
        z: a.z + dz * t,
        tags: { natural: 'tree_row' },
        fromRow: true,
      });
      d += TREE_ROW_SPACING;
    }
    carry = d - segLen;
  }
  if (idx === 0 && points.length > 0) {
    treesOut.push({
      id: `row_${wayId}_0`,
      x: points[0].x,
      z: points[0].z,
      tags: { natural: 'tree_row' },
      fromRow: true,
    });
  }
}

/**
 * Parses OpenStreetMap XML into projected local 3D scene data structures.
 * Coordinate system matches LocalProjection: +X East, +Y Up, +Z South (-lat).
 */
export function parseOsmXml(xmlText, projection) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'text/xml');
  const parseError = doc.getElementsByTagName('parsererror')[0];
  if (parseError) {
    throw new Error(`OSM XML parse error: ${parseError.textContent || 'invalid XML'}`);
  }

  let bounds = null;
  const boundsEl = doc.getElementsByTagName('bounds')[0];
  if (boundsEl) {
    const minLat = parseFloat(boundsEl.getAttribute('minlat'));
    const minLon = parseFloat(boundsEl.getAttribute('minlon'));
    const maxLat = parseFloat(boundsEl.getAttribute('maxlat'));
    const maxLon = parseFloat(boundsEl.getAttribute('maxlon'));
    if (
      Number.isFinite(minLat) &&
      Number.isFinite(minLon) &&
      Number.isFinite(maxLat) &&
      Number.isFinite(maxLon)
    ) {
      const sw = projection.latLonToLocal(minLat, minLon);
      const ne = projection.latLonToLocal(maxLat, maxLon);
      bounds = {
        minLat,
        minLon,
        maxLat,
        maxLon,
        minX: Math.min(sw.x, ne.x),
        maxX: Math.max(sw.x, ne.x),
        minZ: Math.min(sw.z, ne.z),
        maxZ: Math.max(sw.z, ne.z),
      };
    }
  }

  const nodesMap = new Map();
  const trees = [];
  const lamps = [];
  const benches = [];
  const amenities = [];
  const seenAmenityIds = new Set();

  const nodeEls = doc.getElementsByTagName('node');
  for (let i = 0; i < nodeEls.length; i++) {
    const el = nodeEls[i];
    const id = el.getAttribute('id');
    const lat = parseFloat(el.getAttribute('lat'));
    const lon = parseFloat(el.getAttribute('lon'));
    if (!id || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const { x, z } = projection.latLonToLocal(lat, lon);
    const tags = parseTags(el);
    nodesMap.set(id, { id, lat, lon, x, z, tags });

    if (!tags) continue;
    if (tags.natural === 'tree') {
      trees.push({ id, x, z, tags, fromRow: false });
    }
    if (tags.highway === 'street_lamp') {
      lamps.push({ id, x, z, tags });
    }
    if (tags.amenity === 'bench') {
      benches.push({ id, x, z, tags });
    }
    if (tags.name) {
      const category = classifyAmenityCategory(tags);
      if (category) {
        const key = `node/${id}`;
        seenAmenityIds.add(key);
        amenities.push({
          id: key,
          x,
          z,
          name: tags.name,
          category,
          type: tags.amenity || tags.shop || tags.leisure || tags.tourism || tags.historic || category,
          tags,
        });
      }
    }
  }

  const waysMap = new Map();
  const wayEls = doc.getElementsByTagName('way');
  for (let i = 0; i < wayEls.length; i++) {
    const el = wayEls[i];
    const id = el.getAttribute('id');
    if (!id) continue;
    const ndEls = el.getElementsByTagName('nd');
    const nodeIds = new Array(ndEls.length);
    for (let j = 0; j < ndEls.length; j++) {
      nodeIds[j] = ndEls[j].getAttribute('ref');
    }
    const tags = parseTags(el);
    const isClosed = nodeIds.length >= 4 && nodeIds[0] === nodeIds[nodeIds.length - 1];
    waysMap.set(id, { id, nodeIds, tags, isClosed });
  }

  const relations = [];
  const relEls = doc.getElementsByTagName('relation');
  for (let i = 0; i < relEls.length; i++) {
    const el = relEls[i];
    const id = el.getAttribute('id');
    if (!id) continue;
    const tags = parseTags(el);
    const memberEls = el.getElementsByTagName('member');
    const members = new Array(memberEls.length);
    for (let j = 0; j < memberEls.length; j++) {
      const m = memberEls[j];
      members[j] = {
        type: m.getAttribute('type') || '',
        ref: m.getAttribute('ref') || '',
        role: m.getAttribute('role') || '',
      };
    }
    relations.push({ id, members, tags });
  }

  const buildings = [];
  const roads = [];
  const areas = [];
  const waters = [];

  const consumedBuildingWayIds = new Set();
  const consumedAreaWayIds = new Set();
  const consumedWaterWayIds = new Set();
  let multipolygonCount = 0;

  // 1. Parse multipolygon relations first so consumed member ways can be deduplicated.
  for (let i = 0; i < relations.length; i++) {
    const rel = relations[i];
    const tags = rel.tags;
    if (!tags || tags.type !== 'multipolygon') continue;

    // Skip huge sea/bay/peninsula relations that are incomplete or outside neighborhood scope
    if (
      tags.place === 'sea' ||
      tags.place === 'ocean' ||
      tags.natural === 'bay' ||
      tags.natural === 'peninsula' ||
      tags.natural === 'coastline'
    ) {
      continue;
    }

    const isBuildingRel =
      (tags.building && tags.building !== 'no') || Boolean(tags['building:part']);
    const isWaterRel = isWaterPolygon(tags);
    const isAreaRel = isAreaCandidate(tags);

    if (!isBuildingRel && !isWaterRel && !isAreaRel) continue;

    const { polygons, outerRefs } = buildMultipolygonGroups(rel, waysMap, nodesMap);
    if (polygons.length === 0) continue;
    multipolygonCount++;

    if (isBuildingRel) {
      const isMosque = checkIsMosque(tags);
      for (let j = 0; j < outerRefs.length; j++) consumedBuildingWayIds.add(outerRefs[j]);
      for (let j = 0; j < polygons.length; j++) {
        const poly = polygons[j];
        buildings.push({
          id: polygons.length > 1 ? `rel_${rel.id}_${j}` : `rel_${rel.id}`,
          outer: poly.outer,
          holes: poly.holes,
          tags,
          isMosque,
          isRelation: true,
        });
      }
      if (tags.name) {
        const category = classifyAmenityCategory(tags);
        const key = `rel/${rel.id}`;
        if (category && !seenAmenityIds.has(key)) {
          const c = polygonCentroid(polygons[0].outer);
          seenAmenityIds.add(key);
          amenities.push({
            id: key,
            x: c.x,
            z: c.z,
            name: tags.name,
            category,
            type: tags.building || tags.amenity || category,
            tags,
          });
        }
      }
    } else if (isWaterRel) {
      const isPool = tags.leisure === 'swimming_pool';
      for (let j = 0; j < outerRefs.length; j++) consumedWaterWayIds.add(outerRefs[j]);
      for (let j = 0; j < polygons.length; j++) {
        const poly = polygons[j];
        waters.push({
          id: polygons.length > 1 ? `rel_${rel.id}_${j}` : `rel_${rel.id}`,
          outer: poly.outer,
          holes: poly.holes,
          isLine: false,
          isPool,
          kind: isPool ? 'swimming_pool' : tags.water || tags.landuse || 'water',
          name: tags.name || '',
          tags,
        });
      }
    } else if (isAreaRel) {
      const kind = classifyAreaKind(tags);
      if (kind) {
        for (let j = 0; j < outerRefs.length; j++) consumedAreaWayIds.add(outerRefs[j]);
        for (let j = 0; j < polygons.length; j++) {
          const poly = polygons[j];
          areas.push({
            id: polygons.length > 1 ? `rel_${rel.id}_${j}` : `rel_${rel.id}`,
            outer: poly.outer,
            holes: poly.holes,
            kind,
            name: tags.name || '',
            tags,
            isRelation: true,
          });
        }
        if (tags.name) {
          const category = classifyAmenityCategory(tags);
          const key = `rel/${rel.id}`;
          if (category && !seenAmenityIds.has(key)) {
            const c = polygonCentroid(polygons[0].outer);
            seenAmenityIds.add(key);
            amenities.push({
              id: key,
              x: c.x,
              z: c.z,
              name: tags.name,
              category,
              type: kind,
              tags,
            });
          }
        }
      }
    }
  }

  // 2. Parse ways for buildings, roads, areas, waters, tree rows, and named POIs.
  let treeRowCount = 0;
  for (const way of waysMap.values()) {
    const tags = way.tags;
    if (!tags) continue;

    // Tree rows (linear natural=tree_row)
    if (tags.natural === 'tree_row') {
      const pts = nodeIdsToPoints(way.nodeIds, nodesMap, false);
      if (pts.length >= 2) {
        treeRowCount++;
        sampleTreeRow(way.id, pts, trees);
      }
    }

    // Buildings (closed ways)
    const hasBuildingTag = tags.building && tags.building !== 'no';
    const hasBuildingPart = Boolean(tags['building:part']);
    if ((hasBuildingTag || hasBuildingPart) && way.isClosed && !consumedBuildingWayIds.has(way.id)) {
      const outer = nodeIdsToPoints(way.nodeIds, nodesMap, true);
      if (isValidPolygon(outer)) {
        const isMosque = checkIsMosque(tags);
        buildings.push({
          id: `way_${way.id}`,
          outer,
          holes: [],
          tags,
          isMosque,
          isRelation: false,
        });
        if (tags.name) {
          const category = classifyAmenityCategory(tags);
          const key = `way/${way.id}`;
          if (category && !seenAmenityIds.has(key)) {
            const c = polygonCentroid(outer);
            seenAmenityIds.add(key);
            amenities.push({
              id: key,
              x: c.x,
              z: c.z,
              name: tags.name,
              category,
              type: tags.building || tags.amenity || category,
              tags,
            });
          }
        }
      }
    }

    // Roads (ways with highway tag in ROAD_STYLES)
    if (tags.highway && Object.prototype.hasOwnProperty.call(ROAD_STYLES, tags.highway)) {
      if (tags.area === 'yes' && way.isClosed) {
        if (!consumedAreaWayIds.has(way.id)) {
          const outer = nodeIdsToPoints(way.nodeIds, nodesMap, true);
          if (isValidPolygon(outer)) {
            areas.push({
              id: `way_${way.id}`,
              outer,
              holes: [],
              kind: 'plaza',
              name: tags.name || '',
              tags,
              isRelation: false,
            });
          }
        }
      } else {
        const style = ROAD_STYLES[tags.highway];
        const pts = nodeIdsToPoints(way.nodeIds, nodesMap, false);
        if (pts.length >= 2) {
          const parsedWidth = parseNumericMeters(tags.width, 2, 24);
          const parsedLanes = parseLanes(tags.lanes);
          let width = style.width;
          if (parsedWidth !== null) {
            width = parsedWidth;
          } else if (parsedLanes !== null) {
            width = Math.min(24, Math.max(2, parsedLanes * 3.4));
          }
          const lanes = parsedLanes !== null ? parsedLanes : style.lanes;
          const isReverseOneway = tags.oneway === '-1';
          const oneway =
            tags.oneway === 'yes' ||
            tags.oneway === '1' ||
            tags.oneway === 'true' ||
            isReverseOneway;
          if (isReverseOneway) pts.reverse();

          roads.push({
            id: `way_${way.id}`,
            points: pts,
            type: tags.highway,
            name: tags.name || '',
            width,
            layer: style.layer,
            lanes,
            drivable: style.drivable,
            curb: style.curb,
            sidewalk: style.sidewalk,
            oneway,
            surface: tags.surface || '',
            priority: style.priority,
            color: style.color,
            tags,
          });
        }
      }
    }

    // Water polygons
    if (isWaterPolygon(tags) && way.isClosed && !consumedWaterWayIds.has(way.id)) {
      const outer = nodeIdsToPoints(way.nodeIds, nodesMap, true);
      if (isValidPolygon(outer)) {
        const isPool = tags.leisure === 'swimming_pool';
        waters.push({
          id: `way_${way.id}`,
          outer,
          holes: [],
          isLine: false,
          isPool,
          kind: isPool ? 'swimming_pool' : tags.water || tags.landuse || 'water',
          name: tags.name || '',
          tags,
        });
      }
    }

    // Linear waterways
    if (tags.waterway && Object.prototype.hasOwnProperty.call(WATERWAY_WIDTHS, tags.waterway)) {
      const pts = nodeIdsToPoints(way.nodeIds, nodesMap, false);
      if (pts.length >= 2) {
        const parsedWidth = parseNumericMeters(tags.width, 1, 40);
        waters.push({
          id: `way_${way.id}`,
          points: pts,
          width: parsedWidth !== null ? parsedWidth : WATERWAY_WIDTHS[tags.waterway],
          isLine: true,
          isPool: false,
          kind: tags.waterway,
          name: tags.name || '',
          tags,
        });
      }
    }

    // Landuse / leisure / natural / amenity areas (closed ways)
    if (isAreaCandidate(tags) && way.isClosed && !consumedAreaWayIds.has(way.id)) {
      // Avoid double-pushing pedestrian area=yes already pushed above
      if (tags.highway === 'pedestrian' && tags.area === 'yes') continue;
      const kind = classifyAreaKind(tags);
      if (!kind) continue;
      const outer = nodeIdsToPoints(way.nodeIds, nodesMap, true);
      if (isValidPolygon(outer)) {
        areas.push({
          id: `way_${way.id}`,
          outer,
          holes: [],
          kind,
          name: tags.name || '',
          tags,
          isRelation: false,
        });
        if (tags.name) {
          const category = classifyAmenityCategory(tags);
          const key = `way/${way.id}`;
          if (category && !seenAmenityIds.has(key)) {
            const c = polygonCentroid(outer);
            seenAmenityIds.add(key);
            amenities.push({
              id: key,
              x: c.x,
              z: c.z,
              name: tags.name,
              category,
              type: kind,
              tags,
            });
          }
        }
      }
    }
  }

  let mosqueCount = 0;
  for (let i = 0; i < buildings.length; i++) {
    if (buildings[i].isMosque) mosqueCount++;
  }
  let drivableRoadCount = 0;
  for (let i = 0; i < roads.length; i++) {
    if (roads[i].drivable) drivableRoadCount++;
  }

  const stats = {
    nodes: nodesMap.size,
    ways: waysMap.size,
    relations: relations.length,
    multipolygons: multipolygonCount,
    buildings: buildings.length,
    mosques: mosqueCount,
    roads: roads.length,
    drivableRoads: drivableRoadCount,
    areas: areas.length,
    waters: waters.length,
    trees: trees.length,
    treeRows: treeRowCount,
    lamps: lamps.length,
    benches: benches.length,
    amenities: amenities.length,
  };

  return {
    bounds,
    buildings,
    roads,
    areas,
    waters,
    trees,
    lamps,
    benches,
    amenities,
    boundaryRings: [],
    stats,
  };
}

/**
 * Fetches neighborhood boundary JSON and projects all rings/center/bbox to local coordinates.
 */
export async function loadBoundary(url, projection) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch boundary (${res.status}): ${url}`);
  }
  const data = await res.json();

  const outerRings = [];
  if (Array.isArray(data.outerRings)) {
    for (let i = 0; i < data.outerRings.length; i++) {
      const rawRing = data.outerRings[i];
      if (!Array.isArray(rawRing)) continue;
      const pts = [];
      for (let j = 0; j < rawRing.length; j++) {
        const entry = rawRing[j];
        let lat;
        let lon;
        if (Array.isArray(entry)) {
          lat = Number(entry[0]);
          lon = Number(entry[1]);
        } else if (entry && typeof entry === 'object') {
          lat = Number(entry.lat);
          lon = Number(entry.lon);
        } else {
          continue;
        }
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        pts.push(projection.latLonToLocal(lat, lon));
      }
      const cleaned = stripConsecutiveDuplicates(pts, true);
      if (cleaned.length >= 3) {
        outerRings.push(cleaned);
      }
    }
  }

  let center = { x: 0, z: 0, lat: projection.originLat, lon: projection.originLon };
  if (data.center && Number.isFinite(Number(data.center.lat)) && Number.isFinite(Number(data.center.lon))) {
    const lat = Number(data.center.lat);
    const lon = Number(data.center.lon);
    const local = projection.latLonToLocal(lat, lon);
    center = { x: local.x, z: local.z, lat, lon };
  }

  let bbox = null;
  if (data.bbox) {
    const south = Number(data.bbox.south);
    const north = Number(data.bbox.north);
    const west = Number(data.bbox.west);
    const east = Number(data.bbox.east);
    if ([south, north, west, east].every(Number.isFinite)) {
      const sw = projection.latLonToLocal(south, west);
      const ne = projection.latLonToLocal(north, east);
      bbox = {
        south,
        north,
        west,
        east,
        minX: Math.min(sw.x, ne.x),
        maxX: Math.max(sw.x, ne.x),
        minZ: Math.min(sw.z, ne.z),
        maxZ: Math.max(sw.z, ne.z),
      };
    }
  }

  return {
    outerRings,
    center,
    name: data.name || '',
    bbox,
  };
}
