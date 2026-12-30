#!/usr/bin/env python3
"""
Extract real CC-BY-SA-4.0 visual assets from Panoramax 360° street-level imagery
for Hacı Osman Mahallesi, Körfez, Kocaeli:
  1. public/data/underpass/retaining_wall.jpg  (D-100 fluted concrete + medallion)
  2. public/data/underpass/tunnel_soffit.jpg   (D-100 ribbed precast concrete ceiling)
  3. public/data/facades_atlas_*.jpg           (rectified 1-to-1 building facades)
  4. public/data/facades_manifest.json         (geometric edge -> atlas UV + real heights)

All source imagery comes from open Panoramax CC-BY-SA-4.0 sequences captured
in May–June 2026 along Bağdat Caddesi, D-100, and nearby Körfez streets.
"""

import json
import math
import os
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OSM_PATH = ROOT / "public" / "data" / "haci-osman.osm"
OUT_DATA = ROOT / "public" / "data"
OUT_UNDERPASS = OUT_DATA / "underpass"

CACHE_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/"
    "0de94e22-1625-4f63-be8c-ea59a8fa6e48/scratch/pano_cache"
)
PREVIEW_DIR = CACHE_DIR.parent

# Must match src/scene/config.js MAP_CONFIG & src/scene/projection.js WGS84 math
ORIGIN_LAT = 40.7756993
ORIGIN_LON = 29.7462822
PHI = math.radians(ORIGIN_LAT)
METERS_PER_DEG_LAT = (
    111132.92 - 559.82 * math.cos(2 * PHI) + 1.175 * math.cos(4 * PHI) - 0.0023 * math.cos(6 * PHI)
)
METERS_PER_DEG_LON = (
    111412.84 * math.cos(PHI) - 93.5 * math.cos(3 * PHI) + 0.118 * math.cos(5 * PHI)
)

BBOX_MIN_LAT, BBOX_MAX_LAT = 40.7673, 40.7882
BBOX_MIN_LON, BBOX_MAX_LON = 29.7325, 29.7716

PANORAMAX_COLLECTIONS = [
    "f26bf26f-a52d-4324-94e1-8c97aa22e95a",  # Bağdat Caddesi (2026-06-14)
    "8e82f0d2-846e-485c-ba29-79271dfb8880",  # East Bağdat / Körfez (2026-06-14)
    "1b671612-6c91-4f71-8ed6-b79e7dbf2d0b",  # West corridor (2026-06-14)
    "b35b78cc-e4cf-48e0-ac52-57349725643f",  # D-100 corridor & battı çıktı (2026-05-10)
]

# D-100 trench corridor bounds in local XZ (cameras inside are ~5.6m below street level)
def d100_trench_camera_y(x, z):
    # Check rough distance to D-100 centerline: runs from (-300, 213) to (225, 270)
    if -305 <= x <= 230:
        expected_z = 240.0 + (x + 35.0) * 0.11
        if abs(z - expected_z) < 18.0:
            if -74 <= x <= -1:
                return -5.6
            if -300 <= x < -74:
                t = (x - (-300.0)) / (-74.0 - (-300.0))
                return 0.17 + (-5.6 - 0.17) * (0.5 - 0.5 * math.cos(t * math.pi))
            if -1 < x <= 225:
                t = (x - (-1.0)) / (225.0 - (-1.0))
                return -5.6 + (0.17 - (-5.6)) * (0.5 - 0.5 * math.cos(t * math.pi))
    return 0.17


def latlon_to_local(lat, lon):
    x = (lon - ORIGIN_LON) * METERS_PER_DEG_LON
    z = -(lat - ORIGIN_LAT) * METERS_PER_DEG_LAT
    return x, z


def signed_area_2d(pts):
    area = 0.0
    n = len(pts)
    for i in range(n):
        a = pts[i]
        b = pts[(i + 1) % n]
        area += a[0] * b[1] - b[0] * a[1]
    return area * 0.5


def sample_equirect(arr, bearing_deg, pitch_deg):
    """Bilinear sample from equirectangular HxWx3 uint8 array."""
    h, w = arr.shape[:2]
    # bearing_deg and pitch_deg already relative to azimuth=0 (caller subtracts cam az)
    u = ((bearing_deg + 180.0) % 360.0) / 360.0
    v = 0.5 - (pitch_deg / 180.0)
    # Clamp v away from nadir watermark (v <= 0.74) and zenith pole
    v = np.clip(v, 0.002, 0.74)

    px = u * (w - 1)
    py = v * (h - 1)
    x0 = np.floor(px).astype(np.int32)
    y0 = np.floor(py).astype(np.int32)
    x1 = (x0 + 1) % w
    y1 = np.minimum(y0 + 1, h - 1)
    fx = (px - x0)[..., None]
    fy = (py - y0)[..., None]

    c00 = arr[y0, x0].astype(np.float32)
    c10 = arr[y0, x1].astype(np.float32)
    c01 = arr[y1, x0].astype(np.float32)
    c11 = arr[y1, x1].astype(np.float32)
    out = (c00 * (1 - fx) + c10 * fx) * (1 - fy) + (c01 * (1 - fx) + c11 * fx) * fy
    return np.clip(out, 0, 255).astype(np.uint8)


def extract_rectified_patch(pano_arr, cam_x, cam_y, cam_z, cam_az, ax, az, bx, bz, y0, y1, out_w, out_h):
    """Project planar building wall quad (a -> b, y0 bottom -> y1 top) from equirectangular 360° pano."""
    ts = (np.arange(out_w, dtype=np.float32) + 0.5) / out_w  # 0..1 left to right
    # Top row in image = y1 (roof), bottom row = y0 (ground)
    vs = 1.0 - (np.arange(out_h, dtype=np.float32) + 0.5) / out_h

    wx = ax + (bx - ax) * ts[None, :]
    wz = az + (bz - az) * ts[None, :]
    wy = y0 + (y1 - y0) * vs[:, None]

    dx = wx - cam_x
    dz = wz - cam_z
    dy = wy - cam_y
    hdist = np.hypot(dx, dz)

    bearing = np.degrees(np.arctan2(dx, -dz)) - cam_az
    pitch = np.degrees(np.arctan2(dy, np.maximum(hdist, 0.5)))

    return sample_equirect(pano_arr, bearing, pitch)


def estimate_wall_height(pano_arr, cam_x, cam_y, cam_z, cam_az, ax, az, bx, bz, fallback_h):
    """Detect real building roofline height from clear-sky contrast in the 360° photo."""
    probe_h = 22.0
    probe_w, probe_rows = 24, 64
    patch = extract_rectified_patch(
        pano_arr, cam_x, cam_y, cam_z, cam_az, ax, az, bx, bz, 0.2, probe_h, probe_w, probe_rows
    ).astype(np.float32)
    r, g, b = patch[..., 0], patch[..., 1], patch[..., 2]
    # Clear blue sky mask (matches both May morning & June afternoon Panoramax skies)
    is_sky = ((b > r + 24) & (b > 130) & (g > r + 6)) | ((r > 235) & (g > 235) & (b > 230))
    # Scan from top downward to find first sustained non-sky row per column
    roof_heights = []
    # Skip extreme 15% edges to avoid corner bleed
    c_start = max(1, int(probe_w * 0.15))
    c_end = max(c_start + 1, int(probe_w * 0.85))
    for c in range(c_start, c_end):
        sky_col = is_sky[:, c]
        if not np.any(sky_col[:6]):
            # Roof reaches above probe or overcast/occluded
            continue
        # Walk down until 3 consecutive non-sky pixels
        found = None
        run = 0
        for row in range(probe_rows):
            if not sky_col[row]:
                run += 1
                if run >= 3:
                    found = row - 2
                    break
            else:
                run = 0
        if found is not None and 2 <= found <= probe_rows - 8:
            frac = 1.0 - (found / float(probe_rows))
            h_est = 0.2 + frac * (probe_h - 0.2)
            roof_heights.append(h_est)

    if len(roof_heights) >= max(3, int((c_end - c_start) * 0.35)):
        med = float(np.median(roof_heights))
        return max(3.6, min(21.5, med))
    return fallback_h


def seg_intersect_2d(p0x, p0z, p1x, p1z, q0x, q0z, q1x, q1z):
    dx1, dz1 = p1x - p0x, p1z - p0z
    dx2, dz2 = q1x - q0x, q1z - q0z
    denom = dx1 * dz2 - dz1 * dx2
    if abs(denom) < 1e-7:
        return False
    t = ((q0x - p0x) * dz2 - (q0z - p0z) * dx2) / denom
    u = ((q0x - p0x) * dz1 - (q0z - p0z) * dx1) / denom
    return 0.02 < t < 0.96 and 0.0 < u < 1.0


def fetch_json(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": "3d-Map-extractor/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def download_file(url, dest: Path, timeout=20):
    if dest.exists() and dest.stat().st_size > 1000:
        return dest
    req = urllib.request.Request(url, headers={"User-Agent": "3d-Map-extractor/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read()
    tmp = dest.with_suffix(".tmp")
    tmp.write_bytes(data)
    tmp.replace(dest)
    return dest


def extract_underpass_textures():
    """Crop real fluted concrete retaining wall (with Kocaeli relief medallion) & ribbed ceiling soffit."""
    OUT_UNDERPASS.mkdir(parents=True, exist_ok=True)
    wall_src = PREVIEW_DIR / "d100_ext_3.jpg"
    soffit_src = PREVIEW_DIR / "d100_0.jpg"

    if wall_src.exists():
        img = Image.open(wall_src).convert("RGB")
        arr = np.asarray(img)
        # Rectify flat vertical retaining wall straight ahead (u=0.5 -> rel_bearing=0, pitch -8..+10 deg)
        # In d100_ext_3.jpg, the wall right in front spans ~12m wide with circular relief medallion in center!
        out_w, out_h = 512, 256
        us = np.linspace(-38.0, 38.0, out_w, dtype=np.float32)  # deg around wall center
        # Virtual planar wall at distance 1.0: x = tan(u), y = linear vertical
        xs = np.tan(np.radians(us))[None, :]
        # Wall height spans pitch -6.5° (just above guardrail) to +11.5° (just below coping cap)
        y_bot, y_top = math.tan(math.radians(-6.0)), math.tan(math.radians(10.5))
        ys = np.linspace(y_top, y_bot, out_h, dtype=np.float32)[:, None]
        bearing = np.degrees(np.arctan2(xs, np.ones_like(xs)))
        dist = np.hypot(1.0, xs)
        pitch = np.degrees(np.arctan2(ys, dist))
        patch = sample_equirect(arr, bearing, pitch)
        # Subtle warm-neutral balance so sunset lighting tints it naturally without bright daylight clip
        wall_img = Image.fromarray(patch)
        wall_img.save(OUT_UNDERPASS / "retaining_wall.jpg", quality=88)
        print(f"Saved {OUT_UNDERPASS / 'retaining_wall.jpg'} ({wall_img.size})")

        # Also extract clean seamless fluted concrete tile (left of medallion) for repeated wall sections
        xs_t = np.tan(np.radians(np.linspace(-28.0, -8.0, 256, dtype=np.float32)))[None, :]
        ys_t = np.linspace(y_top, y_bot, 256, dtype=np.float32)[:, None]
        b_t = np.degrees(np.arctan2(xs_t, np.ones_like(xs_t)))
        p_t = np.degrees(np.arctan2(ys_t, np.hypot(1.0, xs_t)))
        tile_arr = sample_equirect(arr, b_t, p_t)
        Image.fromarray(tile_arr).save(OUT_UNDERPASS / "retaining_wall_tile.jpg", quality=88)
        print(f"Saved {OUT_UNDERPASS / 'retaining_wall_tile.jpg'} (256x256)")

    if soffit_src.exists():
        img = Image.open(soffit_src).convert("RGB")
        arr = np.asarray(img)
        # Look straight UP at the ribbed precast concrete tunnel ceiling (pitch +48..+82 deg)
        out_w, out_h = 512, 512
        # Horizontal plane above camera at y = 1.0: x = -1.1..+1.1 (across ribs), z = -0.8..+0.8 (along tunnel)
        xs = np.linspace(-0.75, 0.75, out_w, dtype=np.float32)[None, :]
        zs = np.linspace(-0.75, 0.75, out_h, dtype=np.float32)[:, None]
        ys = np.ones_like(xs * zs)
        # Shift azimuth to center right carriageway ceiling (rel_bearing ~ +90°)
        bearing = 90.0 + np.degrees(np.arctan2(xs, -zs))
        pitch = np.degrees(np.arctan2(ys, np.hypot(xs, zs)))
        patch = sample_equirect(arr, bearing, pitch)
        # Slightly darken to avoid baked daytime bounce blowing out inside the tunnel
        patch = np.clip(patch.astype(np.float32) * 0.85, 0, 255).astype(np.uint8)
        Image.fromarray(patch).save(OUT_UNDERPASS / "tunnel_soffit.jpg", quality=86)
        print(f"Saved {OUT_UNDERPASS / 'tunnel_soffit.jpg'} (512x512)")


def parse_osm_buildings():
    tree = ET.parse(OSM_PATH)
    root = tree.getroot()
    nodes = {}
    for n in root.findall("node"):
        nid = n.attrib["id"]
        lat = float(n.attrib["lat"])
        lon = float(n.attrib["lon"])
        x, z = latlon_to_local(lat, lon)
        nodes[nid] = (x, z)

    buildings = []
    for w in root.findall("way"):
        tags = {t.attrib["k"]: t.attrib["v"] for t in w.findall("tag")}
        bval = tags.get("building")
        if not bval or bval == "no":
            continue
        nd_refs = [nd.attrib["ref"] for nd in w.findall("nd")]
        if len(nd_refs) < 4 or nd_refs[0] != nd_refs[-1]:
            continue
        pts = [nodes[r] for r in nd_refs[:-1] if r in nodes]
        if len(pts) < 3:
            continue
        # Ensure CCW in (x, z) matching buildingBuilder.js
        if signed_area_2d(pts) > 0:
            pts.reverse()
        # Skip mosques/tiny garages for photo override
        is_mosque = tags.get("amenity") == "place_of_worship" or "cami" in tags.get("name", "").lower()
        btype = bval.lower()
        if is_mosque or btype in ("garage", "garages", "shed", "hut", "roof"):
            continue
        # Compute approx height fallback
        lvl = tags.get("building:levels")
        h_tag = tags.get("height")
        fallback_h = 11.5
        if h_tag:
            try:
                fallback_h = max(3.5, min(35.0, float(h_tag.lower().replace("m", "").replace(",", ".").strip())))
            except ValueError:
                pass
        elif lvl:
            try:
                fallback_h = max(3.5, min(35.0, float(lvl.replace(",", ".")) * 3.2 + 1.2))
            except ValueError:
                pass
        elif btype in ("house", "detached", "semidetached_house"):
            fallback_h = 7.5
        elif btype in ("commercial", "retail", "office"):
            fallback_h = 10.5

        xs = [p[0] for p in pts]
        zs = [p[1] for p in pts]
        buildings.append(
            {
                "id": f"way_{w.attrib['id']}",
                "pts": pts,
                "minX": min(xs),
                "maxX": max(xs),
                "minZ": min(zs),
                "maxZ": max(zs),
                "fallback_h": fallback_h,
                "has_explicit_h": bool(h_tag or lvl),
            }
        )
    return buildings


def load_panoramax_cameras():
    cams = []
    for cid in PANORAMAX_COLLECTIONS:
        url = f"https://api.panoramax.xyz/api/collections/{cid}/items?limit=1000"
        data = fetch_json(url)
        for f in data.get("features", []):
            lon, lat = f["geometry"]["coordinates"]
            if not (BBOX_MIN_LON <= lon <= BBOX_MAX_LON and BBOX_MIN_LAT <= lat <= BBOX_MAX_LAT):
                continue
            props = f.get("properties", {})
            sd_href = f.get("assets", {}).get("sd", {}).get("href")
            if not sd_href:
                continue
            cx, cz = latlon_to_local(lat, lon)
            road_y = d100_trench_camera_y(cx, cz)
            cams.append(
                {
                    "id": f["id"],
                    "collection": cid,
                    "lat": lat,
                    "lon": lon,
                    "x": cx,
                    "y": road_y + 2.2,
                    "road_y": road_y,
                    "z": cz,
                    "az": float(props.get("view:azimuth", 0.0)),
                    "date": props.get("datetime", ""),
                    "license": props.get("license", "CC-BY-SA-4.0"),
                    "url": sd_href,
                }
            )
    return cams


def main():
    t0 = time.time()
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DATA.mkdir(parents=True, exist_ok=True)

    print("1/5 Extracting real D-100 underpass textures...")
    extract_underpass_textures()

    print("2/5 Loading OSM buildings and Panoramax 360° camera metadata...")
    buildings = parse_osm_buildings()
    cams = load_panoramax_cameras()
    print(f"    Buildings (eligible): {len(buildings)}, Cameras in Hacı Osman: {len(cams)}")

    # Build spatial grid for building edge occlusion checks (cell = 35m)
    CELL = 35.0
    occ_grid = {}
    for bi, b in enumerate(buildings):
        cx0 = int(math.floor(b["minX"] / CELL))
        cx1 = int(math.floor(b["maxX"] / CELL))
        cz0 = int(math.floor(b["minZ"] / CELL))
        cz1 = int(math.floor(b["maxZ"] / CELL))
        for gx in range(cx0, cx1 + 1):
            for gz in range(cz0, cz1 + 1):
                occ_grid.setdefault((gx, gz), []).append(bi)

    cam_grid = {}
    for ci, c in enumerate(cams):
        cam_grid.setdefault((int(math.floor(c["x"] / CELL)), int(math.floor(c["z"] / CELL))), []).append(ci)

    def is_occluded(cam, tx, tz, self_bi):
        minx, maxx = min(cam["x"], tx), max(cam["x"], tx)
        minz, maxz = min(cam["z"], tz), max(cam["z"], tz)
        seen = set()
        for gx in range(int(math.floor(minx / CELL)), int(math.floor(maxx / CELL)) + 1):
            for gz in range(int(math.floor(minz / CELL)), int(math.floor(maxz / CELL)) + 1):
                for bi in occ_grid.get((gx, gz), ()):
                    if bi == self_bi or bi in seen:
                        continue
                    seen.add(bi)
                    ob = buildings[bi]
                    if maxx < ob["minX"] or minx > ob["maxX"] or maxz < ob["minZ"] or minz > ob["maxZ"]:
                        continue
                    opts = ob["pts"]
                    n = len(opts)
                    for k in range(n):
                        qa, qb = opts[k], opts[(k + 1) % n]
                        if seg_intersect_2d(cam["x"], cam["z"], tx, tz, qa[0], qa[1], qb[0], qb[1]):
                            return True
        return False

    print("3/5 Matching visible building wall edges to best 360° street cameras...")
    edge_jobs = []
    for bi, b in enumerate(buildings):
        pts = b["pts"]
        n = len(pts)
        # Candidate cameras near building bbox
        cand_cams = set()
        pad = 48.0
        for gx in range(int(math.floor((b["minX"] - pad) / CELL)), int(math.floor((b["maxX"] + pad) / CELL)) + 1):
            for gz in range(int(math.floor((b["minZ"] - pad) / CELL)), int(math.floor((b["maxZ"] + pad) / CELL)) + 1):
                for ci in cam_grid.get((gx, gz), ()):
                    cand_cams.add(ci)
        if not cand_cams:
            continue

        for ei in range(n):
            a = pts[ei]
            c_pt = pts[(ei + 1) % n]
            ex, ez = c_pt[0] - a[0], c_pt[1] - a[1]
            elen = math.hypot(ex, ez)
            if elen < 3.0:
                continue
            # Outward normal matching buildingBuilder.js addQuadWall: (-dz/len, dx/len)
            nx, nz = -ez / elen, ex / elen
            mx, mz = (a[0] + c_pt[0]) * 0.5, (a[1] + c_pt[1]) * 0.5

            best_score = -1e9
            best_ci = None
            best_dist = 999.0
            for ci in cand_cams:
                cam = cams[ci]
                dx, dz = cam["x"] - mx, cam["z"] - mz
                dist = math.hypot(dx, dz)
                if dist < 4.5 or dist > 42.0:
                    continue
                cos_ang = (dx * nx + dz * nz) / dist
                # Must see the front face clearly (within ±66°)
                if cos_ang < 0.40:
                    continue
                # Check edge span angular comfort so wide wall isn't grazing
                if is_occluded(cam, mx, mz, bi):
                    continue
                # Also reject camera inside sunken D-100 trench (< -1.5m) for street facades
                # (retaining wall blocks the lower floors from inside the trench!)
                if cam["road_y"] < -1.5:
                    continue
                # Ideal viewing distance is ~10–18m facing straight on
                dist_penalty = abs(dist - 14.0) * 0.032 + (1.0 / max(dist, 3.0)) * 1.4
                score = cos_ang * 2.2 - dist_penalty
                if score > best_score:
                    best_score = score
                    best_ci = ci
                    best_dist = dist

            if best_ci is not None:
                # Secondary check at 25% and 75% to avoid heavy corner occlusion
                cam = cams[best_ci]
                q1x, q1z = a[0] + ex * 0.25, a[1] + ez * 0.25
                q3x, q3z = a[0] + ex * 0.75, a[1] + ez * 0.75
                if is_occluded(cam, q1x, q1z, bi) and is_occluded(cam, q3x, q3z, bi):
                    continue
                edge_jobs.append(
                    {
                        "bi": bi,
                        "bid": b["id"],
                        "ax": a[0],
                        "az": a[1],
                        "bx": c_pt[0],
                        "bz": c_pt[1],
                        "elen": elen,
                        "ci": best_ci,
                        "dist": best_dist,
                        "fallback_h": b["fallback_h"],
                        "has_explicit_h": b["has_explicit_h"],
                    }
                )

    needed_cams = sorted(set(j["ci"] for j in edge_jobs))
    unique_bldgs = len(set(j["bid"] for j in edge_jobs))
    print(f"    Matched {len(edge_jobs)} walls across {unique_bldgs} buildings using {len(needed_cams)} unique 360° panoramas")

    print("4/5 Downloading required Panoramax SD panoramas in parallel...")
    cam_paths = {}
    with ThreadPoolExecutor(max_workers=10) as ex:
        futs = {}
        for ci in needed_cams:
            cam = cams[ci]
            dest = CACHE_DIR / f"{cam['id']}.jpg"
            futs[ex.submit(download_file, cam["url"], dest)] = ci
        done = 0
        failed = 0
        for fut in as_completed(futs):
            ci = futs[fut]
            try:
                cam_paths[ci] = fut.result()
            except Exception as e:
                failed += 1
            done += 1
            if done % 30 == 0 or done == len(needed_cams):
                print(f"    Downloaded {done}/{len(needed_cams)} (failed={failed})")

    print("5/5 Rectifying facades & packing JPEG texture atlases...")
    # Group jobs by camera so each pano JPEG is decoded only once
    jobs_by_cam = {}
    for j in edge_jobs:
        if j["ci"] in cam_paths:
            jobs_by_cam.setdefault(j["ci"], []).append(j)

    extracted_patches = []
    bldg_height_samples = {}
    for ci, jobs in jobs_by_cam.items():
        cam = cams[ci]
        try:
            arr = np.asarray(Image.open(cam_paths[ci]).convert("RGB"))
        except Exception:
            continue
        for j in jobs:
            if j["has_explicit_h"]:
                h_use = j["fallback_h"]
            else:
                h_use = estimate_wall_height(
                    arr, cam["x"], cam["y"], cam["z"], cam["az"], j["ax"], j["az"], j["bx"], j["bz"], j["fallback_h"]
                )
            bldg_height_samples.setdefault(j["bid"], []).append(h_use)

            # Scale patch size proportionally (sharp enough for shop signs, compact for GitHub Pages)
            pw = max(64, min(256, int(round(j["elen"] * 12))))
            ph = max(64, min(256, int(round(h_use * 12))))
            # Snap to multiples of 8 for clean JPEG macroblocks & tight packing
            pw = ((pw + 7) // 8) * 8
            ph = ((ph + 7) // 8) * 8

            patch = extract_rectified_patch(
                arr, cam["x"], cam["y"], cam["z"], cam["az"],
                j["ax"], j["az"], j["bx"], j["bz"],
                0.12, 0.12 + h_use, pw, ph,
            )
            # Mild sunset-neutral brightness tone-down so bright afternoon skies/walls blend smoothly
            patch = np.clip(patch.astype(np.float32) * 0.90, 0, 255).astype(np.uint8)
            extracted_patches.append((j, pw, ph, h_use, Image.fromarray(patch)))

    # Sort tallest first for clean shelf packing into 2048x2048 atlases
    extracted_patches.sort(key=lambda item: (-item[2], -item[1]))

    ATLAS_SIZE = 2048
    PAD = 2
    atlases = []
    cur_img = Image.new("RGB", (ATLAS_SIZE, ATLAS_SIZE), (140, 130, 120))
    cur_idx = 0
    cur_x = PAD
    cur_y = PAD
    row_h = 0

    manifest_edges = {}
    for j, pw, ph, h_use, pil_patch in extracted_patches:
        if cur_x + pw + PAD > ATLAS_SIZE:
            cur_x = PAD
            cur_y += row_h + PAD
            row_h = 0
        if cur_y + ph + PAD > ATLAS_SIZE:
            fname = f"facades_atlas_{cur_idx}.jpg"
            cur_img.save(OUT_DATA / fname, quality=82, optimize=True)
            atlases.append(f"data/{fname}")
            cur_idx += 1
            cur_img = Image.new("RGB", (ATLAS_SIZE, ATLAS_SIZE), (140, 130, 120))
            cur_x = PAD
            cur_y = PAD
            row_h = 0

        cur_img.paste(pil_patch, (cur_x, cur_y))
        # Inset UV by 0.5px to eliminate bilinear bleed from neighboring patches
        u0 = (cur_x + 0.5) / ATLAS_SIZE
        u1 = (cur_x + pw - 0.5) / ATLAS_SIZE
        # PIL y=0 is TOP -> Three.js flipY=true has v=1 at TOP, v=0 at BOTTOM
        v1 = 1.0 - (cur_y + 0.5) / ATLAS_SIZE
        v0 = 1.0 - (cur_y + ph - 0.5) / ATLAS_SIZE

        manifest_edges.setdefault(j["bid"], []).append(
            {
                "ax": round(j["ax"], 2),
                "az": round(j["az"], 2),
                "bx": round(j["bx"], 2),
                "bz": round(j["bz"], 2),
                "atlas": cur_idx,
                "u0": round(u0, 5),
                "u1": round(u1, 5),
                "v0": round(v0, 5),
                "v1": round(v1, 5),
                "h": round(h_use, 2),
                "dist": round(j["dist"], 1),
            }
        )
        cur_x += pw + PAD
        if ph > row_h:
            row_h = ph

    # Flush final atlas
    fname = f"facades_atlas_{cur_idx}.jpg"
    cur_img.save(OUT_DATA / fname, quality=82, optimize=True)
    atlases.append(f"data/{fname}")

    # Median real building height per photo-covered building
    building_heights = {
        bid: round(float(np.median(vals)), 2) for bid, vals in bldg_height_samples.items() if vals
    }

    manifest = {
        "attribution": "Street imagery © Panoramax contributors (CC-BY-SA-4.0, May–June 2026)",
        "source": "https://api.panoramax.xyz",
        "atlases": atlases,
        "stats": {
            "cameras": len(cams),
            "usedPanoramas": len(jobs_by_cam),
            "buildings": len(manifest_edges),
            "edges": len(extracted_patches),
        },
        "buildingHeights": building_heights,
        "edges": manifest_edges,
    }
    manifest_path = OUT_DATA / "facades_manifest.json"
    manifest_path.write_text(json.dumps(manifest, separators=(",", ":")), encoding="utf-8")

    # Build a diagnostic collage of up to 16 widest patches (clearly shows shop signs!)
    preview_items = sorted(extracted_patches, key=lambda x: -x[1] * x[2])[:16]
    grid_w, grid_h = 4, 4
    cell_w, cell_h = 280, 200
    collage = Image.new("RGB", (grid_w * cell_w, grid_h * cell_h), (28, 28, 34))
    draw = ImageDraw.Draw(collage)
    for idx, (j, pw, ph, h_use, pimg) in enumerate(preview_items):
        gx = (idx % grid_w) * cell_w
        gy = (idx // grid_w) * cell_h
        thumb = pimg.resize((cell_w - 8, cell_h - 24), Image.Resampling.LANCZOS)
        collage.paste(thumb, (gx + 4, gy + 4))
        draw.text((gx + 6, gy + cell_h - 18), f"{j['bid']} L={j['elen']:.1f}m H={h_use:.1f}m d={j['dist']:.0f}m", fill=(240, 220, 180))
    collage.save(PREVIEW_DIR / "facades_preview.jpg", quality=88)

    total_mb = sum((OUT_DATA / a.replace("data/", "")).stat().st_size for a in atlases) / (1024 * 1024)
    print(
        f"DONE in {time.time()-t0:.1f}s: {len(atlases)} atlas(es) ({total_mb:.2f} MB), "
        f"{len(manifest_edges)} buildings, {len(extracted_patches)} walls -> {manifest_path}"
    )


if __name__ == "__main__":
    main()
