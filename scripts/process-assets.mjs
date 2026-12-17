import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'processed');
const PUBLIC_DIR = path.join(ROOT, 'public');

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Edge-connected flood fill background removal + zone-aware anti-halo polish.
 * Strong bright-fringe decontamination around hair/head; strict crisp edge on white jersey shoulders.
 */
async function removeSolidBackground(inputPath, outputPath, options) {
  const {
    mode,
    threshold,
    maxChroma = 16,
    trimPad = 0,
    bottomAnchor = true,
    hairZoneRatio = 0.4,
    protectBottomBgLimit = 1.0,
  } = options;

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const n = w * h;
  const mask = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  const isBgPixel = (idx, y) => {
    if (y > h * protectBottomBgLimit) return false;
    const i = idx * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const mx = Math.max(r, g, b);
    const mn = Math.min(r, g, b);
    if (mode === 'white') {
      return mn >= threshold && mx - mn <= maxChroma;
    }
    return mx <= threshold && mx - mn <= maxChroma;
  };

  const tryPush = (x, y) => {
    const idx = y * w + x;
    if (!mask[idx] && isBgPixel(idx, y)) {
      mask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) tryPush(x, 0);
  for (let y = 0; y < h; y++) {
    tryPush(0, y);
    tryPush(w - 1, y);
  }
  const bottomMargin = Math.floor(w * 0.15);
  for (let x = 0; x < bottomMargin; x++) tryPush(x, h - 1);
  for (let x = w - bottomMargin; x < w; x++) tryPush(x, h - 1);

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx / w) | 0;
    if (x > 0) tryPush(x - 1, y);
    if (x + 1 < w) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y + 1 < h) tryPush(x, y + 1);
  }

  // Optional internal pocket seed points (e.g. gap between bent arm & torso)
  if (Array.isArray(options.extraSeedBoxes)) {
    for (const box of options.extraSeedBoxes) {
      const x0 = Math.floor(box.x0 * w);
      const x1 = Math.floor(box.x1 * w);
      const y0 = Math.floor(box.y0 * h);
      const y1 = Math.floor(box.y1 * h);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const idx = y * w + x;
          if (!mask[idx] && isBgPixel(idx, y)) {
            mask[idx] = 1;
            queue[tail++] = idx;
          }
        }
      }
    }
    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx / w) | 0;
      if (x > 0) tryPush(x - 1, y);
      if (x + 1 < w) tryPush(x + 1, y);
      if (y > 0) tryPush(x, y - 1);
      if (y + 1 < h) tryPush(x, y + 1);
    }
  }

  // Distance-1 and Distance-2 foreground edge map
  const dist = new Uint8Array(n);
  dist.fill(255);
  for (let i = 0; i < n; i++) {
    if (mask[i]) dist[i] = 0;
  }

  for (let pass = 1; pass <= 2; pass++) {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        if (dist[idx] !== 255) continue;
        const n1 = x > 0 && dist[idx - 1] === pass - 1;
        const n2 = x + 1 < w && dist[idx + 1] === pass - 1;
        const n3 = y > 0 && dist[idx - w] === pass - 1;
        const n4 = y + 1 < h && dist[idx + w] === pass - 1;
        if (n1 || n2 || n3 || n4) dist[idx] = pass;
      }
    }
  }

  for (let idx = 0; idx < n; idx++) {
    const i = idx * 4;
    if (dist[idx] === 0) {
      data[i + 3] = 0;
      continue;
    }

    const y = (idx / w) | 0;
    const inHairZone = y < h * hairZoneRatio;

    if (dist[idx] === 1 || (inHairZone && dist[idx] === 2)) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      if (mode === 'white') {
        if (mx - mn <= 30 && lum > (inHairZone ? 145 : 210)) {
          const factor = dist[idx] === 1 ? 1.0 : 0.5;
          const rawAlpha = clamp((255 - lum) / (inHairZone ? 110 : 50), 0.05, 1);
          const alpha = 1 - (1 - rawAlpha) * factor;
          data[i] = clamp(Math.round((r - (1 - alpha) * 255) / Math.max(alpha, 0.14)), 0, 255);
          data[i + 1] = clamp(Math.round((g - (1 - alpha) * 255) / Math.max(alpha, 0.14)), 0, 255);
          data[i + 2] = clamp(Math.round((b - (1 - alpha) * 255) / Math.max(alpha, 0.14)), 0, 255);
          data[i + 3] = Math.round(alpha * 255);
        } else if (dist[idx] === 1) {
          data[i + 3] = 230;
        }
      } else {
        if (lum < 38 && mx - mn <= 18) {
          const factor = dist[idx] === 1 ? 1.0 : 0.5;
          const rawAlpha = clamp(lum / 38, 0.05, 1);
          const alpha = 1 - (1 - rawAlpha) * factor;
          data[i] = clamp(Math.round(r / Math.max(alpha, 0.22)), 0, 255);
          data[i + 1] = clamp(Math.round(g / Math.max(alpha, 0.22)), 0, 255);
          data[i + 2] = clamp(Math.round(b / Math.max(alpha, 0.22)), 0, 255);
          data[i + 3] = Math.round(alpha * 255);
        } else if (dist[idx] === 1) {
          data[i + 3] = 230;
        }
      }
    }
  }

  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const left = Math.max(0, minX - trimPad);
  const top = Math.max(0, minY - trimPad);
  const right = Math.min(w - 1, maxX + trimPad);
  const bottom = bottomAnchor ? Math.min(h - 1, maxY) : Math.min(h - 1, maxY + trimPad);

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({
      left,
      top,
      width: right - left + 1,
      height: bottom - top + 1,
    })
    .webp({ quality: 92, alphaQuality: 96, effort: 5 })
    .toFile(outputPath);

  return {
    file: path.basename(outputPath),
    srcSize: `${w}x${h}`,
    outSize: `${right - left + 1}x${bottom - top + 1}`,
  };
}

async function processTransparentPng(inputPath, outputPath, { trimPad = 16, bottomAnchor = false } = {}) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const left = Math.max(0, minX - trimPad);
  const top = Math.max(0, minY - trimPad);
  const right = Math.min(w - 1, maxX + trimPad);
  const bottom = bottomAnchor ? Math.min(h - 1, maxY) : Math.min(h - 1, maxY + trimPad);

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({
      left,
      top,
      width: right - left + 1,
      height: bottom - top + 1,
    })
    .webp({ quality: 94, alphaQuality: 98, effort: 5 })
    .toFile(outputPath);

  return {
    file: path.basename(outputPath),
    srcSize: `${w}x${h}`,
    outSize: `${right - left + 1}x${bottom - top + 1}`,
  };
}

async function processJerseyMockup(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const n = w * h;
  const mask = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  const isBg = (x, y) => {
    const i = (y * w + x) * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const mx = Math.max(r, g, b);
    const mn = Math.min(r, g, b);
    const outerSide = (x < w * 0.26 || x > w * 0.74) && y > h * 0.35;
    const thresh = outerSide ? 18 : 13;
    return mx <= thresh && mx - mn <= 12;
  };

  const tryPush = (x, y) => {
    const idx = y * w + x;
    if (!mask[idx] && isBg(x, y)) {
      mask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    tryPush(x, 0);
    tryPush(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    tryPush(0, y);
    tryPush(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx / w) | 0;
    if (x > 0) tryPush(x - 1, y);
    if (x + 1 < w) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y + 1 < h) tryPush(x, y + 1);
  }

  // Strip tiny isolated studio-glow fragments outside torso
  const compVisited = new Uint8Array(n);
  for (let idx = 0; idx < n; idx++) {
    if (mask[idx] || compVisited[idx]) continue;
    const comp = [];
    const cq = [idx];
    compVisited[idx] = 1;
    let ch = 0;
    while (ch < cq.length) {
      const c = cq[ch++];
      comp.push(c);
      const x = c % w;
      const y = (c / w) | 0;
      const nbrs = [];
      if (x > 0) nbrs.push(c - 1);
      if (x + 1 < w) nbrs.push(c + 1);
      if (y > 0) nbrs.push(c - w);
      if (y + 1 < h) nbrs.push(c + w);
      for (const nb of nbrs) {
        if (!mask[nb] && !compVisited[nb]) {
          compVisited[nb] = 1;
          cq.push(nb);
        }
      }
    }
    if (comp.length < 1500) {
      for (const c of comp) mask[c] = 1;
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (mask[idx]) {
        data[idx * 4 + 3] = 0;
        continue;
      }
      const touchesBg =
        (x > 0 && mask[idx - 1]) ||
        (x + 1 < w && mask[idx + 1]) ||
        (y > 0 && mask[idx - w]) ||
        (y + 1 < h && mask[idx + w]);
      if (touchesBg) {
        const lum = (data[idx * 4] + data[idx * 4 + 1] + data[idx * 4 + 2]) / 3;
        data[idx * 4 + 3] = lum < 32 ? Math.max(40, Math.round((lum / 32) * 230)) : 230;
      }
    }
  }

  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const pad = 20;
  const L = Math.max(0, minX - pad);
  const T = Math.max(0, minY - pad);
  const R = Math.min(w - 1, maxX + pad);
  const B = Math.min(h - 1, maxY + pad);

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: L, top: T, width: R - L + 1, height: B - T + 1 })
    .webp({ quality: 93, alphaQuality: 96, effort: 5 })
    .toFile(outputPath);

  return {
    file: path.basename(outputPath),
    srcSize: `${w}x${h}`,
    outSize: `${R - L + 1}x${B - T + 1}`,
  };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  const results = [];

  results.push(
    await removeSolidBackground(
      path.join(ROOT, 'RPX FARHAN primery rusher .png'),
      path.join(OUT_DIR, 'player-farhan.webp'),
      {
        mode: 'white',
        threshold: 252,
        maxChroma: 8,
        trimPad: 16,
        bottomAnchor: true,
        hairZoneRatio: 0.38,
        // Clear enclosed pure-white pocket between Farhan's bent left elbow and black waist
        extraSeedBoxes: [{ x0: 0.65, x1: 0.77, y0: 0.57, y1: 0.69 }],
      }
    )
  );

  results.push(
    await processTransparentPng(
      path.join(ROOT, 'RPX RAFIN manngment CEO AND FOUNDER  .png'),
      path.join(OUT_DIR, 'player-rafin.webp'),
      { trimPad: 16, bottomAnchor: true }
    )
  );

  results.push(
    await removeSolidBackground(
      path.join(ROOT, 'RPX RIVEN IGL + BOMBER .png'),
      path.join(OUT_DIR, 'player-riven.webp'),
      { mode: 'black', threshold: 10, maxChroma: 12, trimPad: 16, bottomAnchor: true, hairZoneRatio: 0.36 }
    )
  );

  results.push(
    await removeSolidBackground(
      path.join(ROOT, 'RPX SAFuxo secoundry RUSHER .png'),
      path.join(OUT_DIR, 'player-safuxo.webp'),
      { mode: 'white', threshold: 248, maxChroma: 12, trimPad: 16, bottomAnchor: true, hairZoneRatio: 0.38 }
    )
  );

  results.push(
    await removeSolidBackground(
      path.join(ROOT, 'RPX SPEEDY CO FOUNDER AND manngment.png'),
      path.join(OUT_DIR, 'player-speedy.webp'),
      { mode: 'white', threshold: 254, maxChroma: 5, trimPad: 12, bottomAnchor: true, hairZoneRatio: 0.42 }
    )
  );

  results.push(
    await processJerseyMockup(
      path.join(ROOT, 'Red Paradox Esports Jersey Mockup.png'),
      path.join(OUT_DIR, 'jersey-mockup.webp')
    )
  );

  results.push(
    await processTransparentPng(
      path.join(ROOT, 'Untitled Design (7).png'),
      path.join(OUT_DIR, 'logo-official.webp'),
      { trimPad: 18, bottomAnchor: false }
    )
  );

  await sharp(path.join(ROOT, 'Untitled Design.jpg'))
    .webp({ quality: 92, effort: 5 })
    .toFile(path.join(OUT_DIR, 'brand-key-art.webp'));
  await fs.copyFile(path.join(ROOT, 'Untitled Design.jpg'), path.join(PUBLIC_DIR, 'og-banner.jpg'));

  await sharp(path.join(OUT_DIR, 'logo-official.webp'))
    .resize(220, 220, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 18,
      bottom: 18,
      left: 18,
      right: 18,
      background: { r: 8, g: 8, b: 8, alpha: 1 },
    })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'favicon.png'));

  console.table(results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
