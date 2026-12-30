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

CACHE_DIR = ROOT / ".cache" / "panoramax"
PREVIEW_DIR = CACHE_DIR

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

# Visually inspected walls excluded due to moving vehicles, box trucks, trees,
# fences, alley views, or severe warping in Panoramax imagery.
MANUAL_REJECT_EDGES = {
    ("way_1315337603", -1017.3, -98.4),   # motion blur / close corner edge
    ("way_1315337603", -1017.2, -94.2),   # warped grazing close-up
    ("way_1331422861", 103.6, -12.5),     # side fence / poles / tree
    ("way_1329633884", 1101.7, 432.8),    # passing yellow bus/truck
    ("way_1332068904", -136.3, -31.6),    # yard / parking lot
    ("way_1332068903", -109.1, -47.0),    # large tree blocking facade
    ("way_1329066742", -432.8, 220.6),    # tree/bush across center
    ("way_1332068956", -224.7, -36.7),    # dark pergola + tree
    ("way_1339017860", -786.7, -89.2),    # trees/fence/cars covering wall
    ("way_1331725075", 239.42, 28.65),    # bush/tree blocking facade
    ("way_1332068957", -210.1, -34.5),    # road + bushes + sky
    ("way_1330236171", 147.2, 282.5),     # railing / fence / side view
    ("way_1329071285", -1123.5, -83.5),   # blurry trees + alley
    ("way_1329069272", -1036.4, 136.1),   # pine tree covering building
    ("way_1328780540", 1155.1, 272.5),    # pine tree & yard
    ("way_1330236178", 392.5, 312.5),     # looking straight down street
    ("way_1329633882", 1082.5, 430.6),    # dark trees + roof edge
    ("way_1339017949", -439.3, -43.8),    # cars + trees + fence
    ("way_1329633747", 1174.0, 459.4),    # shed / tree / dark clutter
    ("way_1328780548", 1155.3, 247.5),    # box truck filling frame
    ("way_1329066748", -639.3, 186.3),    # dark foliage / yard
    ("way_1331421157", 694.6, 161.6),     # looking down residential street
    ("way_1332067466", -91.9, -6.0),      # white van + dark wall
    ("way_1330878779", -258.2, 245.0),    # trees / fence
    ("way_1339017863", -860.83, -95.95),  # car roof box + weeds + person
    ("way_1328780572", 1470.8, 315.7),    # blurry canopy / shutter
    ("way_1328780572", 1485.9, 304.5),    # blurry canopy / shutter
    ("way_1329066746", -664.2, 182.5),    # dark trees / low roof
    ("way_1328772341", 1544.3, 367.2),    # dark pine trees / wall
    ("way_1331422861", 100.57, 1.54),     # multi-building row with sky gap & neighbor facade
    ("way_1331725077", 319.5, 68.9),      # corner skew on narrow front
    ("way_1315337603", -1012.07, -94.38), # zoomed dark glass arch
    ("way_1339017886", -889.48, -79.83),  # angled corner wall with blue-tinted glass
    ("way_1332068904", -172.26, -49.48),  # blank white side wall + tree corner
    ("way_1330236170", 173.27, 286.92),   # guardrail/fence across foreground
    ("way_1331421138", 566.3, 130.27),    # side street on right edge
    ("way_1339017942", -550.22, -69.39),  # blurry yard + fence
    ("way_1339017948", -461.16, -45.03),  # 3 parked cars covering ground floor
    ("way_1329069256", -1129.29, 126.14), # side gap between old houses
    ("way_1330236175", 302.14, 302.58),   # blurry corner/wall
    ("way_1329066743", -577.05, 195.11),  # big tree blocking left half
    ("way_1334676076", -954.03, -106.45), # blurry + tree leaves top-left
    ("way_1334676077", -934.76, -93.18),  # large white van covering facade
    ("way_1339017880", -761.14, -73.97),  # cluttered dark shutter + car + tree
    ("way_1328780572", 1487.63, 297.80),  # truck trailer + road sign (not a building)
    ("way_1339017884", -841.34, -78.71),  # corner bend + sky sliver on left
    ("way_1332067468", -34.48, -2.82),    # white van blocking center storefront
}


def is_manually_rejected(bid, ax, az):
    for mb, mx, mz in MANUAL_REJECT_EDGES:
        if mb == bid and abs(ax - mx) <= 0.25 and abs(az - mz) <= 0.25:
            return True
    return False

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


def find_top_connected_sky(is_sky):
    """Return boolean mask of sky pixels 8-connected to the top edge or upper corners."""
    from collections import deque

    h, w = is_sky.shape
    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    # Seed from top row (y=0) and upper 22% of left/right borders (corner sky wedges)
    for x in range(w):
        if is_sky[0, x]:
            visited[0, x] = True
            q.append((0, x))
    side_max_y = min(h, max(2, int(h * 0.22)))
    for y in range(1, side_max_y):
        if is_sky[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if is_sky[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        y0 = max(0, cy - 1)
        y1 = min(h - 1, cy + 1)
        x0 = max(0, cx - 1)
        x1 = min(w - 1, cx + 1)
        for ny in range(y0, y1 + 1):
            for nx in range(x0, x1 + 1):
                if not visited[ny, nx] and is_sky[ny, nx]:
                    visited[ny, nx] = True
                    q.append((ny, nx))
    return visited


def sky_pixel_mask(arr):
    """Detect clear daylight sky pixels (avoids darker navy signs and blue-tinted glass)."""
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    return (b > r + 22) & (b > 132) & (g > r + 4) & (lum > 105)


def trim_top_sky(patch_uint8, h_use):
    """Trim pure sky rows above the building roofline and adjust h_use proportionally.

    Returns (trimmed_patch, new_h_use, residual_top_connected_sky_frac).
    """
    arr = patch_uint8.astype(np.float32)
    h, w = arr.shape[:2]
    is_blue_sky = sky_pixel_mask(arr)

    # Walk down from top: trim any row where >12% of width is sky (capped at 36% of height)
    max_trim = int(h * 0.36)
    trim_y = 0
    for y in range(max_trim):
        row_sky = float(np.mean(is_blue_sky[y]))
        if row_sky > 0.12:
            trim_y = y + 1
        elif y > trim_y + 2:
            break

    if trim_y > 0:
        arr = arr[trim_y:, :, :]
        h_use = h_use * ((h - trim_y) / float(h))

    # Measure remaining top-edge-connected sky inside the trimmed facade
    conn_sky = find_top_connected_sky(sky_pixel_mask(arr))
    rem_sky = float(np.mean(conn_sky))

    # Never paint flat blobs over blue glass/signs; reject sky-wedge walls in evaluate_patch_quality instead.
    return np.clip(arr, 0, 255).astype(np.uint8), h_use, rem_sky


def evaluate_patch_quality(patch_uint8, dist, elen, rem_sky=0.0):
    """Return (ok, reason, metrics) for a sky-trimmed building facade patch."""
    arr = patch_uint8.astype(np.float32)
    h, w = arr.shape[:2]
    if h < 28 or w < 24:
        return False, "too_small", {}

    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b

    # Top-edge-connected sky check (rejects V-shaped sky gaps & roofline notches,
    # while allowing isolated blue windows / shop signs inside the facade)
    is_sky = sky_pixel_mask(arr)
    conn_sky = find_top_connected_sky(is_sky)
    sky_frac = max(rem_sky, float(np.mean(conn_sky)))
    mid_sky = float(np.mean(conn_sky[int(h * 0.14) :, :]))
    side_w = max(2, int(w * 0.18))
    left_sky = float(np.mean(conn_sky[:, :side_w]))
    right_sky = float(np.mean(conn_sky[:, w - side_w :]))
    upper_cols_sky = np.mean(conn_sky[: max(2, int(h * 0.45)), :], axis=0)
    max_col_sky = float(np.max(upper_cols_sky))
    # Fallback loose check in case cables/railings split open sky behind a roof gap
    raw_upper_sky = float(np.mean(is_sky[: max(2, int(h * 0.35)), :]))

    # Tree/hedge/foliage mask (bright & shadowed greens)
    is_green = ((g > r + 13) & (g > b + 12) & (g > 48) & (g < 195)) | (
        (g > r + 7) & (g > b + 8) & (g > 35) & (r < 115) & (b < 105)
    )
    green_frac = float(np.mean(is_green))
    bot_green = float(np.mean(is_green[int(h * 0.80) :, :]))

    # Contrast / darkness / sharpness
    std_val = float(np.std(arr))
    mean_lum = float(np.mean(lum))
    dark_frac = float(np.mean(lum < 34.0))
    gx = np.abs(np.diff(lum, axis=1))
    gy = np.abs(np.diff(lum, axis=0))
    grad_mean = float(0.5 * (np.mean(gx) + np.mean(gy)))

    # Smooth flat bright foreground blocker check (e.g. side of parked white truck/van)
    lower_mid = lum[int(h * 0.25) :, :]
    lower_r = r[int(h * 0.25) :, :]
    lower_g = g[int(h * 0.25) :, :]
    lower_b = b[int(h * 0.25) :, :]
    low_sat = (np.maximum(np.maximum(lower_r, lower_g), lower_b) - np.minimum(np.minimum(lower_r, lower_g), lower_b)) < 18
    bright_flat = (lower_mid > 155) & low_sat
    lm_gx = np.abs(np.diff(lower_mid, axis=1, prepend=lower_mid[:, :1]))
    lm_gy = np.abs(np.diff(lower_mid, axis=0, prepend=lower_mid[:1, :]))
    white_smooth_frac = float(np.mean(bright_flat & ((lm_gx + lm_gy) < 6.0)))

    metrics = {
        "sky": sky_frac,
        "mid_sky": mid_sky,
        "left_sky": left_sky,
        "right_sky": right_sky,
        "max_col_sky": max_col_sky,
        "raw_up_sky": raw_upper_sky,
        "green": green_frac,
        "std": std_val,
        "lum": mean_lum,
        "dark": dark_frac,
        "grad": grad_mean,
        "wflat": white_smooth_frac,
    }

    if green_frac > 0.10 or bot_green > 0.20:
        return False, "foliage", metrics
    if sky_frac > 0.04 or mid_sky > 0.015 or raw_upper_sky > 0.16:
        return False, "sky_gap", metrics
    if max(left_sky, right_sky) > 0.08 or max_col_sky > 0.30:
        return False, "sky_edge", metrics
    if dark_frac > 0.32 or mean_lum < 54.0:
        return False, "dark", metrics
    if std_val < 25.0:
        return False, "low_contrast", metrics
    if white_smooth_frac > 0.35:
        return False, "white_blocker", metrics
    if grad_mean < 6.4 or (dist > 22.0 and grad_mean < 8.2):
        return False, "blurry", metrics
    return True, "ok", metrics


def apply_sunset_grade(patch_uint8):
    """Subtle warm golden-hour color grade + gentle shadow lift so daylight
    Panoramax photos harmonize cleanly with 3D buildings under sunset lighting."""
    arr = patch_uint8.astype(np.float32) / 255.0
    # Lift crushed street-level shadows slightly (soft filmic gamma)
    arr = np.power(np.clip(arr, 0.0, 1.0), 0.86)
    # Neutral-warm daylight shift so Three.js golden sunset light blends naturally
    arr[..., 0] *= 1.04
    arr[..., 1] *= 1.00
    arr[..., 2] *= 0.93
    # Gentle saturation balance
    lum = (0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2])[..., None]
    arr = lum + (arr - lum) * 0.90
    arr *= 0.98
    return np.clip(arr * 255.0, 0, 255).astype(np.uint8)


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
        visited = set()
        page_count = 0
        col_total = 0
        while url and url not in visited:
            visited.add(url)
            page_count += 1
            data = fetch_json(url)
            features = data.get("features", [])
            col_total += len(features)
            for f in features:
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
            next_url = None
            for link in data.get("links", []):
                if link.get("rel") == "next" and link.get("href"):
                    next_url = link["href"]
                    break
            url = next_url
        print(f"    Collection {cid}: {col_total} item(s) across {page_count} page(s)")
    return cams


def main():
    t0 = time.time()
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DATA.mkdir(parents=True, exist_ok=True)

    if "--with-underpass" in sys.argv:
        print("1/5 Extracting real D-100 underpass textures...")
        extract_underpass_textures()
    else:
        print("1/5 Skipping D-100 underpass textures (pass --with-underpass to extract).")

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
                if dist < 5.5 or dist > 26.0:
                    continue
                cos_ang = (dx * nx + dz * nz) / dist
                # Must see the front face squarely (within ±44°) to prevent corner skew
                if cos_ang < 0.72:
                    continue
                # Also ensure endpoints aren't grazing
                dax, daz = cam["x"] - a[0], cam["z"] - a[1]
                dbx, dbz = cam["x"] - c_pt[0], cam["z"] - c_pt[1]
                da = math.hypot(dax, daz)
                db = math.hypot(dbx, dbz)
                if da < 4.8 or db < 4.8:
                    continue
                cos_a = (dax * nx + daz * nz) / da
                cos_b = (dbx * nx + dbz * nz) / db
                if min(cos_a, cos_b) < 0.42:
                    continue
                # Check midpoint occlusion
                if is_occluded(cam, mx, mz, bi):
                    continue
                # Also reject camera inside sunken D-100 trench (< -1.5m) for street facades
                # (retaining wall blocks the lower floors from inside the trench!)
                if cam["road_y"] < -1.5:
                    continue
                # Ideal viewing distance is ~10–17m facing straight on
                dist_penalty = abs(dist - 13.5) * 0.036 + (1.0 / max(dist, 4.0)) * 1.4
                score = cos_ang * 2.4 - dist_penalty
                if score > best_score:
                    best_score = score
                    best_ci = ci
                    best_dist = dist

            if best_ci is not None:
                # Secondary occlusion check across edge span to avoid corner/adjacent building blocks
                cam = cams[best_ci]
                occ_hits = 0
                for t_samp in (0.2, 0.35, 0.65, 0.8):
                    sx, sz = a[0] + ex * t_samp, a[1] + ez * t_samp
                    if is_occluded(cam, sx, sz, bi):
                        occ_hits += 1
                if occ_hits >= 2:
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
    failed_reasons = {}
    failed_examples = []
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
                reason = f"{type(e).__name__}: {e}"
                if hasattr(e, "code"):
                    reason = f"HTTP {e.code} ({type(e).__name__})"
                failed_reasons[reason] = failed_reasons.get(reason, 0) + 1
                if len(failed_examples) < 10:
                    failed_examples.append((cams[ci]["id"], cams[ci]["url"], reason))
            done += 1
            if done % 30 == 0 or done == len(needed_cams):
                print(f"    Downloaded {done}/{len(needed_cams)} (failed={failed})")

    if failed > 0:
        print(f"    Download failure breakdown ({failed} failed):")
        for reason, count in sorted(failed_reasons.items(), key=lambda kv: -kv[1]):
            print(f"      - {count}x {reason}")
        for cid, url, reason in failed_examples[:5]:
            print(f"        e.g. {cid}: {reason} ({url})")
    else:
        print("    All required panoramas downloaded successfully (0 failed).")

    print("5/5 Rectifying facades & packing JPEG texture atlases...")
    # Group jobs by camera so each pano JPEG is decoded only once
    jobs_by_cam = {}
    for j in edge_jobs:
        if j["ci"] in cam_paths:
            jobs_by_cam.setdefault(j["ci"], []).append(j)

    extracted_patches = []
    rejected_patches = []
    reject_counts = {}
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

            # Scale patch size proportionally (razor-sharp shop signs & windows; still fits in 1 atlas)
            pw = max(96, min(512, int(round(j["elen"] * 20))))
            ph = max(96, min(512, int(round(h_use * 20))))
            # Snap to multiples of 8 for clean JPEG macroblocks & tight packing
            pw = ((pw + 7) // 8) * 8
            ph = ((ph + 7) // 8) * 8

            patch = extract_rectified_patch(
                arr, cam["x"], cam["y"], cam["z"], cam["az"],
                j["ax"], j["az"], j["bx"], j["bz"],
                0.12, 0.12 + h_use, pw, ph,
            )

            if is_manually_rejected(j["bid"], j["ax"], j["az"]):
                reject_counts["visual_qa"] = reject_counts.get("visual_qa", 0) + 1
                rejected_patches.append((j, "visual_qa", {}, Image.fromarray(patch)))
                continue

            # Trim pure blue sky band above the building's true roofline
            patch, h_trimmed, rem_sky = trim_top_sky(patch, h_use)
            ph_trimmed = patch.shape[0]

            # Evaluate quality at standardized ~256px scale (resolution-independent sharpness & faster BFS)
            eval_scale = min(1.0, 256.0 / max(pw, ph_trimmed))
            if eval_scale < 0.98:
                ew = max(24, int(round(pw * eval_scale)))
                eh = max(28, int(round(ph_trimmed * eval_scale)))
                eval_patch = np.asarray(Image.fromarray(patch).resize((ew, eh), Image.Resampling.BILINEAR))
            else:
                eval_patch = patch

            ok, reason, qm = evaluate_patch_quality(eval_patch, j["dist"], j["elen"], rem_sky)
            if not ok:
                reject_counts[reason] = reject_counts.get(reason, 0) + 1
                rejected_patches.append((j, reason, qm, Image.fromarray(patch)))
                continue

            if not j["has_explicit_h"]:
                h_use = max(3.6, h_trimmed)
            bldg_height_samples.setdefault(j["bid"], []).append(h_use)

            # Warm golden-hour harmony + gentle shadow lift (Three.js applies live sun tint)
            patch = apply_sunset_grade(patch)
            extracted_patches.append((j, pw, ph_trimmed, h_use, Image.fromarray(patch)))

    total_rejected = sum(reject_counts.values())
    print(f"    Quality filter: kept {len(extracted_patches)}, rejected {total_rejected}")
    for reason, count in sorted(reject_counts.items(), key=lambda kv: -kv[1]):
        print(f"      - {count}x {reason}")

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

    # Build a diagnostic collage of up to 24 kept patches (top area + spread)
    by_area = sorted(extracted_patches, key=lambda x: -x[1] * x[2])
    preview_items = by_area[:12] + by_area[12::max(1, len(by_area[12:]) // 12)][:12]
    grid_w, grid_h = 6, 4
    cell_w, cell_h = 260, 190
    collage = Image.new("RGB", (grid_w * cell_w, grid_h * cell_h), (28, 28, 34))
    draw = ImageDraw.Draw(collage)
    for idx, (j, pw, ph, h_use, pimg) in enumerate(preview_items[:24]):
        gx = (idx % grid_w) * cell_w
        gy = (idx // grid_w) * cell_h
        thumb = pimg.resize((cell_w - 8, cell_h - 24), Image.Resampling.LANCZOS)
        collage.paste(thumb, (gx + 4, gy + 4))
        draw.text((gx + 6, gy + cell_h - 18), f"{j['bid']} L={j['elen']:.1f}m H={h_use:.1f}m d={j['dist']:.0f}m", fill=(240, 220, 180))
    collage.save(PREVIEW_DIR / "facades_preview.jpg", quality=88)

    # Also save a diagnostic collage of rejected patches in .cache/panoramax
    if rejected_patches:
        r_items = rejected_patches[::max(1, len(rejected_patches) // 16)][:16]
        rc = Image.new("RGB", (4 * 260, 4 * 190), (28, 22, 24))
        rd = ImageDraw.Draw(rc)
        for idx, (j, reason, qm, pimg) in enumerate(r_items):
            gx = (idx % 4) * 260
            gy = (idx // 4) * 190
            thumb = pimg.resize((252, 166), Image.Resampling.LANCZOS)
            rc.paste(thumb, (gx + 4, gy + 4))
            rd.text((gx + 6, gy + 172), f"{j['bid']} [{reason}] d={j['dist']:.0f}m", fill=(255, 180, 150))
        rc.save(PREVIEW_DIR / "facades_rejected_preview.jpg", quality=85)

    total_mb = sum((OUT_DATA / a.replace("data/", "")).stat().st_size for a in atlases) / (1024 * 1024)
    print(
        f"DONE in {time.time()-t0:.1f}s: {len(atlases)} atlas(es) ({total_mb:.2f} MB), "
        f"{len(manifest_edges)} buildings, {len(extracted_patches)} walls -> {manifest_path}"
    )


if __name__ == "__main__":
    main()
