#!/usr/bin/env python3
"""
Fetch complete OpenStreetMap data (.osm XML + boundary GeoJSON-like JSON)
for Hacı Osman Mahallesi, Körfez, Kocaeli, Turkey (relation ID 11630508).

Uses the official OpenStreetMap 0.6 API:
- Boundary: https://api.openstreetmap.org/api/0.6/relation/11630508/full
- Map tiles: https://api.openstreetmap.org/api/0.6/map?bbox=w,s,e,n
With automatic recursive 2x2 subdivision (tiny overlap) when hitting
OSM's 50,000-node / area limit, and Overpass API fallback for any small
sub-box that still fails.
"""

from __future__ import annotations

import json
import math
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path
from typing import Dict, List, Optional, Tuple

RELATION_ID = 11630508
FALLBACK_CENTER = {"lat": 40.7756993, "lon": 29.7462822}
LAT_BUFFER = 0.0012  # ~133 m
LON_BUFFER = 0.0016  # ~135 m at ~40.77°N
TILE_OVERLAP = 0.0001
MAX_SUBDIVISION_DEPTH = 4
MIN_TILE_SPAN = 0.0015

USER_AGENT = "3d-Map-HaciOsman-Fetcher/1.0 (https://github.com/Tparlak/3d-Map)"
OSM_API_BASE = "https://api.openstreetmap.org/api/0.6"
OVERPASS_ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
]

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "public" / "data"
BOUNDARY_PATH = OUT_DIR / "boundary.json"
OSM_PATH = OUT_DIR / "haci-osman.osm"

BBox = Tuple[float, float, float, float]  # (west, south, east, north)


def http_get(url: str, timeout: int = 60, retries: int = 3) -> bytes:
    last_err: Optional[Exception] = None
    for attempt in range(1, retries + 1):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as e:
            last_err = e
            # HTTP 400 is OSM's "too many nodes / bbox too big" - don't retry
            if e.code == 400:
                raise
            # HTTP 429 or 5xx - back off and retry
            wait = 2.0 * attempt
            if e.code == 429:
                wait = 5.0 * attempt
            body = ""
            try:
                body = e.read().decode("utf-8", errors="replace")[:300]
            except Exception:
                pass
            print(
                f"  [HTTP {e.code}] attempt {attempt}/{retries} for {url}: {body}",
                flush=True,
            )
            if attempt < retries:
                time.sleep(wait)
        except Exception as e:
            last_err = e
            print(
                f"  [ERR] attempt {attempt}/{retries} for {url}: {e}",
                flush=True,
            )
            if attempt < retries:
                time.sleep(2.0 * attempt)
    assert last_err is not None
    raise last_err


def http_post(url: str, data: dict, timeout: int = 90, retries: int = 2) -> bytes:
    encoded = urllib.parse.urlencode(data).encode("utf-8")
    last_err: Optional[Exception] = None
    for attempt in range(1, retries + 1):
        req = urllib.request.Request(
            url,
            data=encoded,
            headers={
                "User-Agent": USER_AGENT,
                "Content-Type": "application/x-www-form-urlencoded",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except Exception as e:
            last_err = e
            print(
                f"  [OVERPASS ERR] attempt {attempt}/{retries} ({url}): {e}",
                flush=True,
            )
            if attempt < retries:
                time.sleep(3.0 * attempt)
    assert last_err is not None
    raise last_err


def fetch_relation_full(relation_id: int) -> Tuple[ET.Element, str]:
    url = f"{OSM_API_BASE}/relation/{relation_id}/full"
    print(f"Fetching relation {relation_id} from OSM API: {url}", flush=True)
    try:
        raw = http_get(url, timeout=60, retries=3)
        root = ET.fromstring(raw)
        return root, "osm_api"
    except Exception as e:
        print(
            f"  OSM API relation fetch failed ({e}); trying Overpass fallback...",
            flush=True,
        )
        query = f"[out:xml][timeout:60];relation({relation_id});(._;>;);out meta;"
        for ep in OVERPASS_ENDPOINTS:
            try:
                raw = http_post(ep, {"data": query}, timeout=90, retries=2)
                root = ET.fromstring(raw)
                return root, f"overpass:{ep}"
            except Exception as e2:
                print(f"  Overpass endpoint {ep} failed: {e2}", flush=True)
        raise RuntimeError(f"Failed to fetch relation {relation_id} from all sources")


def stitch_outer_rings(
    root: ET.Element, relation_id: int
) -> Tuple[str, Dict[str, float], List[List[List[float]]]]:
    nodes: Dict[str, Tuple[float, float]] = {}
    for n in root.findall("node"):
        if "lat" in n.attrib and "lon" in n.attrib:
            nodes[n.attrib["id"]] = (float(n.attrib["lat"]), float(n.attrib["lon"]))

    ways: Dict[str, List[str]] = {}
    for w in root.findall("way"):
        ways[w.attrib["id"]] = [nd.attrib["ref"] for nd in w.findall("nd")]

    rel = None
    for r in root.findall("relation"):
        if r.attrib.get("id") == str(relation_id):
            rel = r
            break
    if rel is None:
        raise ValueError(f"Relation {relation_id} not found in fetched XML")

    tags = {t.attrib["k"]: t.attrib["v"] for t in rel.findall("tag")}
    name = tags.get("name", f"Relation {relation_id}")

    # Collect outer way node-ref sequences
    segments: List[List[str]] = []
    center = dict(FALLBACK_CENTER)
    for m in rel.findall("member"):
        mtype = m.attrib.get("type")
        mref = m.attrib.get("ref")
        role = m.attrib.get("role", "")
        if mtype == "way" and role in ("outer", ""):
            if mref in ways and len(ways[mref]) >= 2:
                segments.append(list(ways[mref]))
        elif mtype == "node" and role in ("admin_centre", "label") and mref in nodes:
            lat, lon = nodes[mref]
            center = {"lat": lat, "lon": lon}

    if not segments:
        raise ValueError(f"No outer way segments found for relation {relation_id}")

    # Stitch connected segments into closed rings
    unused = list(segments)
    rings_refs: List[List[str]] = []
    while unused:
        current = unused.pop(0)
        changed = True
        while changed and current[0] != current[-1]:
            changed = False
            for i, seg in enumerate(unused):
                if seg[0] == current[-1]:
                    current.extend(seg[1:])
                    unused.pop(i)
                    changed = True
                    break
                if seg[-1] == current[-1]:
                    current.extend(reversed(seg[:-1]))
                    unused.pop(i)
                    changed = True
                    break
                if seg[-1] == current[0]:
                    current = seg[:-1] + current
                    unused.pop(i)
                    changed = True
                    break
                if seg[0] == current[0]:
                    current = list(reversed(seg[1:])) + current
                    unused.pop(i)
                    changed = True
                    break
        rings_refs.append(current)

    outer_rings: List[List[List[float]]] = []
    for ring in rings_refs:
        coords: List[List[float]] = []
        for nid in ring:
            if nid in nodes:
                lat, lon = nodes[nid]
                coords.append([round(lat, 7), round(lon, 7)])
        if coords:
            if coords[0] != coords[-1]:
                print(
                    f"  [WARN] Outer ring has {len(coords)} points and is not strictly closed",
                    flush=True,
                )
            outer_rings.append(coords)

    return name, center, outer_rings


def element_quality(elem: ET.Element) -> Tuple[int, int, int, int, int]:
    """Higher tuple wins when deduplicating elements by ID."""
    if elem.tag == "node":
        has_geom = 1 if ("lat" in elem.attrib and "lon" in elem.attrib) else 0
    elif elem.tag == "way":
        has_geom = 1 if elem.find("nd") is not None else 0
    else:
        has_geom = 1 if elem.find("member") is not None else 0
    num_tags = len(elem.findall("tag"))
    num_refs = len(elem.findall("nd")) + len(elem.findall("member"))
    version = int(elem.attrib.get("version", 0) or 0)
    num_attrs = len(elem.attrib)
    return (has_geom, num_tags, num_refs, version, num_attrs)


def merge_xml_into(
    root: ET.Element,
    nodes: Dict[str, ET.Element],
    ways: Dict[str, ET.Element],
    relations: Dict[str, ET.Element],
) -> Tuple[int, int, int]:
    added_n = added_w = added_r = 0
    for elem in root:
        tag = elem.tag
        if tag == "node":
            eid = elem.attrib["id"]
            if eid not in nodes or element_quality(elem) > element_quality(nodes[eid]):
                if eid not in nodes:
                    added_n += 1
                nodes[eid] = elem
        elif tag == "way":
            eid = elem.attrib["id"]
            if eid not in ways or element_quality(elem) > element_quality(ways[eid]):
                if eid not in ways:
                    added_w += 1
                ways[eid] = elem
        elif tag == "relation":
            eid = elem.attrib["id"]
            if eid not in relations or element_quality(elem) > element_quality(
                relations[eid]
            ):
                if eid not in relations:
                    added_r += 1
                relations[eid] = elem
    return added_n, added_w, added_r


def fetch_tile_overpass(bbox: BBox) -> Tuple[ET.Element, str]:
    west, south, east, north = bbox
    # Standard complete bbox download equivalent to /api/0.6/map
    query = (
        f"[out:xml][timeout:90];"
        f"("
        f"  node({south:.7f},{west:.7f},{north:.7f},{east:.7f});"
        f"  way({south:.7f},{west:.7f},{north:.7f},{east:.7f});"
        f"  relation({south:.7f},{west:.7f},{north:.7f},{east:.7f});"
        f");"
        f"(._;>;);"
        f"out meta;"
    )
    last_err: Optional[Exception] = None
    for ep in OVERPASS_ENDPOINTS:
        try:
            raw = http_post(ep, {"data": query}, timeout=120, retries=2)
            root = ET.fromstring(raw)
            return root, ep
        except Exception as e:
            last_err = e
    raise RuntimeError(f"Overpass fallback failed for {bbox}: {last_err}")


def fetch_bbox_recursive(
    bbox: BBox,
    depth: int,
    label: str,
    nodes: Dict[str, ET.Element],
    ways: Dict[str, ET.Element],
    relations: Dict[str, ET.Element],
    tile_log: List[dict],
) -> None:
    west, south, east, north = bbox
    url = f"{OSM_API_BASE}/map?bbox={west:.7f},{south:.7f},{east:.7f},{north:.7f}"
    print(
        f"[{label}] Downloading bbox w={west:.6f} s={south:.6f} e={east:.6f} n={north:.6f} "
        f"(span {east-west:.5f}x{north-south:.5f})",
        flush=True,
    )

    t0 = time.time()
    try:
        raw = http_get(url, timeout=60, retries=2)
        root = ET.fromstring(raw)
        n_count = len(root.findall("node"))
        w_count = len(root.findall("way"))
        r_count = len(root.findall("relation"))
        an, aw, ar = merge_xml_into(root, nodes, ways, relations)
        dt = time.time() - t0
        print(
            f"  -> OK (OSM Export API) in {dt:.1f}s | {len(raw)/1024:.1f} KB | "
            f"tile: {n_count}n/{w_count}w/{r_count}r | new: +{an}n/+{aw}w/+{ar}r",
            flush=True,
        )
        tile_log.append(
            {
                "label": label,
                "bbox": bbox,
                "source": "osm_export_api",
                "bytes": len(raw),
                "nodes": n_count,
                "ways": w_count,
                "relations": r_count,
                "elapsed_s": round(dt, 2),
            }
        )
        time.sleep(0.5)
        return
    except urllib.error.HTTPError as e:
        err_msg = f"HTTP {e.code}"
        try:
            body = e.read().decode("utf-8", errors="replace").strip()
            if body:
                err_msg += f": {body[:200]}"
        except Exception:
            pass
        print(f"  -> Export API failed ({err_msg})", flush=True)
    except Exception as e:
        err_msg = str(e)
        print(f"  -> Export API failed ({err_msg})", flush=True)

    # Decide whether to subdivide or fall back to Overpass
    w_span = east - west
    h_span = north - south
    if depth < MAX_SUBDIVISION_DEPTH and max(w_span, h_span) > MIN_TILE_SPAN:
        print(f"  -> Subdividing [{label}] into 2x2 tiles (overlap={TILE_OVERLAP})...", flush=True)
        mid_lon = (west + east) / 2.0
        mid_lat = (south + north) / 2.0
        half_ov = TILE_OVERLAP / 2.0
        sub_boxes = [
            (f"{label}.SW", (west, south, mid_lon + half_ov, mid_lat + half_ov)),
            (f"{label}.SE", (mid_lon - half_ov, south, east, mid_lat + half_ov)),
            (f"{label}.NW", (west, mid_lat - half_ov, mid_lon + half_ov, north)),
            (f"{label}.NE", (mid_lon - half_ov, mid_lat - half_ov, east, north)),
        ]
        time.sleep(0.5)
        for sub_label, sub_bbox in sub_boxes:
            fetch_bbox_recursive(
                sub_bbox, depth + 1, sub_label, nodes, ways, relations, tile_log
            )
    else:
        print(f"  -> Falling back to Overpass API for [{label}]...", flush=True)
        t1 = time.time()
        root, ep = fetch_tile_overpass(bbox)
        n_count = len(root.findall("node"))
        w_count = len(root.findall("way"))
        r_count = len(root.findall("relation"))
        an, aw, ar = merge_xml_into(root, nodes, ways, relations)
        dt = time.time() - t1
        print(
            f"  -> OK (Overpass: {ep}) in {dt:.1f}s | "
            f"tile: {n_count}n/{w_count}w/{r_count}r | new: +{an}n/+{aw}w/+{ar}r",
            flush=True,
        )
        tile_log.append(
            {
                "label": label,
                "bbox": bbox,
                "source": f"overpass:{ep}",
                "bytes": 0,
                "nodes": n_count,
                "ways": w_count,
                "relations": r_count,
                "elapsed_s": round(dt, 2),
            }
        )
        time.sleep(1.0)


def write_merged_osm(
    out_path: Path,
    buffered_bbox: Dict[str, float],
    nodes: Dict[str, ET.Element],
    ways: Dict[str, ET.Element],
    relations: Dict[str, ET.Element],
) -> None:
    root = ET.Element(
        "osm",
        {
            "version": "0.6",
            "generator": "3d-Map-HaciOsman-Fetcher/1.0",
        },
    )
    ET.SubElement(
        root,
        "bounds",
        {
            "minlat": f"{buffered_bbox['south']:.7f}",
            "minlon": f"{buffered_bbox['west']:.7f}",
            "maxlat": f"{buffered_bbox['north']:.7f}",
            "maxlon": f"{buffered_bbox['east']:.7f}",
        },
    )

    for eid in sorted(nodes.keys(), key=lambda x: int(x)):
        root.append(nodes[eid])
    for eid in sorted(ways.keys(), key=lambda x: int(x)):
        root.append(ways[eid])
    for eid in sorted(relations.keys(), key=lambda x: int(x)):
        root.append(relations[eid])

    ET.indent(root, space=" ", level=0)
    tree = ET.ElementTree(root)
    tree.write(out_path, encoding="utf-8", xml_declaration=True)


def haversine_m(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(a))


def analyze_osm(osm_path: Path, tile_log: List[dict]) -> None:
    print("\n=== VERIFYING & ANALYZING MERGED OSM XML ===", flush=True)
    file_size = osm_path.stat().st_size
    tree = ET.parse(osm_path)
    root = tree.getroot()

    node_coords: Dict[str, Tuple[float, float]] = {}
    node_count = 0
    way_count = 0
    rel_count = 0

    bldg_ways = 0
    bldg_rels = 0
    bldg_height = 0
    bldg_levels = 0
    bldg_both_missing = 0
    mosques_ways = 0
    mosques_rels = 0
    mosques_nodes = 0
    pow_ways = 0
    pow_rels = 0
    pow_nodes = 0

    highway_counts: Counter = Counter()
    landuse_counts: Counter = Counter()
    leisure_counts: Counter = Counter()
    natural_counts: Counter = Counter()
    water_counts: Counter = Counter()
    waterway_counts: Counter = Counter()

    # Named roads accumulator
    road_ways: Dict[str, int] = defaultdict(int)
    road_types: Dict[str, Counter] = defaultdict(Counter)
    road_length_m: Dict[str, float] = defaultdict(float)
    road_lats: Dict[str, List[float]] = defaultdict(list)
    road_lons: Dict[str, List[float]] = defaultdict(list)

    bounds = root.find("bounds")
    bounds_str = dict(bounds.attrib) if bounds is not None else {}

    for elem in root:
        if elem.tag == "node":
            node_count += 1
            nid = elem.attrib["id"]
            if "lat" in elem.attrib and "lon" in elem.attrib:
                node_coords[nid] = (float(elem.attrib["lat"]), float(elem.attrib["lon"]))
            tags = {t.attrib["k"]: t.attrib["v"] for t in elem.findall("tag")}
            if tags.get("amenity") == "place_of_worship":
                pow_nodes += 1
                if tags.get("religion") == "muslim" or "cami" in tags.get("name", "").lower():
                    mosques_nodes += 1
            if "natural" in tags:
                natural_counts[f"node:{tags['natural']}"] += 1

        elif elem.tag == "way":
            way_count += 1
            tags = {t.attrib["k"]: t.attrib["v"] for t in elem.findall("tag")}
            nds = [nd.attrib["ref"] for nd in elem.findall("nd")]

            if "building" in tags:
                bldg_ways += 1
                has_h = "height" in tags
                has_l = "building:levels" in tags
                if has_h:
                    bldg_height += 1
                if has_l:
                    bldg_levels += 1
                if not has_h and not has_l:
                    bldg_both_missing += 1

            if tags.get("amenity") == "place_of_worship":
                pow_ways += 1
                if (
                    tags.get("religion") == "muslim"
                    or tags.get("building") == "mosque"
                    or "cami" in tags.get("name", "").lower()
                ):
                    mosques_ways += 1
            elif tags.get("building") == "mosque":
                mosques_ways += 1

            if "highway" in tags:
                hw = tags["highway"]
                highway_counts[hw] += 1
                name = tags.get("name")
                if name:
                    road_ways[name] += 1
                    road_types[name][hw] += 1
                    prev: Optional[Tuple[float, float]] = None
                    for nid in nds:
                        pt = node_coords.get(nid)
                        if pt is not None:
                            road_lats[name].append(pt[0])
                            road_lons[name].append(pt[1])
                            if prev is not None:
                                road_length_m[name] += haversine_m(
                                    prev[0], prev[1], pt[0], pt[1]
                                )
                            prev = pt
                        else:
                            prev = None

            if "landuse" in tags:
                landuse_counts[tags["landuse"]] += 1
            if "leisure" in tags:
                leisure_counts[tags["leisure"]] += 1
            if "natural" in tags:
                natural_counts[tags["natural"]] += 1
            if "water" in tags:
                water_counts[tags["water"]] += 1
            if "waterway" in tags:
                waterway_counts[tags["waterway"]] += 1

        elif elem.tag == "relation":
            rel_count += 1
            tags = {t.attrib["k"]: t.attrib["v"] for t in elem.findall("tag")}
            is_mp = tags.get("type") == "multipolygon"
            if "building" in tags and is_mp:
                bldg_rels += 1
                if "height" in tags:
                    bldg_height += 1
                if "building:levels" in tags:
                    bldg_levels += 1
            elif "building" in tags:
                # Non-multipolygon building relation (e.g. type=building)
                bldg_rels += 1
            if tags.get("amenity") == "place_of_worship":
                pow_rels += 1
                if (
                    tags.get("religion") == "muslim"
                    or tags.get("building") == "mosque"
                    or "cami" in tags.get("name", "").lower()
                ):
                    mosques_rels += 1
            if "landuse" in tags:
                landuse_counts[f"rel:{tags['landuse']}"] += 1
            if "leisure" in tags:
                leisure_counts[f"rel:{tags['leisure']}"] += 1
            if "natural" in tags:
                natural_counts[f"rel:{tags['natural']}"] += 1
            if "water" in tags:
                water_counts[f"rel:{tags['water']}"] += 1

    print(f"File: {osm_path}")
    print(f"Size: {file_size:,} bytes ({file_size / (1024 * 1024):.2f} MB)")
    print(f"Bounds: {bounds_str}")
    print(f"Valid XML: YES")
    print(f"Elements: {node_count:,} nodes, {way_count:,} ways, {rel_count:,} relations")

    print("\n--- Buildings & Places of Worship ---")
    print(f"Building ways: {bldg_ways:,}")
    print(f"Building relations: {bldg_rels:,}")
    print(f"Total buildings (ways + rels): {bldg_ways + bldg_rels:,}")
    print(f"With height tag: {bldg_height:,}")
    print(f"With building:levels tag: {bldg_levels:,}")
    print(f"Ways missing both height and building:levels: {bldg_both_missing:,}")
    print(
        f"amenity=place_of_worship: {pow_ways} ways, {pow_rels} rels, {pow_nodes} nodes"
    )
    print(
        f"Mosques (muslim / building=mosque / 'cami' in name): "
        f"{mosques_ways} ways, {mosques_rels} rels, {mosques_nodes} nodes"
    )

    print("\n--- Highways by type ---")
    for hw, cnt in highway_counts.most_common():
        print(f"  {hw}: {cnt}")
    print(f"  TOTAL highway ways: {sum(highway_counts.values())}")

    print("\n--- Landuse ---")
    for k, cnt in landuse_counts.most_common():
        print(f"  {k}: {cnt}")
    print(f"  TOTAL landuse: {sum(landuse_counts.values())}")

    print("\n--- Leisure ---")
    for k, cnt in leisure_counts.most_common():
        print(f"  {k}: {cnt}")
    print(f"  TOTAL leisure: {sum(leisure_counts.values())}")

    print("\n--- Natural ---")
    for k, cnt in natural_counts.most_common():
        print(f"  {k}: {cnt}")
    print(f"  TOTAL natural: {sum(natural_counts.values())}")

    print("\n--- Water & Waterway ---")
    for k, cnt in water_counts.most_common():
        print(f"  water={k}: {cnt}")
    for k, cnt in waterway_counts.most_common():
        print(f"  waterway={k}: {cnt}")
    print(f"  TOTAL water tags: {sum(water_counts.values())}, waterway tags: {sum(waterway_counts.values())}")

    print("\n--- Top 10 Named Roads (by total length) ---")
    ranked_len = sorted(road_length_m.items(), key=lambda kv: kv[1], reverse=True)[:10]
    for idx, (name, length_m) in enumerate(ranked_len, 1):
        lats = road_lats[name]
        lons = road_lons[name]
        clat = (min(lats) + max(lats)) / 2.0
        clon = (min(lons) + max(lons)) / 2.0
        top_type = road_types[name].most_common(1)[0][0]
        print(
            f"  {idx:2d}. {name} ({top_type}) | {road_ways[name]} ways | "
            f"{length_m:.0f} m | center=({clat:.6f}, {clon:.6f})"
        )

    print("\n--- Top 10 Named Roads (by way count) ---")
    ranked_cnt = sorted(road_ways.items(), key=lambda kv: (kv[1], road_length_m[kv[0]]), reverse=True)[:10]
    for idx, (name, cnt) in enumerate(ranked_cnt, 1):
        lats = road_lats[name]
        lons = road_lons[name]
        clat = (min(lats) + max(lats)) / 2.0
        clon = (min(lons) + max(lons)) / 2.0
        top_type = road_types[name].most_common(1)[0][0]
        print(
            f"  {idx:2d}. {name} ({top_type}) | {cnt} ways | "
            f"{road_length_m[name]:.0f} m | center=({clat:.6f}, {clon:.6f})"
        )

    print("\n--- Tile Download Sources ---")
    export_tiles = [t for t in tile_log if t["source"] == "osm_export_api"]
    overpass_tiles = [t for t in tile_log if t["source"] != "osm_export_api"]
    print(f"Total successful tiles: {len(tile_log)}")
    print(f"  OSM Export API tiles: {len(export_tiles)}")
    print(f"  Overpass fallback tiles: {len(overpass_tiles)}")
    for t in tile_log:
        w, s, e, n = t["bbox"]
        print(
            f"  [{t['label']}] {t['source']} | ({w:.6f},{s:.6f},{e:.6f},{n:.6f}) | "
            f"{t['nodes']}n/{t['ways']}w/{t['relations']}r | {t['elapsed_s']}s"
        )


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Fetch relation boundary and write boundary.json
    rel_root, rel_source = fetch_relation_full(RELATION_ID)
    print(f"Boundary relation fetched via: {rel_source}", flush=True)
    name, center, outer_rings = stitch_outer_rings(rel_root, RELATION_ID)

    all_lats = [pt[0] for ring in outer_rings for pt in ring]
    all_lons = [pt[1] for ring in outer_rings for pt in ring]
    exact_bbox = {
        "south": round(min(all_lats), 7),
        "north": round(max(all_lats), 7),
        "west": round(min(all_lons), 7),
        "east": round(max(all_lons), 7),
    }
    buffered_bbox = {
        "south": round(exact_bbox["south"] - LAT_BUFFER, 7),
        "north": round(exact_bbox["north"] + LAT_BUFFER, 7),
        "west": round(exact_bbox["west"] - LON_BUFFER, 7),
        "east": round(exact_bbox["east"] + LON_BUFFER, 7),
    }

    boundary_payload = {
        "relationId": RELATION_ID,
        "name": name,
        "center": center,
        "bbox": exact_bbox,
        "bufferedBbox": buffered_bbox,
        "outerRings": outer_rings,
    }
    with BOUNDARY_PATH.open("w", encoding="utf-8") as f:
        json.dump(boundary_payload, f, ensure_ascii=False, indent=2)
    print(
        f"Saved boundary to {BOUNDARY_PATH} "
        f"({len(outer_rings)} outer ring(s), {[len(r) for r in outer_rings]} pts)",
        flush=True,
    )
    print(f"Exact bbox:    {exact_bbox}", flush=True)
    print(f"Buffered bbox: {buffered_bbox}", flush=True)
    print(f"Center:        {center}", flush=True)

    # 2. Download .osm data across buffered bbox (recursive subdivision if needed)
    nodes: Dict[str, ET.Element] = {}
    ways: Dict[str, ET.Element] = {}
    relations: Dict[str, ET.Element] = {}
    tile_log: List[dict] = []

    bbox_tuple: BBox = (
        buffered_bbox["west"],
        buffered_bbox["south"],
        buffered_bbox["east"],
        buffered_bbox["north"],
    )
    fetch_bbox_recursive(bbox_tuple, 0, "root", nodes, ways, relations, tile_log)

    # Also merge boundary relation elements so the admin boundary itself is guaranteed complete
    an, aw, ar = merge_xml_into(rel_root, nodes, ways, relations)
    if an or aw or ar:
        print(
            f"Merged missing boundary relation elements: +{an}n/+{aw}w/+{ar}r",
            flush=True,
        )

    # 3. Write merged .osm XML
    write_merged_osm(OSM_PATH, buffered_bbox, nodes, ways, relations)
    print(f"\nWrote merged OSM XML to {OSM_PATH}", flush=True)

    # 4. Verify & print detailed stats
    analyze_osm(OSM_PATH, tile_log)
    return 0


if __name__ == "__main__":
    sys.exit(main())
