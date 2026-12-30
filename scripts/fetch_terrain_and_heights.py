#!/usr/bin/env python3
"""Fetch real Copernicus DEM GLO-30 terrain & Overture Maps building heights
for Hacı Osman Mahallesi, Körfez, Kocaeli.

Outputs:
  public/data/terrain_heightmap.bin   (Float32 little-endian, meters relative to origin)
  public/data/terrain_meta.json       (Grid bounds, source, license, vertical accuracy, cross-check)
  public/data/building_heights_ext.json (OSM + Overture IoU-matched heights & stats)

Caches downloaded source data under .cache/ (relative to repo root).
"""

from __future__ import annotations

import json
import math
import os
import struct
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter
from shapely.geometry import Polygon
from shapely.strtree import STRtree

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "public" / "data"
CACHE_DIR = ROOT / ".cache" / "dem"
OSM_PATH = DATA_DIR / "haci-osman.osm"
BOUNDARY_PATH = DATA_DIR / "boundary.json"
MANIFEST_PATH = DATA_DIR / "facades_manifest.json"

ORIGIN_LAT = 40.7756993
ORIGIN_LON = 29.7462822
EARTH_R = 6378137.0
COS_LAT0 = math.cos(math.radians(ORIGIN_LAT))

DEM_URL = (
    "https://copernicus-dem-30m.s3.amazonaws.com/"
    "Copernicus_DSM_COG_10_N40_00_E029_00_DEM/"
    "Copernicus_DSM_COG_10_N40_00_E029_00_DEM.tif"
)
DEM_FILE = CACHE_DIR / "Copernicus_DSM_COG_10_N40_00_E029_00_DEM.tif"
OVERTURE_RELEASE = "2026-12-16.0"

# Terrain grid in local meters around origin (covers entire OSM extent + horizon margin)
GRID_MIN_X = -2200.0
GRID_MAX_X = 2800.0
GRID_MIN_Z = -1800.0
GRID_MAX_Z = 1800.0
GRID_STEP = 25.0  # 201 x 145 = 29,145 float32 samples (~114 KB)


def latlon_to_local(lat: float, lon: float) -> tuple[float, float]:
    x = math.radians(lon - ORIGIN_LON) * EARTH_R * COS_LAT0
    z = -math.radians(lat - ORIGIN_LAT) * EARTH_R
    return x, z


def local_to_latlon(x: float, z: float) -> tuple[float, float]:
    lat = ORIGIN_LAT - math.degrees(z / EARTH_R)
    lon = ORIGIN_LON + math.degrees(x / (EARTH_R * COS_LAT0))
    return lat, lon


def ensure_dem_file() -> Path:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    if DEM_FILE.exists() and DEM_FILE.stat().st_size > 1_000_000:
        return DEM_FILE
    print(f"Downloading Copernicus DEM GLO-30 -> {DEM_FILE}")
    req = urllib.request.Request(DEM_URL, headers={"User-Agent": "3d-map-korfez/1.0"})
    with urllib.request.urlopen(req, timeout=120) as resp, open(DEM_FILE, "wb") as out:
        out.write(resp.read())
    return DEM_FILE


def read_copernicus_geotiff_meta_and_data(tif_path: Path):
    import tifffile

    with tifffile.TiffFile(str(tif_path)) as tif:
        page = tif.pages[0]
        arr = page.asarray().astype(np.float64)
        # GeoTIFF tags: ModelPixelScaleTag (33550), ModelTiepointTag (33922)
        scale_tag = page.tags.get("ModelPixelScaleTag")
        tie_tag = page.tags.get("ModelTiepointTag")
        if scale_tag is None or tie_tag is None:
            raise RuntimeError("Missing GeoTIFF tiepoint/scale tags in DEM file")
        sx, sy, _ = scale_tag.value
        i0, j0, _, lon0, lat0, _ = tie_tag.value
    # In Copernicus COG, PixelIsPoint (or top-left center at lon0, lat0)
    return arr, float(lon0), float(lat0), float(sx), float(sy)


def sample_bilinear(arr: np.ndarray, lon0: float, lat0: float, sx: float, sy: float, lat: float, lon: float) -> float:
    h, w = arr.shape
    col = (lon - lon0) / sx
    row = (lat0 - lat) / sy
    col = max(0.0, min(w - 1.001, col))
    row = max(0.0, min(h - 1.001, row))
    c0 = int(math.floor(col))
    r0 = int(math.floor(row))
    fc = col - c0
    fr = row - r0
    v00 = arr[r0, c0]
    v10 = arr[r0, c0 + 1]
    v01 = arr[r0 + 1, c0]
    v11 = arr[r0 + 1, c0 + 1]
    return float((1 - fr) * ((1 - fc) * v00 + fc * v10) + fr * ((1 - fc) * v01 + fc * v11))


def cross_check_eudem(points_local: list[tuple[str, float, float]], arr, lon0, lat0, sx, sy):
    latlons = [local_to_latlon(x, z) for _, x, z in points_local]
    loc_str = "|".join(f"{lat:.6f},{lon:.6f}" for lat, lon in latlons)
    url = f"https://api.opentopodata.org/v1/eudem25m?locations={loc_str}"
    checks = []
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "3d-map-korfez/1.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode())
        results = data.get("results", [])
        for (label, x, z), (lat, lon), res in zip(points_local, latlons, results):
            cop = sample_bilinear(arr, lon0, lat0, sx, sy, lat, lon)
            eu = res.get("elevation")
            checks.append({
                "label": label,
                "x": round(x, 1),
                "z": round(z, 1),
                "lat": round(lat, 6),
                "lon": round(lon, 6),
                "copernicus_glo30_m": round(cop, 2),
                "eudem25m_m": round(eu, 2) if eu is not None else None,
                "diff_m": round(cop - eu, 2) if eu is not None else None,
            })
    except Exception as exc:
        print(f"EU-DEM cross-check warning: {exc}")
    return checks


def build_terrain():
    tif_path = ensure_dem_file()
    arr, lon0, lat0, sx, sy = read_copernicus_geotiff_meta_and_data(tif_path)
    print(f"Copernicus DEM shape={arr.shape}, origin=({lat0:.5f},{lon0:.5f}), scale=({sy:.7f},{sx:.7f})")

    cols = int(round((GRID_MAX_X - GRID_MIN_X) / GRID_STEP)) + 1
    rows = int(round((GRID_MAX_Z - GRID_MIN_Z) / GRID_STEP)) + 1
    raw_grid = np.zeros((rows, cols), dtype=np.float64)

    for r in range(rows):
        z = GRID_MIN_Z + r * GRID_STEP
        for c in range(cols):
            x = GRID_MIN_X + c * GRID_STEP
            lat, lon = local_to_latlon(x, z)
            elev = sample_bilinear(arr, lon0, lat0, sx, sy, lat, lon)
            raw_grid[r, c] = elev

    # Clamp invalid sea/nodata values below 0 to 0m (İzmit Körfezi sea level)
    raw_grid = np.where(np.isfinite(raw_grid), np.maximum(0.0, raw_grid), 0.0)

    # Gentle Gaussian smoothing (sigma=1.15 cells ≈ 28.75 m) to suppress 30 m DSM
    # building/tree canopy leakage along urban streets without flattening macro slopes.
    smooth_sigma_cells = 1.15
    smooth_grid = gaussian_filter(raw_grid, sigma=smooth_sigma_cells, mode="nearest")

    # Compute exact elevation at neighborhood origin (0, 0) from smoothed DEM
    origin_elev = sample_bilinear(arr, lon0, lat0, sx, sy, ORIGIN_LAT, ORIGIN_LON)
    # Sample origin on smooth grid too for consistency
    ci0 = int(round((0.0 - GRID_MIN_X) / GRID_STEP))
    ri0 = int(round((0.0 - GRID_MIN_Z) / GRID_STEP))
    origin_smooth = float(smooth_grid[ri0, ci0])

    # Convert to relative height in meters (0.0 at neighborhood origin)
    rel_grid = (smooth_grid - origin_smooth).astype(np.float32)

    # Check Bağdat Caddesi slope & D-100 elevation stats
    raw_min, raw_max = float(raw_grid.min()), float(raw_grid.max())
    rel_min, rel_max = float(rel_grid.min()), float(rel_grid.max())
    delta_rms = float(np.sqrt(np.mean((smooth_grid - raw_grid) ** 2)))
    delta_max = float(np.max(np.abs(smooth_grid - raw_grid)))

    # Control points cross-check with EU-DEM 25m
    control_pts = [
        ("center_origin", 0.0, 0.0),
        ("bagdat_proto_east", -575.0, -60.0),
        ("bagdat_proto_mid", -665.0, -68.0),
        ("bagdat_proto_west", -745.0, -76.0),
        ("d100_tunnel_west", -74.0, 244.0),
        ("d100_tunnel_east", -2.0, 240.0),
        ("north_hill", 0.0, -800.0),
        ("south_coast_dir", 0.0, 800.0),
    ]
    cross_check = cross_check_eudem(control_pts, arr, lon0, lat0, sx, sy)

    # Also compute exact raw vs smoothed values along Bağdat Caddesi prototype corridor
    proto_samples = []
    for x in range(-760, -555, 25):
        z = -74.0 + (x + 740.0) * (16.0 / 180.0)
        lat, lon = local_to_latlon(float(x), float(z))
        raw_h = sample_bilinear(arr, lon0, lat0, sx, sy, lat, lon)
        gx = (x - GRID_MIN_X) / GRID_STEP
        gz = (z - GRID_MIN_Z) / GRID_STEP
        c0 = max(0, min(cols - 2, int(gx)))
        r0 = max(0, min(rows - 2, int(gz)))
        fc, fr = gx - c0, gz - r0
        sm_rel = float(
            (1 - fr) * ((1 - fc) * rel_grid[r0, c0] + fc * rel_grid[r0, c0 + 1])
            + fr * ((1 - fc) * rel_grid[r0 + 1, c0] + fc * rel_grid[r0 + 1, c0 + 1])
        )
        proto_samples.append({
            "x": x,
            "z": round(z, 1),
            "raw_asl_m": round(raw_h, 2),
            "smooth_rel_m": round(sm_rel, 2),
        })

    # Write binary heightmap (Float32 little-endian, row-major [row=z][col=x])
    bin_path = DATA_DIR / "terrain_heightmap.bin"
    with open(bin_path, "wb") as f:
        f.write(rel_grid.astype("<f4").tobytes())

    meta = {
        "source": "Copernicus DEM GLO-30 (COP-DEM_GLO-30-DGED, TanDEM-X DSM)",
        "sourceUrl": DEM_URL,
        "resolutionM": 30,
        "gridStepM": GRID_STEP,
        "verticalDatum": "EGM2008 geoid (meters)",
        "verticalAccuracy": "~4 m absolute LE90, ~2 m relative (DSM includes trees/buildings)",
        "dataDate": "2010-2015 (TanDEM-X acquisition, Copernicus 2021-2023 COG release)",
        "license": "Copernicus Free & Open — © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA",
        "limitations": [
            "30 m DSM (Digital Surface Model), NOT cm-level survey DTM.",
            "Tree canopies and dense urban blocks bias raw elevation upward; Gaussian smoothing mitigates street-level bumps.",
            "D-100 underpass/tunnel (OSM ways 841022980 & 841022982) is represented via explicit road trench carving in terrain.js rather than 30 m DEM."
        ],
        "originLat": ORIGIN_LAT,
        "originLon": ORIGIN_LON,
        "originRawAslM": round(origin_elev, 2),
        "originSmoothAslM": round(origin_smooth, 2),
        "minX": GRID_MIN_X,
        "maxX": GRID_MAX_X,
        "minZ": GRID_MIN_Z,
        "maxZ": GRID_MAX_Z,
        "cols": cols,
        "rows": rows,
        "rawMinAslM": round(raw_min, 2),
        "rawMaxAslM": round(raw_max, 2),
        "relMinM": round(rel_min, 2),
        "relMaxM": round(rel_max, 2),
        "smoothing": {
            "method": "gaussian_filter",
            "sigmaCells": smooth_sigma_cells,
            "sigmaMeters": round(smooth_sigma_cells * GRID_STEP, 2),
            "rmsAdjustmentM": round(delta_rms, 2),
            "maxAdjustmentM": round(delta_max, 2),
        },
        "d100Underpass": {
            "osmWays": ["841022980", "841022982"],
            "xStart": -74.0,
            "xEnd": -2.0,
            "zCenter": 241.5,
            "rampLenM": 75.0,
            "depthM": 5.4,
            "halfWidthM": 16.0,
            "note": "Explicit gentle depression preserved for existing D-100 tunnel ways; surrounding DEM stays smooth."
        },
        "file": "data/terrain_heightmap.bin",
        "format": "float32le",
        "bytes": bin_path.stat().st_size,
        "crossCheckEuDem25m": cross_check,
        "prototypeCorridorSamples": proto_samples,
    }

    meta_path = DATA_DIR / "terrain_meta.json"
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {bin_path} ({bin_path.stat().st_size / 1024:.1f} KB) & {meta_path}")
    print(f"  Elevation ASL: {raw_min:.1f}m .. {raw_max:.1f}m (origin smooth={origin_smooth:.1f}m, rel={rel_min:.1f}..{rel_max:.1f}m)")
    print(f"  Smoothing delta RMS={delta_rms:.2f}m max={delta_max:.2f}m")
    for c in cross_check:
        print(f"  X-check {c['label']}: cop={c['copernicus_glo30_m']}m eu25={c['eudem25m_m']}m diff={c['diff_m']}m")
    return meta


def parse_metric(val) -> float | None:
    if val is None:
        return None
    s = str(val).strip().replace(",", ".")
    out = ""
    for ch in s:
        if ch.isdigit() or ch == "." or (ch == "-" and not out):
            out += ch
        elif out:
            break
    try:
        v = float(out)
        return v if math.isfinite(v) and v > 0 else None
    except ValueError:
        return None


def parse_osm_buildings():
    tree = ET.parse(str(OSM_PATH))
    root = tree.getroot()
    nodes = {n.attrib["id"]: (float(n.attrib["lat"]), float(n.attrib["lon"])) for n in root.findall("node")}
    buildings = []

    for w in root.findall("way"):
        tags = {t.attrib["k"]: t.attrib["v"] for t in w.findall("tag")}
        if "building" not in tags:
            continue
        nd_refs = [nd.attrib["ref"] for nd in w.findall("nd")]
        coords = []
        for ref in nd_refs:
            if ref in nodes:
                lat, lon = nodes[ref]
                coords.append(latlon_to_local(lat, lon))
        if len(coords) < 4:
            continue
        try:
            poly = Polygon(coords)
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.is_empty or poly.area < 4.0:
                continue
        except Exception:
            continue
        c = poly.centroid
        buildings.append({
            "id": f"way_{w.attrib['id']}",
            "osm_way_id": w.attrib["id"],
            "tags": tags,
            "poly": poly,
            "cx": c.x,
            "cz": c.y,
            "area": poly.area,
        })
    return buildings


def fetch_overture_buildings(bbox):
    import duckdb
    from shapely import wkb

    min_lon, min_lat, max_lon, max_lat = bbox
    con = duckdb.connect()
    con.execute("INSTALL spatial; LOAD spatial; INSTALL httpfs; LOAD httpfs;")
    con.execute("SET s3_region='us-west-2';")
    query = f"""
        SELECT
            id,
            height,
            num_floors,
            has_parts,
            facade_color,
            facade_material,
            roof_shape,
            roof_color,
            roof_material,
            sources,
            ST_AsWKB(geometry) AS geom_wkb
        FROM read_parquet(
            's3://overturemaps-us-west-2/release/{OVERTURE_RELEASE}/theme=buildings/type=building/*',
            hive_partitioning=1
        )
        WHERE bbox.xmin <= {max_lon} AND bbox.xmax >= {min_lon}
          AND bbox.ymin <= {max_lat} AND bbox.ymax >= {min_lat}
    """
    rows = con.execute(query).fetchall()
    feats = []
    for row in rows:
        oid, height, num_floors, has_parts, fcol, fmat, rshape, rcol, rmat, sources, gwkb = row
        try:
            geom = wkb.loads(bytes(gwkb))
            if geom.geom_type not in ("Polygon", "MultiPolygon"):
                continue
            # Project lon/lat rings into local meter coordinates for exact IoU matching
            def proj_ring(ring):
                return [latlon_to_local(lat, lon) for lon, lat in ring]
            if geom.geom_type == "Polygon":
                poly = Polygon(proj_ring(geom.exterior.coords), [proj_ring(h.coords) for h in geom.interiors])
            else:
                parts = [Polygon(proj_ring(g.exterior.coords)) for g in geom.geoms if g.geom_type == "Polygon"]
                poly = max(parts, key=lambda p: p.area) if parts else None
            if poly is None:
                continue
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.is_empty:
                continue
            src_names = sorted({s.get("dataset", "") for s in (sources or []) if isinstance(s, dict) and s.get("dataset")})
            feats.append({
                "id": oid,
                "height": float(height) if height is not None else None,
                "num_floors": int(num_floors) if num_floors is not None else None,
                "has_parts": bool(has_parts) if has_parts is not None else False,
                "facade_color": fcol,
                "facade_material": fmat,
                "roof_shape": rshape,
                "roof_color": rcol,
                "roof_material": rmat,
                "sources": src_names,
                "poly": poly,
                "cx": poly.centroid.x,
                "cz": poly.centroid.y,
            })
        except Exception:
            continue
    return feats


def build_heights_dataset():
    osm_buildings = parse_osm_buildings()
    print(f"Parsed {len(osm_buildings)} OSM building ways")

    pano_heights = {}
    if MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        pano_heights = manifest.get("buildingHeights", {})

    # Buffered bbox for Hacı Osman
    bbox = (29.7320, 40.7668, 29.7720, 40.7888)
    print(f"Querying Overture Maps release {OVERTURE_RELEASE} for bbox={bbox}...")
    ov_feats = fetch_overture_buildings(bbox)
    print(f"Fetched {len(ov_feats)} Overture building footprints")

    # Build spatial index on Overture polygons
    ov_polys = [f["poly"] for f in ov_feats]
    tree = STRtree(ov_polys)
    used_ov = set()

    entries = {}
    stats = {
        "totalOsmBuildings": len(osm_buildings),
        "totalOvertureInBbox": len(ov_feats),
        "matchedOvertureFootprints": 0,
        "osmHeightCount": 0,
        "osmLevelsCount": 0,
        "overtureHeightCount": 0,
        "overtureFloorsCount": 0,
        "overtureOnlyAdditionalHeight": 0,
        "overtureOnlyAdditionalFloors": 0,
        "hasPartsCount": 0,
        "panoramaxMeasuredCount": 0,
        "unmatchedCount": 0,
        "estimatedFallbackCount": 0,
        "confidenceDistribution": {
            "high": 0,    # explicit OSM height / building:levels or verified Panoramax
            "medium": 0,  # Overture height/floors from non-OSM source
            "low": 0,     # heuristic fallback (no external height)
        },
        "overtureSourceDatasets": {},
        "meanMatchIoU": 0.0,
    }

    iou_sum = 0.0
    for b in osm_buildings:
        bid = b["id"]
        tags = b["tags"]
        osm_h = parse_metric(tags.get("height"))
        osm_lv = parse_metric(tags.get("building:levels"))
        pano_h = pano_heights.get(bid)

        # Match best unused Overture footprint via IoU + centroid distance
        cand_idxs = tree.query(b["poly"])
        best_idx = None
        best_score = 0.0
        best_iou = 0.0
        for idx in cand_idxs:
            if idx in used_ov:
                continue
            of = ov_feats[idx]
            inter = b["poly"].intersection(of["poly"]).area
            if inter <= 0:
                continue
            union = b["poly"].union(of["poly"]).area
            iou = inter / union if union > 0 else 0.0
            dist = math.hypot(b["cx"] - of["cx"], b["cz"] - of["cz"])
            if iou >= 0.35 or (iou >= 0.2 and dist < 6.0):
                score = iou - dist * 0.01
                if score > best_score:
                    best_score = score
                    best_iou = iou
                    best_idx = idx

        ov_match = None
        if best_idx is not None:
            ov_match = ov_feats[best_idx]
            used_ov.add(best_idx)
            stats["matchedOvertureFootprints"] += 1
            iou_sum += best_iou
            if ov_match["has_parts"]:
                stats["hasPartsCount"] += 1
            for ds in ov_match["sources"]:
                stats["overtureSourceDatasets"][ds] = stats["overtureSourceDatasets"].get(ds, 0) + 1

        if osm_h is not None:
            stats["osmHeightCount"] += 1
        if osm_lv is not None:
            stats["osmLevelsCount"] += 1
        if ov_match and ov_match["height"] is not None:
            stats["overtureHeightCount"] += 1
            if osm_h is None:
                stats["overtureOnlyAdditionalHeight"] += 1
        if ov_match and ov_match["num_floors"] is not None:
            stats["overtureFloorsCount"] += 1
            if osm_lv is None:
                stats["overtureOnlyAdditionalFloors"] += 1

        # Determine source priority & confidence
        rec = {}
        if osm_h is not None:
            rec["height"] = round(osm_h, 2)
            rec["source"] = "osm_height"
            rec["confidence"] = "high"
            stats["confidenceDistribution"]["high"] += 1
        elif osm_lv is not None:
            rec["num_floors"] = int(round(osm_lv))
            rec["height"] = round(osm_lv * 3.2 + 1.2, 2)
            rec["source"] = "osm_levels"
            rec["confidence"] = "high"
            stats["confidenceDistribution"]["high"] += 1
        elif ov_match and ov_match["height"] is not None:
            rec["height"] = round(ov_match["height"], 2)
            rec["source"] = "overture_height"
            rec["confidence"] = "medium"
            stats["confidenceDistribution"]["medium"] += 1
        elif ov_match and ov_match["num_floors"] is not None:
            rec["num_floors"] = int(ov_match["num_floors"])
            rec["height"] = round(ov_match["num_floors"] * 3.2 + 1.2, 2)
            rec["source"] = "overture_floors"
            rec["confidence"] = "medium"
            stats["confidenceDistribution"]["medium"] += 1
        elif pano_h is not None:
            rec["height"] = round(float(pano_h), 2)
            rec["source"] = "panoramax_measured"
            rec["confidence"] = "high"
            stats["panoramaxMeasuredCount"] += 1
            stats["confidenceDistribution"]["high"] += 1
        else:
            stats["estimatedFallbackCount"] += 1
            stats["confidenceDistribution"]["low"] += 1
            rec["source"] = "heuristic"
            rec["confidence"] = "low"

        if ov_match:
            rec["iou"] = round(best_iou, 3)
            rec["overture_id"] = ov_match["id"]
            if ov_match["has_parts"]:
                rec["has_parts"] = True
            if ov_match["facade_material"]:
                rec["facade_material"] = ov_match["facade_material"]
            if ov_match["facade_color"]:
                rec["facade_color"] = ov_match["facade_color"]
            if ov_match["roof_shape"]:
                rec["roof_shape"] = ov_match["roof_shape"]
            if ov_match["roof_material"]:
                rec["roof_material"] = ov_match["roof_material"]
            if ov_match["roof_color"]:
                rec["roof_color"] = ov_match["roof_color"]
        else:
            stats["unmatchedCount"] += 1

        # Store only enriched records (keep JSON compact while retaining exact counts in stats)
        if rec["source"] != "heuristic" or ov_match is not None:
            entries[bid] = rec

    if stats["matchedOvertureFootprints"] > 0:
        stats["meanMatchIoU"] = round(iou_sum / stats["matchedOvertureFootprints"], 3)

    payload = {
        "schemaVersion": 1,
        "source": f"Overture Maps Buildings release {OVERTURE_RELEASE} + OSM (haci-osman.osm) + Panoramax",
        "license": "Overture Maps Buildings: ODbL 1.0 (OSM-derived) / CC-BY-4.0 / CDLA-Permissive-2.0 depending on source dataset",
        "ghslReference": {
            "dataset": "GHS-BUILT-H AGH E2018 R2023A (100 m global grid)",
            "reachable": True,
            "usedForPerBuildingHeights": False,
            "note": "100 m raster average is suitable ONLY for regional density/height validation, never assigned as individual building height."
        },
        "bbox": {
            "minLon": bbox[0],
            "minLat": bbox[1],
            "maxLon": bbox[2],
            "maxLat": bbox[3],
        },
        "stats": stats,
        "buildings": entries,
    }

    out_path = DATA_DIR / "building_heights_ext.json"
    out_path.write_text(json.dumps(payload, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {out_path} ({out_path.stat().st_size / 1024:.1f} KB)")
    print("Stats:", json.dumps(stats, indent=2, ensure_ascii=False))
    return payload


if __name__ == "__main__":
    build_terrain()
    build_heights_dataset()
