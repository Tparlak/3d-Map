import * as THREE from 'three';
import { seededRandom, hashString } from './projection.js';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbStr(r, g, b, a = 1) {
  const cr = Math.max(0, Math.min(255, Math.round(r)));
  const cg = Math.max(0, Math.min(255, Math.round(g)));
  const cb = Math.max(0, Math.min(255, Math.round(b)));
  return a >= 1 ? `rgb(${cr},${cg},${cb})` : `rgba(${cr},${cg},${cb},${a})`;
}

function clampByte(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function finalizeTexture(canvas, { srgb = true, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildHeightToNormalTexture(heightCanvas, strength = 2.2, anisotropy = 8) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hCtx = heightCanvas.getContext('2d');
  const src = hCtx.getImageData(0, 0, w, h).data;
  const nCanvas = makeCanvas(w, h);
  const nCtx = nCanvas.ctx;
  const out = nCtx.createImageData(w, h);
  const dst = out.data;

  const sample = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const hL = sample(x - 1, y);
      const hR = sample(x + 1, y);
      const hU = sample(x, y - 1);
      const hD = sample(x, y + 1);
      const dx = (hL - hR) * strength;
      const dy = (hD - hU) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);
      const idx = (y * w + x) * 4;
      dst[idx] = clampByte((dx * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = clampByte((dy * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = clampByte((dz * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  nCtx.putImageData(out, 0, 0);
  return finalizeTexture(nCanvas.canvas, { srgb: false, anisotropy });
}

function paintPlasterNoise(ctx, width, height, baseRgb, rand, intensity = 10, streaks = true) {
  ctx.fillStyle = rgbStr(baseRgb.r, baseRgb.g, baseRgb.b);
  ctx.fillRect(0, 0, width, height);

  // Subtle broad tonal patches so large facades don't look flat
  const patchCount = 48;
  for (let i = 0; i < patchCount; i++) {
    const px = rand() * width;
    const py = rand() * height;
    const pr = 28 + rand() * 88;
    const delta = (rand() - 0.5) * intensity * 1.4;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, pr);
    grad.addColorStop(0, rgbStr(baseRgb.r + delta, baseRgb.g + delta, baseRgb.b + delta, 0.24));
    grad.addColorStop(1, rgbStr(baseRgb.r + delta, baseRgb.g + delta, baseRgb.b + delta, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  // Fine stucco grain
  const img = ctx.getImageData(0, 0, width, height);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * intensity * 1.25;
    data[i] = clampByte(data[i] + n);
    data[i + 1] = clampByte(data[i + 1] + n * 0.96);
    data[i + 2] = clampByte(data[i + 2] + n * 0.9);
  }
  ctx.putImageData(img, 0, 0);

  // Soft vertical weathering streaks
  if (streaks) {
    for (let i = 0; i < 36; i++) {
      const sx = rand() * width;
      const sy = rand() * height * 0.5;
      const sh = 60 + rand() * height * 0.6;
      const sw = 2 + rand() * 7;
      const dark = rand() > 0.25 ? -18 : 10;
      const grad = ctx.createLinearGradient(0, sy, 0, sy + sh);
      grad.addColorStop(0, rgbStr(baseRgb.r + dark, baseRgb.g + dark, baseRgb.b + dark, 0.1));
      grad.addColorStop(1, rgbStr(baseRgb.r + dark, baseRgb.g + dark, baseRgb.b + dark, 0));
      ctx.fillStyle = grad;
      ctx.fillRect(sx, sy, sw, sh);
    }
  }
}

function buildFacadeTextureSet(style, anisotropy) {
  const size = 512;
  const floors = 4;
  const bays = style.bays || 3;
  const tileWidth = 12.0;
  const tileHeight = 12.8;
  const floorH = size / floors; // 128px per 3.2m floor
  const bayW = size / bays;
  const rand = seededRandom(hashString(`facade_${style.name}`));
  const baseRgb = hexToRgb(style.baseColor);
  const trimRgb = hexToRgb(style.trimColor);
  const frameRgb = hexToRgb(style.frameColor);

  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);
  const emissive = makeCanvas(size, size);
  const heightMap = makeCanvas(size, size);

  // Base plaster / brick / corrugated cladding albedo + height
  paintPlasterNoise(albedo.ctx, size, size, baseRgb, rand, style.category === 'industrial' ? 7 : 11, true);
  heightMap.ctx.fillStyle = rgbStr(142, 142, 142);
  heightMap.ctx.fillRect(0, 0, size, size);

  if (style.pbrKind === 'brick') {
    const bw = 32;
    const bh = 16;
    for (let y = 0; y < size; y += bh) {
      const off = (Math.floor(y / bh) % 2) * (bw * 0.5);
      for (let x = -bw; x < size + bw; x += bw) {
        const d = (rand() - 0.5) * 22;
        albedo.ctx.fillStyle = rgbStr(baseRgb.r + d, baseRgb.g + d * 0.85, baseRgb.b + d * 0.75, 0.75);
        albedo.ctx.fillRect(x + off + 1.5, y + 1.5, bw - 3, bh - 2.5);
        heightMap.ctx.fillStyle = rgbStr(156 + d * 0.35, 156 + d * 0.35, 156 + d * 0.35);
        heightMap.ctx.fillRect(x + off + 1.5, y + 1.5, bw - 3, bh - 2.5);
      }
      albedo.ctx.fillStyle = 'rgba(68, 56, 48, 0.25)';
      albedo.ctx.fillRect(0, y, size, 2);
      heightMap.ctx.fillStyle = rgbStr(112, 112, 112);
      heightMap.ctx.fillRect(0, y, size, 2);
    }
  } else if (style.category === 'industrial') {
    for (let x = 0; x < size; x += 16) {
      albedo.ctx.fillStyle = x % 32 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(24,28,34,0.14)';
      albedo.ctx.fillRect(x, 0, 8, size);
      heightMap.ctx.fillStyle = x % 32 === 0 ? rgbStr(166, 166, 166) : rgbStr(124, 124, 124);
      heightMap.ctx.fillRect(x, 0, 8, size);
    }
  }

  // Base roughness: matte stucco ~0.85 (217)
  rough.ctx.fillStyle = rgbStr(style.category === 'industrial' ? 168 : 218, style.category === 'industrial' ? 168 : 218, style.category === 'industrial' ? 168 : 218);
  rough.ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1600; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rv = 204 + rand() * 34; // 0.80–0.93
    rough.ctx.fillStyle = rgbStr(rv, rv, rv, 0.55);
    rough.ctx.fillRect(rx, ry, 2 + rand() * 5, 2 + rand() * 5);
  }

  // Base emissive: pitch black
  emissive.ctx.fillStyle = '#000000';
  emissive.ctx.fillRect(0, 0, size, size);

  // Subtle vertical corner pilasters at left/right edges so tile seam reads cleanly as architectural pier
  const pilasterW = 9;
  albedo.ctx.fillStyle = rgbStr(baseRgb.r - 10, baseRgb.g - 10, baseRgb.b - 10, 0.35);
  albedo.ctx.fillRect(0, 0, pilasterW, size);
  albedo.ctx.fillRect(size - pilasterW, 0, pilasterW, size);
  albedo.ctx.fillStyle = rgbStr(baseRgb.r + 14, baseRgb.g + 12, baseRgb.b + 10, 0.32);
  albedo.ctx.fillRect(pilasterW, 0, 2, size);
  albedo.ctx.fillRect(size - pilasterW - 2, 0, 2, size);
  heightMap.ctx.fillStyle = rgbStr(164, 164, 164);
  heightMap.ctx.fillRect(0, 0, pilasterW, size);
  heightMap.ctx.fillRect(size - pilasterW, 0, pilasterW, size);

  // Subtle accent floor band / horizontal wainscoting variation
  const warmTints = [
    [255, 206, 134], // warm amber tungsten
    [255, 224, 174], // soft warm white
    [255, 190, 110], // golden orange
    [252, 234, 198], // bright warm living room
  ];

  for (let f = 0; f < floors; f++) {
    const fy = f * floorH;

    // Slight tonal variation per floor slab
    const floorShade = (rand() - 0.5) * 6;
    albedo.ctx.fillStyle = rgbStr(baseRgb.r + floorShade, baseRgb.g + floorShade, baseRgb.b + floorShade, 0.16);
    albedo.ctx.fillRect(0, fy, size, floorH);

    // Horizontal cornice / floor separator molding
    const corniceH = 8;
    albedo.ctx.fillStyle = rgbStr(trimRgb.r + 10, trimRgb.g + 8, trimRgb.b + 6);
    albedo.ctx.fillRect(0, fy, size, corniceH - 2);
    albedo.ctx.fillStyle = rgbStr(trimRgb.r - 36, trimRgb.g - 36, trimRgb.b - 34, 0.72);
    albedo.ctx.fillRect(0, fy + corniceH - 2, size, 3);
    albedo.ctx.fillStyle = 'rgba(28, 18, 14, 0.14)';
    albedo.ctx.fillRect(0, fy + corniceH + 1, size, 6);
    heightMap.ctx.fillStyle = rgbStr(192, 192, 192);
    heightMap.ctx.fillRect(0, fy, size, corniceH);

    // Cornice roughness slightly smoother than rough plaster
    rough.ctx.fillStyle = rgbStr(194, 194, 194);
    rough.ctx.fillRect(0, fy, size, corniceH);

    // Occasional thin accent spandrel strip below windows
    if (style.spandrel) {
      albedo.ctx.fillStyle = rgbStr(trimRgb.r - 8, trimRgb.g - 10, trimRgb.b - 10, 0.48);
      albedo.ctx.fillRect(0, fy + floorH - 22, size, 18);
    }

    for (let b = 0; b < bays; b++) {
      const bx = b * bayW;
      const isInd = style.category === 'industrial';
      const isMod = style.category === 'modern';
      const winW = isInd ? bayW * 0.76 : isMod ? bayW * 0.62 : bays === 4 ? bayW * 0.50 : bayW * 0.48;
      const winH = isInd ? floorH * 0.28 : isMod ? floorH * 0.64 : floorH * 0.56;
      const wx = bx + (bayW - winW) * 0.5;
      const wy = isInd ? fy + floorH * 0.18 : fy + floorH * 0.21;

      // Subtle rain staining beneath window sill
      const stainGrad = albedo.ctx.createLinearGradient(0, wy + winH + 6, 0, wy + winH + 34);
      stainGrad.addColorStop(0, 'rgba(35, 25, 20, 0.2)');
      stainGrad.addColorStop(1, 'rgba(35, 25, 20, 0)');
      albedo.ctx.fillStyle = stainGrad;
      albedo.ctx.fillRect(wx - 2, wy + winH + 6, winW + 4, 28);

      // Outer decorative plaster surround (optional)
      if (style.windowSurround) {
        albedo.ctx.fillStyle = rgbStr(trimRgb.r + 12, trimRgb.g + 10, trimRgb.b + 8, 0.85);
        albedo.ctx.fillRect(wx - 6, wy - 6, winW + 12, winH + 10);
        heightMap.ctx.fillStyle = rgbStr(178, 178, 178);
        heightMap.ctx.fillRect(wx - 6, wy - 6, winW + 12, winH + 10);
      }

      // Recessed dark reveal / shadow box
      albedo.ctx.fillStyle = rgbStr(36, 32, 34, 0.82);
      albedo.ctx.fillRect(wx - 2, wy - 2, winW + 4, winH + 4);
      heightMap.ctx.fillStyle = rgbStr(72, 72, 72);
      heightMap.ctx.fillRect(wx - 2, wy - 2, winW + 4, winH + 4);

      // Top shadow inside recess
      albedo.ctx.fillStyle = 'rgba(10, 8, 12, 0.45)';
      albedo.ctx.fillRect(wx, wy, winW, 6);

      // Window outer frame
      const fw = 5;
      albedo.ctx.fillStyle = rgbStr(frameRgb.r, frameRgb.g, frameRgb.b);
      albedo.ctx.fillRect(wx, wy, winW, winH);
      heightMap.ctx.fillStyle = rgbStr(116, 116, 116);
      heightMap.ctx.fillRect(wx, wy, winW, winH);
      rough.ctx.fillStyle = rgbStr(135, 135, 135);
      rough.ctx.fillRect(wx, wy, winW, winH);

      const gx = wx + fw;
      const gy = wy + fw;
      const gw = winW - fw * 2;
      const gh = winH - fw * 2;

      // Determine window lighting state (~30% lit warmly at sunset — realistic residential occupancy)
      const litRoll = rand();
      const isLit = litRoll < (style.category === 'industrial' ? 0.16 : 0.31);
      const isDimLit = isLit && litRoll >= 0.18;
      const tint = warmTints[Math.floor(rand() * warmTints.length)];

      // Glass pane recessed depth
      heightMap.ctx.fillStyle = rgbStr(44, 44, 44);
      heightMap.ctx.fillRect(gx, gy, gw, gh);

      // Glass pane base gradient reflecting sunset warmth near bottom & twilight sky above
      const glassGrad = albedo.ctx.createLinearGradient(gx, gy, gx, gy + gh);
      if (isLit) {
        const bright = isDimLit ? 0.52 : 0.78;
        glassGrad.addColorStop(0, rgbStr(tint[0] * 0.48 * bright, tint[1] * 0.42 * bright, tint[2] * 0.34 * bright));
        glassGrad.addColorStop(0.55, rgbStr(tint[0] * 0.78 * bright, tint[1] * 0.66 * bright, tint[2] * 0.48 * bright));
        glassGrad.addColorStop(1, rgbStr(tint[0] * 0.9 * bright, tint[1] * 0.76 * bright, tint[2] * 0.56 * bright));
      } else {
        const darkVar = 0.8 + rand() * 0.35;
        glassGrad.addColorStop(0, rgbStr(28 * darkVar, 38 * darkVar, 60 * darkVar));
        glassGrad.addColorStop(0.55, rgbStr(58 * darkVar, 58 * darkVar, 76 * darkVar));
        glassGrad.addColorStop(1, rgbStr(136 * darkVar, 96 * darkVar, 76 * darkVar));
      }
      albedo.ctx.fillStyle = glassGrad;
      albedo.ctx.fillRect(gx, gy, gw, gh);

      // Glossy low roughness on glass panes (~0.10–0.16 -> 26–42) so sunset reflects off glass
      const glassRough = Math.round(26 + rand() * 16);
      rough.ctx.fillStyle = rgbStr(glassRough, glassRough, glassRough);
      rough.ctx.fillRect(gx, gy, gw, gh);

      // Subtle interior curtain folds on ~35% of windows
      const hasCurtain = rand() < 0.35;
      if (hasCurtain) {
        const curtainSide = rand() < 0.5 ? 'both' : 'left';
        const cw = curtainSide === 'both' ? gw * 0.28 : gw * 0.42;
        const cAlpha = isLit ? 0.38 : 0.22;
        const cCol = isLit ? [252, 232, 198] : [206, 200, 194];
        for (let cx = 0; cx < cw; cx += 4) {
          const fold = (cx % 8 === 0 ? 1 : 0.65) * cAlpha;
          albedo.ctx.fillStyle = rgbStr(cCol[0], cCol[1], cCol[2], fold);
          albedo.ctx.fillRect(gx + cx, gy, 3, gh);
          if (curtainSide === 'both') {
            albedo.ctx.fillRect(gx + gw - cx - 3, gy, 3, gh);
          }
        }
      }

      // Specular diagonal sky reflection glint on unlit panes
      if (!isLit) {
        albedo.ctx.save();
        albedo.ctx.beginPath();
        albedo.ctx.rect(gx, gy, gw, gh);
        albedo.ctx.clip();
        albedo.ctx.fillStyle = 'rgba(255, 204, 152, 0.14)';
        albedo.ctx.beginPath();
        albedo.ctx.moveTo(gx + gw * 0.12, gy);
        albedo.ctx.lineTo(gx + gw * 0.44, gy);
        albedo.ctx.lineTo(gx - gw * 0.1, gy + gh);
        albedo.ctx.lineTo(gx - gw * 0.35, gy + gh);
        albedo.ctx.closePath();
        albedo.ctx.fill();
        albedo.ctx.restore();
      }

      // Emissive glow for lit windows
      let shutterFrac = 0;
      const hasShutter = rand() < 0.26;
      if (hasShutter) {
        shutterFrac = 0.2 + rand() * 0.55;
      }

      if (isLit) {
        const eStrength = isDimLit ? 0.5 : 0.85 + rand() * 0.15;
        const eTop = gy + gh * shutterFrac;
        const eH = gh * (1 - shutterFrac);
        const eGrad = emissive.ctx.createLinearGradient(gx, eTop, gx, eTop + eH);
        eGrad.addColorStop(0, rgbStr(tint[0] * 0.72 * eStrength, tint[1] * 0.62 * eStrength, tint[2] * 0.42 * eStrength));
        eGrad.addColorStop(1, rgbStr(tint[0] * eStrength, tint[1] * 0.86 * eStrength, tint[2] * 0.58 * eStrength));
        emissive.ctx.fillStyle = eGrad;
        emissive.ctx.fillRect(gx, eTop, gw, eH);

        // Soft interior ceiling/curtain occlusion variation inside emissive pane
        if (hasCurtain) {
          emissive.ctx.fillStyle = 'rgba(0,0,0,0.28)';
          emissive.ctx.fillRect(gx, eTop, gw * 0.24, eH);
          emissive.ctx.fillRect(gx + gw * 0.76, eTop, gw * 0.24, eH);
        }
      }

      // Roller shutter (panjur) partially drawn down from top
      if (hasShutter) {
        const sh = gh * shutterFrac;
        const panjurRgb = style.panjurColor ? hexToRgb(style.panjurColor) : { r: 194, g: 186, b: 172 };
        albedo.ctx.fillStyle = rgbStr(panjurRgb.r, panjurRgb.g, panjurRgb.b);
        albedo.ctx.fillRect(gx, gy, gw, sh);
        for (let sy = gy + 3; sy < gy + sh; sy += 4) {
          albedo.ctx.fillStyle = 'rgba(30, 26, 22, 0.28)';
          albedo.ctx.fillRect(gx, sy, gw, 1.5);
        }
        albedo.ctx.fillStyle = rgbStr(panjurRgb.r - 36, panjurRgb.g - 34, panjurRgb.b - 30);
        albedo.ctx.fillRect(gx, gy + sh - 3, gw, 3);
        rough.ctx.fillStyle = rgbStr(178, 178, 178);
        rough.ctx.fillRect(gx, gy, gw, sh);
      }

      // Mullions (vertical center + occasional transom horizontal bar)
      const mulX = Math.round(gx + gw * 0.5 - 2);
      albedo.ctx.fillStyle = rgbStr(frameRgb.r, frameRgb.g, frameRgb.b);
      albedo.ctx.fillRect(mulX, gy, 4, gh);
      rough.ctx.fillStyle = rgbStr(140, 140, 140);
      rough.ctx.fillRect(mulX, gy, 4, gh);
      emissive.ctx.fillStyle = '#000000';
      emissive.ctx.fillRect(mulX, gy, 4, gh);

      if (rand() < 0.72) {
        const mulY = Math.round(gy + gh * 0.34);
        albedo.ctx.fillStyle = rgbStr(frameRgb.r, frameRgb.g, frameRgb.b);
        albedo.ctx.fillRect(gx, mulY, gw, 3);
        rough.ctx.fillStyle = rgbStr(140, 140, 140);
        rough.ctx.fillRect(gx, mulY, gw, 3);
        emissive.ctx.fillStyle = '#000000';
        emissive.ctx.fillRect(gx, mulY, gw, 3);
      }

      // Protruding window sill (denizliği)
      albedo.ctx.fillStyle = rgbStr(trimRgb.r + 18, trimRgb.g + 16, trimRgb.b + 14);
      albedo.ctx.fillRect(wx - 5, wy + winH + 1, winW + 10, 6);
      albedo.ctx.fillStyle = 'rgba(20, 14, 12, 0.32)';
      albedo.ctx.fillRect(wx - 5, wy + winH + 7, winW + 10, 3);
      rough.ctx.fillStyle = rgbStr(198, 198, 198);
      rough.ctx.fillRect(wx - 5, wy + winH + 1, winW + 10, 6);
      heightMap.ctx.fillStyle = rgbStr(228, 228, 228);
      heightMap.ctx.fillRect(wx - 5, wy + winH + 1, winW + 10, 6);

      // Subtle French balcony safety rail bar on select windows
      if (style.category !== 'industrial' && rand() < 0.24) {
        const railY = wy + winH - 18;
        albedo.ctx.fillStyle = 'rgba(42, 44, 50, 0.85)';
        albedo.ctx.fillRect(wx + 2, railY, winW - 4, 2);
        albedo.ctx.fillRect(wx + 2, railY + 12, winW - 4, 2);
        for (let rx = wx + 8; rx < wx + winW - 6; rx += 9) {
          albedo.ctx.fillRect(rx, railY, 1.5, 16);
        }
        emissive.ctx.fillStyle = 'rgba(0,0,0,0.65)';
        emissive.ctx.fillRect(wx + 2, railY, winW - 4, 2);
      }
    }
  }

  const map = finalizeTexture(albedo.canvas, { srgb: true, anisotropy });
  const normalMap = buildHeightToNormalTexture(heightMap.canvas, 2.6, anisotropy);
  const roughnessMap = finalizeTexture(rough.canvas, { srgb: false, anisotropy });
  const emissiveMap = finalizeTexture(emissive.canvas, { srgb: true, anisotropy });

  const material = new THREE.MeshStandardMaterial({
    name: `facade_${style.name}`,
    map,
    normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap,
    emissive: new THREE.Color(0xffcf88),
    emissiveMap,
    emissiveIntensity: 0.78,
    roughness: 1.0,
    metalness: style.category === 'industrial' ? 0.22 : 0.04,
  });

  // Matching ground-floor residential/plinth plaster material (no dense upper windows)
  const groundSet = buildGroundPlasterTextureSet(style, baseRgb, trimRgb, anisotropy);

  return {
    name: style.name,
    category: style.category || 'apartment',
    pbrKind: style.pbrKind || 'plaster',
    baseColor: style.baseColor,
    material,
    groundMaterial: groundSet.material,
    tileWidth,
    tileHeight,
    hasStorefront: style.hasStorefront,
    textures: [map, normalMap, roughnessMap, emissiveMap, ...groundSet.textures],
    materials: [material, groundSet.material],
  };
}

function buildGroundPlasterTextureSet(style, baseRgb, trimRgb, anisotropy) {
  const width = 512;
  const height = 256;
  const rand = seededRandom(hashString(`ground_${style.name}`));
  const albedo = makeCanvas(width, height);
  const rough = makeCanvas(width, height);
  const heightMap = makeCanvas(width, height);

  paintPlasterNoise(albedo.ctx, width, height, baseRgb, rand, 12, true);
  heightMap.ctx.fillStyle = rgbStr(142, 142, 142);
  heightMap.ctx.fillRect(0, 0, width, height);

  rough.ctx.fillStyle = rgbStr(222, 222, 222);
  rough.ctx.fillRect(0, 0, width, height);

  // Subtle horizontal stone dado / plinth base (subasman) along bottom 28%
  const plinthH = 74;
  const plinthY = height - plinthH;
  const plinthBase = { r: baseRgb.r * 0.72, g: baseRgb.g * 0.70, b: baseRgb.b * 0.68 };
  albedo.ctx.fillStyle = rgbStr(plinthBase.r, plinthBase.g, plinthBase.b);
  albedo.ctx.fillRect(0, plinthY, width, plinthH);
  heightMap.ctx.fillStyle = rgbStr(174, 174, 174);
  heightMap.ctx.fillRect(0, plinthY, width, plinthH);

  // Ashlar joint lines on plinth
  albedo.ctx.strokeStyle = 'rgba(28, 22, 18, 0.22)';
  albedo.ctx.lineWidth = 1.5;
  for (let y = plinthY; y <= height; y += 24) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, y);
    albedo.ctx.lineTo(width, y);
    albedo.ctx.stroke();
    heightMap.ctx.fillStyle = rgbStr(124, 124, 124);
    heightMap.ctx.fillRect(0, y - 1, width, 2);
  }
  for (let row = 0; row < 4; row++) {
    const off = (row % 2) * 32;
    for (let x = off; x < width; x += 64) {
      albedo.ctx.beginPath();
      albedo.ctx.moveTo(x, plinthY + row * 24);
      albedo.ctx.lineTo(x, plinthY + (row + 1) * 24);
      albedo.ctx.stroke();
      heightMap.ctx.fillStyle = rgbStr(124, 124, 124);
      heightMap.ctx.fillRect(x - 1, plinthY + row * 24, 2, 24);
    }
  }

  // Ground contact dirt gradient
  const dirt = albedo.ctx.createLinearGradient(0, height - 36, 0, height);
  dirt.addColorStop(0, 'rgba(30, 22, 16, 0)');
  dirt.addColorStop(1, 'rgba(28, 20, 14, 0.30)');
  albedo.ctx.fillStyle = dirt;
  albedo.ctx.fillRect(0, height - 36, width, 36);

  // Top belt course molding
  albedo.ctx.fillStyle = rgbStr(trimRgb.r + 6, trimRgb.g + 5, trimRgb.b + 4);
  albedo.ctx.fillRect(0, 0, width, 12);
  albedo.ctx.fillStyle = 'rgba(25, 18, 14, 0.24)';
  albedo.ctx.fillRect(0, 12, width, 5);
  heightMap.ctx.fillStyle = rgbStr(196, 196, 196);
  heightMap.ctx.fillRect(0, 0, width, 12);

  // Apartment entrance glass door with subtle canopy shadow
  const doorX = 216;
  const doorW = 80;
  const doorH = 148;
  const doorY = height - doorH;
  albedo.ctx.fillStyle = rgbStr(trimRgb.r - 14, trimRgb.g - 14, trimRgb.b - 12);
  albedo.ctx.fillRect(doorX - 10, doorY - 10, doorW + 20, doorH + 10);
  heightMap.ctx.fillStyle = rgbStr(184, 184, 184);
  heightMap.ctx.fillRect(doorX - 10, doorY - 10, doorW + 20, 10);
  albedo.ctx.fillStyle = rgbStr(64, 58, 54);
  albedo.ctx.fillRect(doorX, doorY, doorW, doorH);
  heightMap.ctx.fillStyle = rgbStr(68, 68, 68);
  heightMap.ctx.fillRect(doorX, doorY, doorW, doorH);
  albedo.ctx.fillStyle = rgbStr(116, 122, 134, 0.78);
  albedo.ctx.fillRect(doorX + 10, doorY + 14, doorW - 20, 74);
  rough.ctx.fillStyle = rgbStr(58, 58, 58);
  rough.ctx.fillRect(doorX + 10, doorY + 14, doorW - 20, 74);

  // Subtle architectural ground-floor windows with blinds & thin louvered vents (no stark black squares)
  for (const wx of [62, 382]) {
    albedo.ctx.fillStyle = rgbStr(trimRgb.r + 12, trimRgb.g + 10, trimRgb.b + 8);
    albedo.ctx.fillRect(wx - 4, 48, 76, 62);
    albedo.ctx.fillStyle = rgbStr(78, 86, 98);
    albedo.ctx.fillRect(wx, 52, 68, 52);
    albedo.ctx.fillStyle = rgbStr(156, 150, 140, 0.55);
    for (let sy = 56; sy < 100; sy += 6) {
      albedo.ctx.fillRect(wx + 4, sy, 60, 2);
    }
    heightMap.ctx.fillStyle = rgbStr(86, 86, 86);
    heightMap.ctx.fillRect(wx, 52, 68, 52);
    rough.ctx.fillStyle = rgbStr(72, 72, 72);
    rough.ctx.fillRect(wx, 52, 68, 52);
    albedo.ctx.fillStyle = rgbStr(trimRgb.r + 14, trimRgb.g + 12, trimRgb.b + 10);
    albedo.ctx.fillRect(wx - 6, 106, 80, 6);
    heightMap.ctx.fillStyle = rgbStr(210, 210, 210);
    heightMap.ctx.fillRect(wx - 6, 106, 80, 6);
  }

  const map = finalizeTexture(albedo.canvas, { srgb: true, anisotropy });
  const normalMap = buildHeightToNormalTexture(heightMap.canvas, 2.0, anisotropy);
  const roughnessMap = finalizeTexture(rough.canvas, { srgb: false, anisotropy });

  const material = new THREE.MeshStandardMaterial({
    name: `facade_ground_${style.name}`,
    map,
    normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap,
    roughness: 1.0,
    metalness: 0.04,
  });

  return { material, textures: [map, normalMap, roughnessMap] };
}

function buildStorefrontTextureSet(cfg, anisotropy) {
  const width = 512;
  const height = 256;
  const tileWidth = 12.0;
  const tileHeight = 3.6;
  const rand = seededRandom(hashString(`storefront_${cfg.name}`));

  const albedo = makeCanvas(width, height);
  const rough = makeCanvas(width, height);
  const emissive = makeCanvas(width, height);

  const wallRgb = hexToRgb(cfg.wallColor);
  const awningRgb = hexToRgb(cfg.awningColor);
  const signRgb = hexToRgb(cfg.signColor);

  // Plaster surround
  paintPlasterNoise(albedo.ctx, width, height, wallRgb, rand, 9, false);
  rough.ctx.fillStyle = rgbStr(216, 216, 216);
  rough.ctx.fillRect(0, 0, width, height);
  emissive.ctx.fillStyle = '#000000';
  emissive.ctx.fillRect(0, 0, width, height);

  // Stone base kickplate
  albedo.ctx.fillStyle = rgbStr(78, 74, 72);
  albedo.ctx.fillRect(0, height - 22, width, 22);
  const dirt = albedo.ctx.createLinearGradient(0, height - 28, 0, height);
  dirt.addColorStop(0, 'rgba(0,0,0,0)');
  dirt.addColorStop(1, 'rgba(0,0,0,0.28)');
  albedo.ctx.fillStyle = dirt;
  albedo.ctx.fillRect(0, height - 28, width, 28);

  // Two wide Turkish shopfront bays
  const bays = [
    { x: 18, w: 226 },
    { x: 268, w: 226 },
  ];

  bays.forEach((bay, idx) => {
    const isClosedShutter = cfg.closedBay === idx;

    // Signboard fascia above awning
    const signY = 14;
    const signH = 44;
    albedo.ctx.fillStyle = rgbStr(signRgb.r, signRgb.g, signRgb.b);
    albedo.ctx.fillRect(bay.x, signY, bay.w, signH);
    albedo.ctx.strokeStyle = 'rgba(255,245,220,0.35)';
    albedo.ctx.lineWidth = 2;
    albedo.ctx.strokeRect(bay.x + 2, signY + 2, bay.w - 4, signH - 4);
    rough.ctx.fillStyle = rgbStr(120, 120, 120);
    rough.ctx.fillRect(bay.x, signY, bay.w, signH);

    // Abstract shop fascia graphic bars (no garbled text)
    albedo.ctx.fillStyle = rgbStr(242, 232, 210, 0.72);
    albedo.ctx.fillRect(bay.x + 18, signY + 14, bay.w * 0.42, 8);
    albedo.ctx.fillStyle = rgbStr(242, 232, 210, 0.4);
    albedo.ctx.fillRect(bay.x + 18, signY + 27, bay.w * 0.28, 5);
    albedo.ctx.fillStyle = rgbStr(awningRgb.r + 45, awningRgb.g + 40, awningRgb.b + 30, 0.85);
    albedo.ctx.fillRect(bay.x + bay.w - 38, signY + 12, 20, 20);

    // Subtle warm backlit sign glow on open shops
    if (!isClosedShutter) {
      emissive.ctx.fillStyle = rgbStr(signRgb.r * 0.55 + 90, signRgb.g * 0.5 + 70, signRgb.b * 0.35 + 40);
      emissive.ctx.fillRect(bay.x + 16, signY + 12, bay.w * 0.46, 22);
    }

    // Shop interior / shutter area
    const winY = 88;
    const winH = height - 22 - winY;
    if (isClosedShutter) {
      // Closed ribbed metal roller shutter (kepenk)
      albedo.ctx.fillStyle = rgbStr(132, 134, 138);
      albedo.ctx.fillRect(bay.x, winY, bay.w, winH);
      for (let sy = winY; sy < winY + winH; sy += 6) {
        albedo.ctx.fillStyle = sy % 12 === 0 ? 'rgba(30,30,36,0.32)' : 'rgba(220,224,230,0.22)';
        albedo.ctx.fillRect(bay.x, sy, bay.w, 2);
      }
      // Subtle lock plate
      albedo.ctx.fillStyle = '#383a40';
      albedo.ctx.fillRect(bay.x + bay.w * 0.5 - 10, winY + winH - 20, 20, 10);
      rough.ctx.fillStyle = rgbStr(148, 148, 148);
      rough.ctx.fillRect(bay.x, winY, bay.w, winH);
    } else {
      // Wide warmly lit shop display glass
      const warmGrad = albedo.ctx.createLinearGradient(bay.x, winY, bay.x, winY + winH);
      warmGrad.addColorStop(0, rgbStr(196, 152, 98));
      warmGrad.addColorStop(0.55, rgbStr(236, 192, 128));
      warmGrad.addColorStop(1, rgbStr(148, 108, 72));
      albedo.ctx.fillStyle = warmGrad;
      albedo.ctx.fillRect(bay.x, winY, bay.w, winH);

      // Subtle interior display silhouettes (shelves/mannequins/counter)
      albedo.ctx.fillStyle = 'rgba(72, 46, 30, 0.38)';
      albedo.ctx.fillRect(bay.x + 12, winY + winH - 42, bay.w - 24, 42);
      for (let sx = bay.x + 18; sx < bay.x + bay.w - 26; sx += 44) {
        albedo.ctx.fillStyle = 'rgba(84, 58, 38, 0.3)';
        albedo.ctx.fillRect(sx, winY + 24, 24, winH - 68);
      }

      // Glossy glass roughness
      rough.ctx.fillStyle = rgbStr(42, 42, 42);
      rough.ctx.fillRect(bay.x, winY, bay.w, winH);

      // Warm interior emissive glow
      const eGrad = emissive.ctx.createLinearGradient(bay.x, winY, bay.x, winY + winH);
      eGrad.addColorStop(0, rgbStr(225, 174, 104));
      eGrad.addColorStop(0.6, rgbStr(255, 206, 134));
      eGrad.addColorStop(1, rgbStr(178, 130, 74));
      emissive.ctx.fillStyle = eGrad;
      emissive.ctx.fillRect(bay.x + 4, winY + 4, bay.w - 8, winH - 8);

      // Darken mullions & glass door frame
      albedo.ctx.strokeStyle = rgbStr(48, 46, 46);
      albedo.ctx.lineWidth = 6;
      albedo.ctx.strokeRect(bay.x + 3, winY + 3, bay.w - 6, winH - 6);
      const midX = bay.x + Math.round(bay.w * 0.68);
      albedo.ctx.fillStyle = rgbStr(48, 46, 46);
      albedo.ctx.fillRect(midX, winY, 6, winH);
      emissive.ctx.fillStyle = '#000000';
      emissive.ctx.fillRect(midX - 1, winY, 8, winH);
    }

    // Crisp colored awning (tente) overhanging top of window
    const awningY = 58;
    const awningH = 34;
    if (cfg.striped) {
      const stripeW = 16;
      for (let sx = 0; sx < bay.w + 8; sx += stripeW) {
        const isCream = Math.floor(sx / stripeW) % 2 === 1;
        albedo.ctx.fillStyle = isCream
          ? rgbStr(236, 224, 202)
          : rgbStr(awningRgb.r, awningRgb.g, awningRgb.b);
        albedo.ctx.fillRect(bay.x - 4 + sx, awningY, Math.min(stripeW, bay.w + 8 - sx), awningH);
      }
    } else {
      albedo.ctx.fillStyle = rgbStr(awningRgb.r, awningRgb.g, awningRgb.b);
      albedo.ctx.fillRect(bay.x - 4, awningY, bay.w + 8, awningH);
      // Cream edge trim stripe
      albedo.ctx.fillStyle = rgbStr(236, 224, 200, 0.85);
      albedo.ctx.fillRect(bay.x - 4, awningY + awningH - 7, bay.w + 8, 3);
    }

    // Scalloped awning shadow below valance
    const awShadow = albedo.ctx.createLinearGradient(0, awningY + awningH, 0, awningY + awningH + 18);
    awShadow.addColorStop(0, 'rgba(18, 12, 10, 0.5)');
    awShadow.addColorStop(1, 'rgba(18, 12, 10, 0)');
    albedo.ctx.fillStyle = awShadow;
    albedo.ctx.fillRect(bay.x - 2, awningY + awningH, bay.w + 4, 18);
    rough.ctx.fillStyle = rgbStr(204, 204, 204);
    rough.ctx.fillRect(bay.x - 4, awningY, bay.w + 8, awningH);
    emissive.ctx.fillStyle = '#000000';
    emissive.ctx.fillRect(bay.x - 4, awningY, bay.w + 8, awningH);
  });

  const map = finalizeTexture(albedo.canvas, { srgb: true, anisotropy });
  const roughnessMap = finalizeTexture(rough.canvas, { srgb: false, anisotropy });
  const emissiveMap = finalizeTexture(emissive.canvas, { srgb: true, anisotropy });

  const material = new THREE.MeshStandardMaterial({
    name: `storefront_${cfg.name}`,
    map,
    roughnessMap,
    emissive: new THREE.Color(0xffcf88),
    emissiveMap,
    emissiveIntensity: 0.85,
    roughness: 1.0,
    metalness: 0.06,
  });

  return {
    name: cfg.name,
    awningColor: cfg.awningColor,
    material,
    tileWidth,
    tileHeight,
    textures: [map, roughnessMap, emissiveMap],
    materials: [material],
  };
}

function buildRoofTileTextures(anisotropy) {
  const size = 512;
  const rand = seededRandom(hashString('turkish_kiremit_roof'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  // Base terracotta mortar shadow
  albedo.ctx.fillStyle = '#6c301e';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(218, 218, 218);
  rough.ctx.fillRect(0, 0, size, size);

  const cols = 16;
  const rows = 12;
  const cw = size / cols;
  const rh = size / rows;

  for (let r = 0; r < rows; r++) {
    const ry = r * rh;
    for (let c = 0; c < cols; c++) {
      const rx = c * cw;
      const v = rand();
      // Natural kiremit variation: terracotta orange, brick red, weathered burnt sienna
      const cr = 168 + (v - 0.5) * 44;
      const cg = 78 + (v - 0.5) * 28;
      const cb = 48 + (v - 0.5) * 20;

      // Barrel curvature gradient across width
      const tileGrad = albedo.ctx.createLinearGradient(rx, ry, rx + cw, ry);
      tileGrad.addColorStop(0, rgbStr(cr - 28, cg - 18, cb - 14));
      tileGrad.addColorStop(0.32, rgbStr(cr + 18, cg + 10, cb + 6));
      tileGrad.addColorStop(0.68, rgbStr(cr + 6, cg + 2, cb));
      tileGrad.addColorStop(1, rgbStr(cr - 36, cg - 22, cb - 16));
      albedo.ctx.fillStyle = tileGrad;
      albedo.ctx.fillRect(rx, ry, cw, rh);

      // Overlap shadow at bottom edge of row
      albedo.ctx.fillStyle = 'rgba(32, 12, 8, 0.42)';
      albedo.ctx.fillRect(rx, ry + rh - 5, cw, 5);
      albedo.ctx.fillStyle = 'rgba(255, 198, 150, 0.14)';
      albedo.ctx.fillRect(rx + 2, ry + 1, cw - 4, 4);

      const rv = clampByte(192 + (rand() - 0.5) * 40);
      rough.ctx.fillStyle = rgbStr(rv, rv, rv);
      rough.ctx.fillRect(rx, ry, cw, rh);
    }
  }

  // Subtle lichen/dust speckles
  for (let i = 0; i < 1100; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const tone = rand() < 0.7 ? 'rgba(56, 30, 18, 0.18)' : 'rgba(130, 118, 86, 0.14)';
    albedo.ctx.fillStyle = tone;
    albedo.ctx.fillRect(x, y, 2 + rand() * 4, 2 + rand() * 4);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildRoofFlatTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('roof_flat_concrete'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  paintPlasterNoise(albedo.ctx, size, size, { r: 128, g: 124, b: 118 }, rand, 18, false);
  rough.ctx.fillStyle = rgbStr(230, 230, 230);
  rough.ctx.fillRect(0, 0, size, size);

  // Waterproofing membrane seams
  albedo.ctx.strokeStyle = 'rgba(62, 58, 54, 0.42)';
  albedo.ctx.lineWidth = 2;
  for (let x = 0; x < size; x += 64) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(x, 0);
    albedo.ctx.lineTo(x, size);
    albedo.ctx.stroke();
  }
  for (let y = 0; y < size; y += 64) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, y);
    albedo.ctx.lineTo(size, y);
    albedo.ctx.stroke();
  }

  // Gravel pebbles & subtle dark puddles/stains
  for (let i = 0; i < 1600; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const tone = 96 + rand() * 68;
    albedo.ctx.fillStyle = rgbStr(tone, tone - 2, tone - 5, 0.36);
    albedo.ctx.fillRect(px, py, 2, 2);
  }
  for (let i = 0; i < 12; i++) {
    const sx = rand() * size;
    const sy = rand() * size;
    const sr = 12 + rand() * 28;
    const g = albedo.ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
    g.addColorStop(0, 'rgba(72, 68, 64, 0.25)');
    g.addColorStop(1, 'rgba(72, 68, 64, 0)');
    albedo.ctx.fillStyle = g;
    albedo.ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    rough.ctx.fillStyle = 'rgba(180,180,180,0.45)';
    rough.ctx.beginPath();
    rough.ctx.arc(sx, sy, sr * 0.7, 0, Math.PI * 2);
    rough.ctx.fill();
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildAsphaltTextures(anisotropy) {
  const size = 512;
  const rand = seededRandom(hashString('asphalt_grain'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  albedo.ctx.fillStyle = '#52555e';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(196, 196, 196);
  rough.ctx.fillRect(0, 0, size, size);

  // Fine mineral aggregate noise
  const aImg = albedo.ctx.getImageData(0, 0, size, size);
  const rImg = rough.ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < aImg.data.length; i += 4) {
    const n = (rand() - 0.5) * 30;
    const glint = rand() < 0.03 ? 32 : 0;
    aImg.data[i] = clampByte(82 + n + glint);
    aImg.data[i + 1] = clampByte(85 + n + glint);
    aImg.data[i + 2] = clampByte(94 + n + glint);

    const rv = clampByte(188 + (rand() - 0.5) * 44 - glint * 1.6);
    rImg.data[i] = rv;
    rImg.data[i + 1] = rv;
    rImg.data[i + 2] = rv;
  }
  albedo.ctx.putImageData(aImg, 0, 0);
  rough.ctx.putImageData(rImg, 0, 0);

  // Subtle tire wear sheen patches
  for (let i = 0; i < 24; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const pr = 26 + rand() * 68;
    const g = albedo.ctx.createRadialGradient(px, py, 2, px, py, pr);
    g.addColorStop(0, 'rgba(54, 57, 64, 0.28)');
    g.addColorStop(1, 'rgba(54, 57, 64, 0)');
    albedo.ctx.fillStyle = g;
    albedo.ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildSidewalkTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('sidewalk_pavers'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  albedo.ctx.fillStyle = '#9f968a';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(216, 216, 216);
  rough.ctx.fillRect(0, 0, size, size);

  const tiles = 8;
  const step = size / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      const shade = (rand() - 0.5) * 20;
      albedo.ctx.fillStyle = rgbStr(160 + shade, 151 + shade * 0.95, 139 + shade * 0.9);
      albedo.ctx.fillRect(c * step + 1, r * step + 1, step - 2, step - 2);
      const rv = clampByte(206 + (rand() - 0.5) * 28);
      rough.ctx.fillStyle = rgbStr(rv, rv, rv);
      rough.ctx.fillRect(c * step + 1, r * step + 1, step - 2, step - 2);
    }
  }

  albedo.ctx.strokeStyle = 'rgba(72, 66, 58, 0.42)';
  albedo.ctx.lineWidth = 1.5;
  for (let i = 0; i <= tiles; i++) {
    const p = i * step;
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(p, 0);
    albedo.ctx.lineTo(p, size);
    albedo.ctx.stroke();
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, p);
    albedo.ctx.lineTo(size, p);
    albedo.ctx.stroke();
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildGrassTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('grass_warm_turkish'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  // Warm muted Mediterranean/Marmara olive-green (not neon!)
  albedo.ctx.fillStyle = '#5f6f42';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(232, 232, 232);
  rough.ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 42; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const pr = 16 + rand() * 44;
    const dry = rand() < 0.35;
    const col = dry ? 'rgba(132, 122, 68, 0.24)' : 'rgba(74, 96, 48, 0.24)';
    const g = albedo.ctx.createRadialGradient(px, py, 2, px, py, pr);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(95,111,66,0)');
    albedo.ctx.fillStyle = g;
    albedo.ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  for (let i = 0; i < 3200; i++) {
    const gx = rand() * size;
    const gy = rand() * size;
    const gVar = (rand() - 0.5) * 34;
    albedo.ctx.fillStyle = rgbStr(92 + gVar, 110 + gVar * 1.1, 62 + gVar * 0.6, 0.55);
    albedo.ctx.fillRect(gx, gy, 2, 3);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildPlazaTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('plaza_stone_pavers'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  albedo.ctx.fillStyle = '#c4b199';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(205, 205, 205);
  rough.ctx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const shade = (rand() - 0.5) * 20;
      albedo.ctx.fillStyle = rgbStr(196 + shade, 178 + shade * 0.9, 154 + shade * 0.85);
      albedo.ctx.fillRect(c * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildParkingTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('parking_tarmac'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  albedo.ctx.fillStyle = '#3c3e45';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(220, 220, 220);
  rough.ctx.fillRect(0, 0, size, size);

  const img = albedo.ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rand() - 0.5) * 18;
    img.data[i] = clampByte(60 + n);
    img.data[i + 1] = clampByte(62 + n);
    img.data[i + 2] = clampByte(69 + n);
  }
  albedo.ctx.putImageData(img, 0, 0);

  // Faint concrete grid & faded parking stall lines
  albedo.ctx.strokeStyle = 'rgba(220, 214, 198, 0.22)';
  albedo.ctx.lineWidth = 3;
  for (let x = 0; x <= size; x += 64) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(x, 0);
    albedo.ctx.lineTo(x, size);
    albedo.ctx.stroke();
  }
  albedo.ctx.strokeStyle = 'rgba(28, 30, 34, 0.35)';
  albedo.ctx.lineWidth = 1.5;
  for (let y = 0; y <= size; y += 64) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, y);
    albedo.ctx.lineTo(size, y);
    albedo.ctx.stroke();
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildMosqueStoneTextures(anisotropy) {
  const size = 512;
  const rand = seededRandom(hashString('mosque_limestone_ashlar'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);
  const heightMap = makeCanvas(size, size);

  paintPlasterNoise(albedo.ctx, size, size, { r: 222, g: 208, b: 184 }, rand, 12, false);
  rough.ctx.fillStyle = rgbStr(204, 204, 204);
  rough.ctx.fillRect(0, 0, size, size);
  heightMap.ctx.fillStyle = rgbStr(148, 148, 148);
  heightMap.ctx.fillRect(0, 0, size, size);

  // Crisp Ottoman limestone ashlar block courses (küfeki taşı) with recessed mortar joints
  const rows = 12;
  const cols = 6;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const shade = (rand() - 0.5) * 18;
      // Subtle alternating warmer stone band every 3 courses (Ottoman ablaq accent)
      const isBand = r % 3 === 0;
      const br = isBand ? 198 : 224;
      const bg = isBand ? 178 : 210;
      const bb = isBand ? 152 : 186;
      const bx = c * cw + off + 2;
      const by = r * rh + 2;
      albedo.ctx.fillStyle = rgbStr(br + shade, bg + shade * 0.96, bb + shade * 0.9, 0.95);
      albedo.ctx.fillRect(bx, by, cw - 4, rh - 4);
      const stoneH = Math.round(166 + (rand() - 0.5) * 14);
      heightMap.ctx.fillStyle = rgbStr(stoneH, stoneH, stoneH);
      heightMap.ctx.fillRect(bx, by, cw - 4, rh - 4);
      // Recessed vertical joint
      heightMap.ctx.fillStyle = rgbStr(88, 88, 88);
      heightMap.ctx.fillRect(c * cw + off - 1, r * rh, 2.5, rh);
    }
    albedo.ctx.strokeStyle = 'rgba(116, 100, 78, 0.42)';
    albedo.ctx.lineWidth = 2;
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, r * rh);
    albedo.ctx.lineTo(size, r * rh);
    albedo.ctx.stroke();
    heightMap.ctx.fillStyle = rgbStr(82, 82, 82);
    heightMap.ctx.fillRect(0, r * rh - 1.5, size, 3);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    normalMap: buildHeightToNormalTexture(heightMap.canvas, 2.4, anisotropy),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildMosqueLeadTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('mosque_lead_kursun'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);
  const heightMap = makeCanvas(size, size);

  // Muted blue-gray weathered Ottoman lead (kurşun)
  albedo.ctx.fillStyle = '#687683';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(116, 116, 116);
  rough.ctx.fillRect(0, 0, size, size);
  heightMap.ctx.fillStyle = rgbStr(126, 126, 126);
  heightMap.ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 36; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const pr = 16 + rand() * 44;
    const d = (rand() - 0.5) * 26;
    const g = albedo.ctx.createRadialGradient(px, py, 2, px, py, pr);
    g.addColorStop(0, rgbStr(104 + d, 118 + d, 132 + d, 0.28));
    g.addColorStop(1, rgbStr(104 + d, 118 + d, 132 + d, 0));
    albedo.ctx.fillStyle = g;
    albedo.ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  // Raised standing lead seam ribs
  const seams = 16;
  const sw = size / seams;
  for (let i = 0; i < seams; i++) {
    const x = i * sw;
    albedo.ctx.fillStyle = 'rgba(38, 44, 52, 0.52)';
    albedo.ctx.fillRect(x, 0, 2, size);
    albedo.ctx.fillStyle = 'rgba(186, 200, 214, 0.34)';
    albedo.ctx.fillRect(x + 2, 0, 1.5, size);
    rough.ctx.fillStyle = rgbStr(92, 92, 92);
    rough.ctx.fillRect(x + 1, 0, 3, size);
    heightMap.ctx.fillStyle = rgbStr(225, 225, 225);
    heightMap.ctx.fillRect(x, 0, 3.5, size);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    normalMap: buildHeightToNormalTexture(heightMap.canvas, 2.2, anisotropy),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildMosqueWindowTextures(anisotropy) {
  const size = 256;
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);
  const heightMap = makeCanvas(size, size);
  const emissive = makeCanvas(size, size);

  // Dark bronze/amber sanctuary glass background
  albedo.ctx.fillStyle = '#332b26';
  albedo.ctx.fillRect(0, 0, size, size);
  rough.ctx.fillStyle = rgbStr(46, 46, 46);
  rough.ctx.fillRect(0, 0, size, size);
  heightMap.ctx.fillStyle = rgbStr(90, 90, 90);
  heightMap.ctx.fillRect(0, 0, size, size);

  // Warm sanctuary glow behind stained panes
  const glow = emissive.ctx.createLinearGradient(0, 0, 0, size);
  glow.addColorStop(0.0, 'rgba(255, 196, 108, 0.72)');
  glow.addColorStop(0.55, 'rgba(255, 178, 86, 0.88)');
  glow.addColorStop(1.0, 'rgba(220, 140, 66, 0.62)');
  emissive.ctx.fillStyle = glow;
  emissive.ctx.fillRect(0, 0, size, size);

  // Subtle multi-hue Ottoman stained-glass (revzen) jewels
  const cell = 32;
  const jewels = ['#8b5a2b', '#4d6678', '#7a3f3a', '#a87d39'];
  for (let gy = 0; gy < size; gy += cell) {
    for (let gx = 0; gx < size; gx += cell) {
      const idx = ((gx / cell) + (gy / cell) * 3) % jewels.length;
      albedo.ctx.fillStyle = jewels[idx];
      albedo.ctx.globalAlpha = 0.65;
      albedo.ctx.fillRect(gx + 3, gy + 3, cell - 6, cell - 6);
      albedo.ctx.globalAlpha = 1.0;
    }
  }

  // Carved stone/bronze geometric diamond & grid mullions
  const drawLattice = (ctx, stroke, width) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    for (let k = 0; k <= size; k += cell) {
      ctx.beginPath();
      ctx.moveTo(k, 0);
      ctx.lineTo(k, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, k);
      ctx.lineTo(size, k);
      ctx.stroke();
    }
    for (let d = -size; d <= size * 2; d += cell) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d + size, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d, size);
      ctx.lineTo(d + size, 0);
      ctx.stroke();
    }
  };

  drawLattice(albedo.ctx, '#4f4338', 4.5);
  drawLattice(rough.ctx, rgbStr(175, 175, 175), 5.0);
  drawLattice(heightMap.ctx, rgbStr(215, 215, 215), 5.0);
  drawLattice(emissive.ctx, '#000000', 5.5);

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    normalMap: buildHeightToNormalTexture(heightMap.canvas, 2.5, anisotropy),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
    emissiveMap: finalizeTexture(emissive.canvas, { srgb: true, anisotropy }),
  };
}

function buildSoilTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('earth_gravel_soil'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  paintPlasterNoise(albedo.ctx, size, size, { r: 160, g: 147, b: 127 }, rand, 15, false);
  rough.ctx.fillStyle = rgbStr(236, 236, 236);
  rough.ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const s = 1 + rand() * 3;
    const tone = 118 + rand() * 68;
    albedo.ctx.fillStyle = rgbStr(tone + 8, tone, tone - 12, 0.44);
    albedo.ctx.fillRect(px, py, s, s);
  }

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildConcreteWallTextures(anisotropy) {
  const size = 512;
  const rand = seededRandom(hashString('d100_retaining_wall'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  paintPlasterNoise(albedo.ctx, size, size, { r: 146, g: 142, b: 135 }, rand, 14, true);
  rough.ctx.fillStyle = rgbStr(218, 218, 218);
  rough.ctx.fillRect(0, 0, size, size);

  // Concrete formwork panel seams (2x4 panels)
  albedo.ctx.strokeStyle = 'rgba(48, 44, 40, 0.46)';
  albedo.ctx.lineWidth = 2.5;
  for (let x = 0; x <= size; x += 128) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(x, 0);
    albedo.ctx.lineTo(x, size);
    albedo.ctx.stroke();
  }
  for (let y = 0; y <= size; y += 256) {
    albedo.ctx.beginPath();
    albedo.ctx.moveTo(0, y);
    albedo.ctx.lineTo(size, y);
    albedo.ctx.stroke();
  }

  // Tie-rod cones & base moisture stain
  for (let px = 32; px < size; px += 128) {
    for (let py = 64; py < size; py += 128) {
      albedo.ctx.fillStyle = 'rgba(54, 50, 46, 0.55)';
      albedo.ctx.beginPath();
      albedo.ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      albedo.ctx.arc(px + 64, py, 3.5, 0, Math.PI * 2);
      albedo.ctx.fill();
    }
  }
  const damp = albedo.ctx.createLinearGradient(0, size * 0.72, 0, size);
  damp.addColorStop(0, 'rgba(30, 28, 26, 0)');
  damp.addColorStop(1, 'rgba(30, 28, 26, 0.42)');
  albedo.ctx.fillStyle = damp;
  albedo.ctx.fillRect(0, size * 0.72, size, size * 0.28);

  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

function buildTunnelSoffitTextures(anisotropy) {
  const size = 256;
  const rand = seededRandom(hashString('d100_tunnel_soffit'));
  const albedo = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  paintPlasterNoise(albedo.ctx, size, size, { r: 108, g: 105, b: 102 }, rand, 12, false);
  rough.ctx.fillStyle = rgbStr(224, 224, 224);
  rough.ctx.fillRect(0, 0, size, size);

  // Ribbed concrete box-girder soffit stripes
  const ribs = 8;
  const step = size / ribs;
  for (let i = 0; i < ribs; i++) {
    const y = i * step;
    albedo.ctx.fillStyle = 'rgba(28, 26, 26, 0.44)';
    albedo.ctx.fillRect(0, y, size, 5);
    albedo.ctx.fillStyle = 'rgba(176, 172, 166, 0.16)';
    albedo.ctx.fillRect(0, y + 5, size, 3);
  }
  return {
    map: finalizeTexture(albedo.canvas, { srgb: true, anisotropy }),
    roughnessMap: finalizeTexture(rough.canvas, { srgb: false, anisotropy }),
  };
}

export function createTextures(maxAnisotropy = 8) {
  const anisotropy = Math.max(1, Math.min(8, maxAnisotropy || 8));
  const allTextures = [];
  const allMaterials = [];

  const trackPair = (pair) => {
    if (pair.map) allTextures.push(pair.map);
    if (pair.normalMap) allTextures.push(pair.normalMap);
    if (pair.roughnessMap) allTextures.push(pair.roughnessMap);
    if (pair.emissiveMap) allTextures.push(pair.emissiveMap);
    return pair;
  };

  const facadeConfigs = [
    {
      name: 'warm-cream-plaster',
      baseColor: '#e6dac6',
      trimColor: '#d7c8b0',
      frameColor: '#eae6de',
      panjurColor: '#c9bea9',
      bays: 3,
      windowSurround: true,
      spandrel: false,
      hasStorefront: true,
    },
    {
      name: 'beige-stucco',
      baseColor: '#d7c5ab',
      trimColor: '#c7b396',
      frameColor: '#5c4d42',
      panjurColor: '#b9a68b',
      bays: 4,
      windowSurround: false,
      spandrel: true,
      hasStorefront: true,
    },
    {
      name: 'terracotta-salmon',
      baseColor: '#c98970',
      trimColor: '#e3cbbd',
      frameColor: '#f0e7dc',
      panjurColor: '#d5b9a6',
      bays: 3,
      windowSurround: true,
      spandrel: false,
      hasStorefront: true,
    },
    {
      name: 'light-warm-gray',
      baseColor: '#cbc8c2',
      trimColor: '#b4b0aa',
      frameColor: '#3f434a',
      panjurColor: '#a6a4a0',
      bays: 4,
      windowSurround: false,
      spandrel: true,
      hasStorefront: true,
    },
    {
      name: 'soft-ochre',
      baseColor: '#d9b880',
      trimColor: '#e8d7b8',
      frameColor: '#66503c',
      panjurColor: '#ccb287',
      bays: 3,
      windowSurround: true,
      spandrel: false,
      hasStorefront: true,
    },
    {
      name: 'pale-sandstone',
      baseColor: '#dfd1b7',
      trimColor: '#cbba9c',
      frameColor: '#e6e0d6',
      panjurColor: '#c2b49d',
      bays: 3,
      windowSurround: false,
      spandrel: true,
      hasStorefront: true,
    },
    {
      name: 'muted-brick-warm',
      baseColor: '#b97c65',
      trimColor: '#d8c5b6',
      frameColor: '#ede6de',
      panjurColor: '#bf9b86',
      bays: 4,
      windowSurround: true,
      spandrel: false,
      hasStorefront: true,
    },
    {
      name: 'dusty-ivory-rose',
      baseColor: '#dec9c2',
      trimColor: '#e9dfd9',
      frameColor: '#5c5250',
      panjurColor: '#c9b4ad',
      bays: 3,
      windowSurround: true,
      spandrel: true,
      hasStorefront: true,
      category: 'apartment',
      pbrKind: 'plaster',
    },
    {
      name: 'modern-anthracite-travertine',
      baseColor: '#d9d5ce',
      trimColor: '#b7b3ab',
      frameColor: '#2d3138',
      panjurColor: '#8d929b',
      bays: 3,
      windowSurround: false,
      spandrel: true,
      hasStorefront: true,
      category: 'modern',
      pbrKind: 'marble',
    },
    {
      name: 'exposed-brick-apartman',
      baseColor: '#a86752',
      trimColor: '#dfd3c4',
      frameColor: '#ebe4dc',
      panjurColor: '#bba493',
      bays: 3,
      windowSurround: true,
      spandrel: false,
      hasStorefront: true,
      category: 'apartment',
      pbrKind: 'brick',
    },
    {
      name: 'detached-white-limestone',
      baseColor: '#ebe4d6',
      trimColor: '#cbbba2',
      frameColor: '#695342',
      panjurColor: '#b8a892',
      bays: 2,
      windowSurround: true,
      spandrel: false,
      hasStorefront: false,
      category: 'detached',
      pbrKind: 'plaster',
    },
    {
      name: 'industrial-metal-concrete',
      baseColor: '#9ea5ad',
      trimColor: '#767d85',
      frameColor: '#2d323a',
      panjurColor: '#6a7078',
      bays: 4,
      windowSurround: false,
      spandrel: false,
      hasStorefront: false,
      category: 'industrial',
      pbrKind: 'concrete',
    },
  ];

  const facadeStyles = facadeConfigs.map((cfg) => {
    const built = buildFacadeTextureSet(cfg, anisotropy);
    allTextures.push(...built.textures);
    allMaterials.push(...built.materials);
    return {
      name: built.name,
      category: built.category,
      pbrKind: built.pbrKind,
      baseColor: built.baseColor,
      material: built.material,
      groundMaterial: built.groundMaterial,
      tileWidth: built.tileWidth,
      tileHeight: built.tileHeight,
      hasStorefront: built.hasStorefront,
    };
  });

  const storefrontConfigs = [
    {
      name: 'burgundy-tente',
      wallColor: '#ddd1be',
      awningColor: '#7c2832',
      signColor: '#4c1b22',
      striped: false,
      closedBay: -1,
    },
    {
      name: 'forest-green-tente',
      wallColor: '#d5cbb9',
      awningColor: '#24513a',
      signColor: '#1b3829',
      striped: false,
      closedBay: 1,
    },
    {
      name: 'navy-tente',
      wallColor: '#d8d4cc',
      awningColor: '#233857',
      signColor: '#18263b',
      striped: true,
      closedBay: -1,
    },
    {
      name: 'ochre-striped-tente',
      wallColor: '#e2d4be',
      awningColor: '#b8732a',
      signColor: '#5a3920',
      striped: true,
      closedBay: 0,
    },
  ];

  const storefrontStyles = storefrontConfigs.map((cfg) => {
    const built = buildStorefrontTextureSet(cfg, anisotropy);
    allTextures.push(...built.textures);
    allMaterials.push(...built.materials);
    return {
      name: built.name,
      awningColor: built.awningColor,
      material: built.material,
      tileWidth: built.tileWidth,
      tileHeight: built.tileHeight,
    };
  });

  const roofTile = trackPair(buildRoofTileTextures(anisotropy));
  const roofFlat = trackPair(buildRoofFlatTextures(anisotropy));
  const asphalt = trackPair(buildAsphaltTextures(anisotropy));
  const sidewalk = trackPair(buildSidewalkTextures(anisotropy));
  const grass = trackPair(buildGrassTextures(anisotropy));
  const plaza = trackPair(buildPlazaTextures(anisotropy));
  const parking = trackPair(buildParkingTextures(anisotropy));
  const mosqueStone = trackPair(buildMosqueStoneTextures(anisotropy));
  const mosqueLead = trackPair(buildMosqueLeadTextures(anisotropy));
  const mosqueWindow = trackPair(buildMosqueWindowTextures(anisotropy));
  const soil = trackPair(buildSoilTextures(anisotropy));
  const concreteWall = trackPair(buildConcreteWallTextures(anisotropy));
  const tunnelSoffit = trackPair(buildTunnelSoffitTextures(anisotropy));

  return {
    facadeStyles,
    storefrontStyles,
    roofTile,
    roofFlat,
    asphalt,
    sidewalk,
    grass,
    plaza,
    parking,
    mosqueStone,
    mosqueLead,
    mosqueWindow,
    soil,
    concreteWall,
    tunnelSoffit,
    dispose() {
      for (const tex of allTextures) tex.dispose();
      for (const mat of allMaterials) mat.dispose();
    },
  };
}
