/**
 * Mesin Halftone & Matriks Titik Siluet Patung Dada Franz Kafka
 *
 * Tujuan (R-31): Mengolah potret Franz Kafka tahun 1923 menjadi patung dada titik-titik
 * (halftone/ordered Bayer stipple) yang menyatu organik dengan latar merah oksida tanpa
 * menyisakan persegi abu-abu studio, persis mengikuti arahan visual gambar ke-5.
 */

export type HalftoneMatrixMode = "stipple-klasik" | "bayer-editorial" | "ukiran-silang";

export interface HalftoneRenderOptions {
  cellSize: number;
  contrastBoost: number;
  gamma: number;
  mode: HalftoneMatrixMode;
  lightDotHex: string;
  midDotHex: string;
  shadowDotHex: string;
  backgroundHex: string;
  loupeActive: boolean;
  loupeX: number;
  loupeY: number;
  loupeRadius: number;
}

export interface SegmentedPortraitBuffer {
  width: number;
  height: number;
  luminance: Float32Array;
  foregroundAlpha: Float32Array;
  edgeGradient: Float32Array;
}

const BAYER_8X8: readonly number[][] = [
  [0, 48, 12, 60, 3, 51, 15, 63],
  [32, 16, 44, 28, 35, 19, 47, 31],
  [8, 56, 4, 52, 11, 59, 7, 55],
  [40, 24, 36, 20, 43, 27, 39, 23],
  [2, 50, 14, 62, 1, 49, 13, 61],
  [34, 18, 46, 30, 33, 17, 45, 29],
  [10, 58, 6, 54, 9, 57, 5, 53],
  [42, 26, 38, 22, 41, 25, 37, 21],
];

export function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return [r, g, b];
}

export function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

/**
 * Segmentasi latar abu-abu studio dari potret Kafka 1923 menggunakan
 * flood-fill tepi bergradasi + kurva pelindung bahu dan kontur rambut.
 * Dengan metode ini, potret tidak tampil sebagai kotak foto yang ditempel,
 * melainkan patung dada titik-titik yang muncul dari bidang merah utama.
 */
export function buildSegmentedPortraitBuffer(
  imageData: ImageData
): SegmentedPortraitBuffer {
  const { width, height, data } = imageData;
  const totalPixels = width * height;
  const luminance = new Float32Array(totalPixels);
  const edgeGradient = new Float32Array(totalPixels);

  // Hitung luminansi perseptual sRGB
  for (let i = 0; i < totalPixels; i++) {
    const offset = i * 4;
    const r = data[offset] / 255;
    const g = data[offset + 1] / 255;
    const b = data[offset + 2] / 255;
    luminance[i] = 0.299 * r + 0.587 * g + 0.114 * b;
  }

  // Hitung gradien Sobel untuk menahan batas tajam telinga, pipi, kerah, dan jas
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      const tl = luminance[(y - 1) * width + (x - 1)];
      const tc = luminance[(y - 1) * width + x];
      const tr = luminance[(y - 1) * width + (x + 1)];
      const ml = luminance[y * width + (x - 1)];
      const mr = luminance[y * width + (x + 1)];
      const bl = luminance[(y + 1) * width + (x - 1)];
      const bc = luminance[(y + 1) * width + x];
      const br = luminance[(y + 1) * width + (x + 1)];

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      edgeGradient[idx] = Math.min(1, Math.hypot(gx, gy));
    }
  }

  // Estimasi luminansi latar studio dari sudut kiri atas dan kanan atas
  let cornerSum = 0;
  let cornerCount = 0;
  const sampleBox = Math.max(6, Math.floor(width * 0.06));
  for (let y = 0; y < sampleBox; y++) {
    for (let x = 0; x < sampleBox; x++) {
      cornerSum += luminance[y * width + x];
      cornerSum += luminance[y * width + (width - 1 - x)];
      cornerCount += 2;
    }
  }
  const studioBaseline = cornerCount > 0 ? cornerSum / cornerCount : 0.62;

  // Flood-fill BFS dari batas kiri, atas, dan kanan (bukan batas bawah tempat jas berada)
  const visitedBg = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let head = 0;
  let tail = 0;

  const enqueueIfBackgroundSeed = (x: number, y: number) => {
    const idx = y * width + x;
    if (visitedBg[idx]) return;
    const lum = luminance[idx];
    // Latar studio potret 1923 bernada abu-abu sedang hingga terang (0.36..0.92),
    // sedangkan jas bawah bernada sangat gelap (< 0.22).
    if (lum > 0.27 && Math.abs(lum - studioBaseline) < 0.36) {
      visitedBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    enqueueIfBackgroundSeed(x, 0);
  }
  for (let y = 0; y < Math.floor(height * 0.86); y++) {
    enqueueIfBackgroundSeed(0, y);
    enqueueIfBackgroundSeed(width - 1, y);
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % width;
    const cy = (curr - cx) / width;
    const currLum = luminance[curr];

    // Elips pelindung bagian dalam wajah agar sorot terang pipi/kerah tidak bocor
    const normX = (cx / width - 0.5) / 0.27;
    const normY = (cy / height - 0.44) / 0.33;
    const insideCoreFace = normX * normX + normY * normY < 0.82;
    if (insideCoreFace) continue;

    // Pelindung trapesium bahu dan kerah bagian bawah
    const insideTorsoCore =
      cy > height * 0.68 && cx > width * 0.17 && cx < width * 0.85;
    if (insideTorsoCore && currLum < 0.35) continue;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < width - 1 ? curr + 1 : -1,
      cy > 0 ? curr - width : -1,
      cy < height - 1 ? curr + width : -1,
    ];

    for (let n = 0; n < 4; n++) {
      const next = neighbors[n];
      if (next < 0 || visitedBg[next]) continue;

      const nextLum = luminance[next];
      const lumDiff = Math.abs(nextLum - currLum);
      const grad = edgeGradient[next];

      // Berhenti pada rambut hitam/jas gelap (< 0.25) atau tepi kontras tinggi
      if (nextLum > 0.255 && lumDiff < 0.055 && grad < 0.21) {
        visitedBg[next] = 1;
        queue[tail++] = next;
      }
    }
  }

  // Konversi mask biner menjadi foregroundAlpha lembut dengan penghalusan box-blur 2 lintasan
  const rawAlpha = new Float32Array(totalPixels);
  for (let y = 0; y < height; y++) {
    const vRatio = y / height;
    // Fade halus di tepi paling kiri/kanan bawah jas agar bahu menyatu alami ke poster
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (visitedBg[idx] === 1) {
        rawAlpha[idx] = 0;
        continue;
      }
      const edgeSideDist = Math.min(x / (width * 0.06), (width - 1 - x) / (width * 0.06));
      const sideFade = clamp01(edgeSideDist);
      const topDist = clamp01(y / (height * 0.04));
      const vignetteWeight = vRatio > 0.72 ? clamp01(sideFade * 1.15) : sideFade;
      rawAlpha[idx] = vignetteWeight * topDist;
    }
  }

  const smoothedAlpha = smoothScalarField(rawAlpha, width, height, 3);
  return {
    width,
    height,
    luminance,
    foregroundAlpha: smoothedAlpha,
    edgeGradient,
  };
}

export function smoothScalarField(
  input: Float32Array,
  width: number,
  height: number,
  radius: number
): Float32Array {
  const temp = new Float32Array(width * height);
  const output = new Float32Array(width * height);
  const kernelSize = radius * 2 + 1;

  // Horizontal pass
  for (let y = 0; y < height; y++) {
    const rowOffset = y * width;
    for (let x = 0; x < width; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const sx = Math.min(width - 1, Math.max(0, x + k));
        sum += input[rowOffset + sx];
      }
      temp[rowOffset + x] = sum / kernelSize;
    }
  }

  // Vertical pass
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const sy = Math.min(height - 1, Math.max(0, y + k));
        sum += temp[sy * width + x];
      }
      output[y * width + x] = sum / kernelSize;
    }
  }

  return output;
}

export function applyContrastAndGamma(
  rawLum: number,
  contrastBoost: number,
  gamma: number
): number {
  const gammaCorrected = Math.pow(clamp01(rawLum), gamma);
  const centered = (gammaCorrected - 0.5) * contrastBoost + 0.5;
  return clamp01(centered);
}

/**
 * Merender patung dada titik-titik ke kanvas 2D.
 * Meniru struktur matriks litografi titik & silang seperti patung filsuf pada referensi:
 * - Sorotan terang (dahi, tulang pipi, kerah kemeja): klaster titik gading padat dengan
 *   lubang titik negatif merah kecil di bagian paling terang.
 * - Nada tengah (pipi, leher, lipatan wajah): kisi titik terukur + silang mikro Bayer.
 * - Bayangan dalam (rambut ikal gelap, rongga mata, jas): dasar bayangan marun gelap dengan
 *   titik-titik gading halus untuk menjaga pahatan anatomi wajah tetap hidup dan tajam.
 */
export function renderHalftoneBustToCanvas(
  ctx: CanvasRenderingContext2D,
  buffer: SegmentedPortraitBuffer,
  canvasWidth: number,
  canvasHeight: number,
  options: HalftoneRenderOptions
): void {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  const baseStep = Math.max(3, Math.round(options.cellSize));
  const scaleX = buffer.width / canvasWidth;
  const scaleY = buffer.height / canvasHeight;

  for (let cy = Math.floor(baseStep * 0.5); cy < canvasHeight; cy += baseStep) {
    const sy = Math.min(buffer.height - 1, Math.floor(cy * scaleY));
    const gridRow = Math.floor(cy / baseStep);

    for (let cx = Math.floor(baseStep * 0.5); cx < canvasWidth; cx += baseStep) {
      const sx = Math.min(buffer.width - 1, Math.floor(cx * scaleX));
      const bufIdx = sy * buffer.width + sx;

      const alpha = buffer.foregroundAlpha[bufIdx];
      if (alpha < 0.14) continue;

      const rawLum = buffer.luminance[bufIdx];
      const grad = buffer.edgeGradient[bufIdx];
      const tone = applyContrastAndGamma(rawLum, options.contrastBoost, options.gamma);

      const gridCol = Math.floor(cx / baseStep);
      const bayerThreshold = (BAYER_8X8[gridRow & 7][gridCol & 7] + 0.5) / 64;

      // Hitung faktor pembesaran lokal apabila kaca pembesar arsip (loupe) aktif
      let localMagnification = 1;
      if (options.loupeActive) {
        const dist = Math.hypot(cx - options.loupeX, cy - options.loupeY);
        if (dist < options.loupeRadius) {
          const falloff = 1 - dist / options.loupeRadius;
          localMagnification = 1 + falloff * 0.42;
        }
      }

      if (options.mode === "stipple-klasik") {
        drawSculptedStippleCell(
          ctx,
          cx,
          cy,
          baseStep * localMagnification,
          tone,
          alpha,
          grad,
          bayerThreshold,
          gridRow,
          gridCol,
          options
        );
      } else if (options.mode === "bayer-editorial") {
        drawOrderedBayerCell(
          ctx,
          cx,
          cy,
          baseStep * localMagnification,
          tone,
          alpha,
          bayerThreshold,
          options
        );
      } else {
        drawCrossEngravingCell(
          ctx,
          cx,
          cy,
          baseStep * localMagnification,
          tone,
          alpha,
          grad,
          options
        );
      }
    }
  }

  if (options.loupeActive) {
    drawArchivalLoupeRing(ctx, options);
  }
}

function drawSculptedStippleCell(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  step: number,
  tone: number,
  alpha: number,
  grad: number,
  bayerThreshold: number,
  gridRow: number,
  gridCol: number,
  options: HalftoneRenderOptions
): void {
  const half = step * 0.5;

  // Lapisan dasar pahatan bayangan untuk rambut, mata, dan jas agar siluet utuh & tegas
  if (tone < 0.34) {
    const shadowSize = step * (0.48 + (0.34 - tone) * 0.95) * alpha;
    ctx.fillStyle = options.shadowDotHex;
    ctx.fillRect(cx - shadowSize * 0.5, cy - shadowSize * 0.5, shadowSize, shadowSize);

    // Titik gading mikro di area rambut/jas bertekstur mengikuti ambang Bayer
    if (tone + grad * 0.35 > bayerThreshold * 0.62) {
      const pinRadius = Math.max(0.75, step * (0.12 + tone * 0.52) * alpha);
      ctx.fillStyle = options.midDotHex;
      ctx.beginPath();
      ctx.arc(cx, cy, pinRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // Nada tengah (0.34 .. 0.72): kisi titik terukur seperti matriks litografi potret klasik
  if (tone < 0.72) {
    const normalizedMid = (tone - 0.34) / 0.38;
    const radius = Math.max(0.9, half * (0.32 + normalizedMid * 0.66) * alpha);

    // Selang-seling warna gading terang dan vellum hangat menurut matriks Bayer
    ctx.fillStyle = tone > bayerThreshold * 0.85 ? options.lightDotHex : options.midDotHex;

    if ((gridRow + gridCol) % 2 === 0 || normalizedMid > 0.55) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Silang tipografis halus pada nada peralihan tulang pipi & bayangan hidung
      const arm = radius * 1.12;
      const bar = Math.max(1, step * 0.22);
      ctx.fillRect(cx - arm, cy - bar * 0.5, arm * 2, bar);
      ctx.fillRect(cx - bar * 0.5, cy - arm, bar, arm * 2);
    }
    return;
  }

  // Sorotan terang (0.72 .. 1.0): bidang gading padat dengan titik negatif merah halus
  const fillSpan = step * 0.96 * alpha;
  ctx.fillStyle = options.lightDotHex;
  ctx.fillRect(cx - fillSpan * 0.5, cy - fillSpan * 0.5, fillSpan, fillSpan);

  if (tone < 0.94) {
    const inverseHole = Math.max(0.7, half * (1 - tone) * 1.95);
    ctx.fillStyle = options.backgroundHex;
    ctx.beginPath();
    ctx.arc(cx, cy, inverseHole, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOrderedBayerCell(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  step: number,
  tone: number,
  alpha: number,
  bayerThreshold: number,
  options: HalftoneRenderOptions
): void {
  const size = step * 0.88 * alpha;
  if (tone > bayerThreshold) {
    ctx.fillStyle = tone > 0.66 ? options.lightDotHex : options.midDotHex;
    ctx.fillRect(cx - size * 0.5, cy - size * 0.5, size, size);
  } else if (tone < 0.28) {
    const darkBlock = step * 0.72 * alpha;
    ctx.fillStyle = options.shadowDotHex;
    ctx.fillRect(cx - darkBlock * 0.5, cy - darkBlock * 0.5, darkBlock, darkBlock);
  }
}

function drawCrossEngravingCell(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  step: number,
  tone: number,
  alpha: number,
  grad: number,
  options: HalftoneRenderOptions
): void {
  const span = step * 0.52 * alpha;
  if (tone < 0.3) {
    ctx.fillStyle = options.shadowDotHex;
    ctx.fillRect(cx - span, cy - span, span * 2, span * 2);
    if (grad > 0.14) {
      ctx.strokeStyle = options.midDotHex;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(cx - span * 0.7, cy + span * 0.7);
      ctx.lineTo(cx + span * 0.7, cy - span * 0.7);
      ctx.stroke();
    }
    return;
  }

  ctx.strokeStyle = tone > 0.65 ? options.lightDotHex : options.midDotHex;
  ctx.lineWidth = Math.max(0.9, step * (0.14 + tone * 0.28) * alpha);
  ctx.beginPath();
  ctx.moveTo(cx - span, cy + span);
  ctx.lineTo(cx + span, cy - span);
  if (tone > 0.55) {
    ctx.moveTo(cx - span, cy - span);
    ctx.lineTo(cx + span, cy + span);
  }
  ctx.stroke();
}

function drawArchivalLoupeRing(
  ctx: CanvasRenderingContext2D,
  options: HalftoneRenderOptions
): void {
  ctx.save();
  ctx.strokeStyle = options.lightDotHex;
  ctx.lineWidth = 1.25;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(options.loupeX, options.loupeY, options.loupeRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
