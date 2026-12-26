import { PORTFOLIO_STROKES } from './data';

export const SVG_NS = 'http://www.w3.org/2000/svg';

export const INK_COLORS = ['#1b2560', '#2343c4', '#ff5a36', '#1f6f54'] as const;
export const INK_NAMES = ['blue-black', 'cobalt', 'tomato', 'emerald'] as const;
export const INK_STORAGE_KEY = 'ink-portfolio-colour';

export type Pt = { x: number; y: number };

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const inkTextColor = (ink: string) => (ink === '#ff5a36' ? '#16161a' : '#f6f2e9');

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

export function parsePoints(str: string): Pt[] {
  const nums = str.trim().split(/[\s,]+/).map(Number);
  const pts: Pt[] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ x: nums[i], y: nums[i + 1] });
  return pts;
}

export function catmullRomPath(pts: Pt[], closed = false): string {
  if (pts.length < 2) return '';
  const out: string[] = [`M${fmt(pts[0].x)} ${fmt(pts[0].y)}`];
  const count = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < count; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i % pts.length];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    out.push(`C${fmt(cp1x)} ${fmt(cp1y)} ${fmt(cp2x)} ${fmt(cp2y)} ${fmt(p2.x)} ${fmt(p2.y)}`);
  }
  if (closed) out.push('Z');
  return out.join(' ');
}

export function linePath(a: Pt, b: Pt): string {
  return `M${fmt(a.x)} ${fmt(a.y)} L${fmt(b.x)} ${fmt(b.y)}`;
}

/** Dense Catmull-Rom resample for the calligraphic hero canvas. */
export function catmullRomSamples(pts: Pt[], spacing: number): Pt[] {
  const samples: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? pts[i + 1];
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const steps = Math.max(2, Math.ceil(dist / spacing));
    for (let s = i === 0 ? 0 : 1; s <= steps; s++) {
      const t = s / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      samples.push({ x, y });
    }
  }
  return samples;
}

export interface StrokeData {
  id: string;
  samples: Pt[];
  times: number[];
  nib: number;
  blobStart: boolean;
  blobEnd: boolean;
}

let cachedStrokes: StrokeData[] | null = null;

export function getPortfolioStrokes(): StrokeData[] {
  if (cachedStrokes) return cachedStrokes;
  const entries = [
    ['main', PORTFOLIO_STROKES.main],
    ['cross', PORTFOLIO_STROKES.cross],
    ['dot', PORTFOLIO_STROKES.dot],
    ['swoosh', PORTFOLIO_STROKES.swoosh],
  ] as const;

  cachedStrokes = entries.map(([id, def]) => {
    const samples = catmullRomSamples(parsePoints(def.points), 1);
    const costs: number[] = [0];
    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1];
      const b = samples[i];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      let sharpness = 0;
      if (i > 1) {
        const prev = samples[i - 2];
        const pdx = a.x - prev.x;
        const pdy = a.y - prev.y;
        const cdx = b.x - a.x;
        const cdy = b.y - a.y;
        const plen = Math.hypot(pdx, pdy) || 1;
        const clen = Math.hypot(cdx, cdy) || 1;
        const dot = clamp((pdx * cdx + pdy * cdy) / (plen * clen), -1, 1);
        sharpness = Math.acos(dot) / Math.PI;
      }
      costs.push(costs[i - 1] + len * (1 + sharpness * 9));
    }
    const total = costs[costs.length - 1] || 1;
    return {
      id,
      samples,
      times: costs.map((c) => c / total),
      nib: def.nib,
      blobStart: def.blobStart,
      blobEnd: def.blobEnd,
    };
  });
  return cachedStrokes;
}

export function indexForProgress(stroke: StrokeData, progress: number): number {
  const last = stroke.samples.length - 1;
  if (progress <= 0) return 0;
  if (progress >= 1) return last;
  let lo = 0;
  let hi = last;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (stroke.times[mid] < progress) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(1, lo);
}

/** Loose hand-drawn thread linking two sections, with a small loop on long drops. */
export function makeThreadPath(from: Pt, to: Pt, sign: number, minX: number, maxX: number): string {
  const dy = to.y - from.y;
  const amp = Math.min(70, 26 + Math.abs(dy) * 0.055);
  const steps = Math.max(6, Math.round(Math.abs(dy) / 24));
  const sag = Math.min(34, Math.abs(dy) * 0.045);
  const base = (t: number): Pt => {
    const s = smoothstep(t);
    const env = Math.sin(Math.PI * clamp(t, 0, 1));
    const sway = sign * amp * env * Math.sin(t * Math.PI * 2.15 + 0.55);
    const x = from.x + (to.x - from.x) * s + sway + sign * sag * env * 0.35;
    return { x: clamp(x, minX, maxX), y: from.y + dy * t };
  };

  const loop = Math.abs(dy) > 320;
  const loopT = 0.5;
  const pts: Pt[] = [];
  const firstEnd = loop ? loopT - 0.045 : 1;
  for (let i = 0; i <= steps; i++) pts.push(base((i / steps) * firstEnd));

  if (loop) {
    const c = base(loopT);
    const r = 22;
    const loopPts = 16;
    for (let i = 1; i <= loopPts; i++) {
      const a = -Math.PI / 2 + (i / loopPts) * Math.PI * 2;
      pts.push({ x: clamp(c.x + Math.cos(a) * r, minX, maxX), y: c.y + Math.sin(a) * r * 0.92 });
    }
    for (let i = 1; i <= steps; i++) pts.push(base(loopT + 0.045 + (i / steps) * (1 - loopT - 0.045)));
  }
  return catmullRomPath(pts);
}

export function organicLoopPoints(cx: number, cy: number, rx: number, ry: number, turns: number, wobble: number, seed: number): Pt[] {
  const total = Math.PI * 2 * turns;
  const n = Math.max(36, Math.round(total * Math.max(rx, ry) / 7));
  const start = -0.65 * Math.PI;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = start + u * total;
    const rad = 1 + wobble * Math.sin(a * 2.1 + seed) + wobble * 0.6 * Math.sin(a * 3.7 + seed * 2);
    pts.push({ x: cx + Math.cos(a) * rx * rad, y: cy + Math.sin(a) * ry * rad + (u - 0.5) * ry * 0.06 });
  }
  return pts;
}

export function heartPoints(cx: number, cy: number, s = 1.15): Pt[] {
  const pts: Pt[] = [];
  const n = 44;
  const rot = -0.1;
  const overlap = 0.12;
  for (let i = 0; i <= n; i++) {
    const t = -overlap + (i / n) * (Math.PI * 2 + overlap * 2);
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const rx = x * Math.cos(rot) - y * Math.sin(rot);
    const ry = x * Math.sin(rot) + y * Math.cos(rot);
    pts.push({ x: cx + rx * s, y: cy + (ry - 1.5) * s });
  }
  return pts;
}

/** Uneven pressed wax seal silhouette, computed deterministically. */
export function sealBlobPath(cx = 60, cy = 60, base = 50): string {
  const bumps = [0, 1.6, -1.2, 2.1, -0.8, 1.1, -1.9, 0.7, 1.8, -1.4, 0.9, -2, 1.3, -0.5, 1.7, -1.1, 0.6, -1.6, 1.2, -0.9];
  const pts: Pt[] = bumps.map((b, i) => {
    const a = (i / bumps.length) * Math.PI * 2 - Math.PI / 2;
    const r = base + b;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.97 };
  });
  return catmullRomPath(pts, true);
}

export const NIB_HALF_DIR = { x: Math.SQRT1_2, y: -Math.SQRT1_2 };
