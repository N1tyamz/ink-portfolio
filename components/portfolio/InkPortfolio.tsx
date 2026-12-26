'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  INK_COLORS,
  INK_NAMES,
  INK_STORAGE_KEY,
  NIB_HALF_DIR,
  clamp,
  easeInOutCubic,
  easeOutCubic,
  getPortfolioStrokes,
  indexForProgress,
  inkTextColor,
  lerp,
  type Pt,
} from '@/lib/writing';
import { Hero } from './Hero';
import { FountainPen } from './Props';
import {
  AboutSection,
  ContactSection,
  CredentialsSection,
  ProcessSection,
  SiteFooter,
  WorkSection,
} from './Sections';
import { SiteNav } from './SiteNav';
import {
  buildSequence,
  pieceEndPoint,
  writePenAt,
  writeRevealCount,
  type BuildResult,
  type Piece,
  type WritePiece,
} from './sequence';

interface DoodleStroke {
  color: string;
  pts: { x: number; y: number }[];
}

interface PenTarget {
  x: number;
  y: number;
  lift: number;
}

const INTRO = {
  glide: 700,
  greet: 1100,
  lift: 450,
  main: 3300,
  cross: 350,
  dot: 120,
  swoosh: 1000,
  revealGap: 140,
};
const T_GREET = INTRO.glide;
const T_LIFT = T_GREET + INTRO.greet;
const T_MAIN = T_LIFT + INTRO.lift;
const T_CROSS = T_MAIN + INTRO.main;
const T_DOT = T_CROSS + INTRO.cross;
const T_SWOOSH = T_DOT + INTRO.dot;
const T_REVEAL = T_SWOOSH + INTRO.swoosh;

export default function InkPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const overlaySvgRef = useRef<SVGSVGElement>(null);
  const overlayGroupRef = useRef<SVGGElement>(null);
  const penRef = useRef<HTMLDivElement>(null);

  const doodlesRef = useRef<DoodleStroke[]>([]);
  const inkIndexRef = useRef(0);

  const [inkIndex, setInkIndex] = useState(0);
  const [hasDoodle, setHasDoodle] = useState(false);
  const [announce, setAnnounce] = useState('');

  const ink = INK_COLORS[inkIndex];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(INK_STORAGE_KEY);
      const idx = INK_COLORS.findIndex((c) => c === saved);
      if (idx > 0) {
        inkIndexRef.current = idx;
        setInkIndex(idx);
      }
    } catch {
      /* storage unavailable — default ink is fine */
    }
  }, []);

  const clearDoodles = useCallback(() => {
    doodlesRef.current.length = 0;
    const c = rootRef.current?.querySelector<HTMLCanvasElement>('[data-doodle-canvas]');
    const ctx = c?.getContext('2d');
    if (c && ctx) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.restore();
    }
    setHasDoodle(false);
  }, []);

  /* ------------------------------------------------------------------ */
  /*  The ink engine                                                     */
  /* ------------------------------------------------------------------ */

  useEffect(() => {
    const root = rootRef.current;
    const overlayGroup = overlayGroupRef.current;
    const pen = penRef.current;
    if (!root || !overlayGroup || !pen) return;

    let disposed = false;
    let rafId = 0;
    let resizeTimer = 0;
    const cleanups: (() => void)[] = [];

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = reducedQuery.matches;

    const els = {
      greeting: root.querySelector<HTMLElement>('[data-greeting]'),
      greetChars: Array.from(root.querySelectorAll<HTMLElement>('[data-greet-char]')),
      portfolioCanvas: root.querySelector<HTMLCanvasElement>('[data-portfolio-canvas]'),
      doodleCanvas: root.querySelector<HTMLCanvasElement>('[data-doodle-canvas]'),
      bottle: root.querySelector<HTMLButtonElement>('[data-ink-bottle]'),
      bottleSvg: root.querySelector<SVGSVGElement>('[data-bottle-svg]'),
      seal: root.querySelector<HTMLElement>('[data-seal]'),
      stagger: Array.from(root.querySelectorAll<HTMLElement>('[data-stagger]')).sort(
        (a, b) => Number(a.dataset.stagger) - Number(b.dataset.stagger),
      ),
    };

    const activeInk = () => INK_COLORS[inkIndexRef.current];

    const cycleInk = () => {
      const next = (inkIndexRef.current + 1) % INK_COLORS.length;
      inkIndexRef.current = next;
      setInkIndex(next);
      try {
        window.localStorage.setItem(INK_STORAGE_KEY, INK_COLORS[next]);
      } catch {
        /* ignore */
      }
      setAnnounce(`Ink colour: ${INK_NAMES[next]}`);
    };

    /* --------------------------- portfolio canvas ------------------ */
    const strokes = getPortfolioStrokes();
    const CANVAS_DPR = 2;
    let pCtx: CanvasRenderingContext2D | null = null;
    let pProgress = strokes.map(() => 0);
    let pDrawn = strokes.map(() => 0);
    let portfolioColor = '';

    const fitPortfolio = () => {
      const c = els.portfolioCanvas;
      if (!c) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (w <= 0 || h <= 0) return;
      c.width = Math.max(1, Math.round(w * CANVAS_DPR));
      c.height = Math.max(1, Math.round(h * CANVAS_DPR));
      pCtx = c.getContext('2d');
    };

    const drawPortfolioSegments = (idx: number, fromIdx: number, toIdx: number, color: string) => {
      const c = els.portfolioCanvas;
      if (!c || !pCtx) return;
      const st = strokes[idx];
      const ctx = pCtx;
      ctx.setTransform(c.width / 760, 0, 0, c.height / 300, 0, 0);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const s = st.samples;
      const last = s.length - 1;
      const half = st.nib / 2;
      const nx = NIB_HALF_DIR.x * half;
      const ny = NIB_HALF_DIR.y * half;
      const start = Math.max(1, fromIdx);
      const end = Math.min(toIdx, last);

      for (let i = start; i <= end; i++) {
        const a = s[i - 1];
        const b = s[i];
        ctx.beginPath();
        ctx.moveTo(a.x + nx, a.y + ny);
        ctx.lineTo(b.x + nx, b.y + ny);
        ctx.lineTo(b.x - nx, b.y - ny);
        ctx.lineTo(a.x - nx, a.y - ny);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const pool = (pt: Pt, r: number) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      if (fromIdx <= 0 && end >= 1 && st.blobStart) pool(s[0], 0.32 * st.nib);
      if (fromIdx < last && end >= last && st.blobEnd) pool(s[last], 0.18 * st.nib);
    };

    const advancePortfolio = (idx: number, progress: number) => {
      if (progress <= pProgress[idx]) return;
      pProgress[idx] = progress;
      const target = indexForProgress(strokes[idx], progress);
      if (target > pDrawn[idx]) {
        drawPortfolioSegments(idx, pDrawn[idx], target, portfolioColor || activeInk());
        pDrawn[idx] = target;
      }
    };

    const redrawPortfolio = () => {
      fitPortfolio();
      pDrawn = strokes.map(() => 0);
      if (!pCtx) return;
      if (!portfolioColor) portfolioColor = activeInk();
      strokes.forEach((st, i) => {
        const target = indexForProgress(st, pProgress[i]);
        if (target > 0) {
          drawPortfolioSegments(i, 0, target, portfolioColor);
          pDrawn[i] = target;
        }
      });
    };

    /* ----------------------------- doodle canvas ------------------- */
    let dCtx: CanvasRenderingContext2D | null = null;
    let dW = 0;
    let dH = 0;
    let dDpr = 1;

    const fitDoodle = () => {
      const c = els.doodleCanvas;
      if (!c) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (w <= 0 || h <= 0) return;
      dW = w;
      dH = h;
      dDpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      c.width = Math.round(w * dDpr);
      c.height = Math.round(h * dDpr);
      dCtx = c.getContext('2d');
      if (dCtx) dCtx.setTransform(dDpr, 0, 0, dDpr, 0, 0);
    };

    const drawDoodleSegment = (ctx: CanvasRenderingContext2D, a: Pt, b: Pt, color: string) => {
      const half = 4;
      const nx = NIB_HALF_DIR.x * half;
      const ny = NIB_HALF_DIR.y * half;
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(a.x + nx, a.y + ny);
      ctx.lineTo(b.x + nx, b.y + ny);
      ctx.lineTo(b.x - nx, b.y - ny);
      ctx.lineTo(a.x - nx, a.y - ny);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const drawDoodlePool = (ctx: CanvasRenderingContext2D, p: Pt, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.32 * 8, 0, Math.PI * 2);
      ctx.fill();
    };

    const redrawDoodles = () => {
      const c = els.doodleCanvas;
      if (!c || !dCtx) return;
      const ctx = dCtx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.setTransform(dDpr, 0, 0, dDpr, 0, 0);
      for (const stroke of doodlesRef.current) {
        if (!stroke.pts.length) continue;
        drawDoodlePool(ctx, { x: stroke.pts[0].x * dW, y: stroke.pts[0].y * dH }, stroke.color);
        for (let i = 1; i < stroke.pts.length; i++) {
          drawDoodleSegment(
            ctx,
            { x: stroke.pts[i - 1].x * dW, y: stroke.pts[i - 1].y * dH },
            { x: stroke.pts[i].x * dW, y: stroke.pts[i].y * dH },
            stroke.color,
          );
        }
      }
    };

    /* ----------------------------- runtime state ------------------- */
    let seq: BuildResult | null = null;
    let cur = 0;

    const run = {
      active: false,
      phase: 'idle' as 'idle' | 'run' | 'done',
      start: 0,
      greetRevealed: 0,
    };

    const penDim = { w: 45, h: 240 };
    let penX = 0;
    let penY = 0;
    let penTilt = 0;
    let penLift = 1;
    let penStarted = false;

    const hover = { inside: false, x: 0, y: 0 };
    let drag: { pointerId: number; stroke: DoodleStroke } | null = null;
    let dip: { t0: number; mouth: Pt; from: Pt; rippled: boolean; cycled: boolean; dropped: boolean } | null = null;

    const fadeCache = new Map<string, HTMLElement[]>();

    const measurePen = () => {
      penDim.w = pen.offsetWidth || 45;
      penDim.h = pen.offsetHeight || 240;
    };

    const boardPoint = (pt: Pt): Pt => {
      const b = seq!.board;
      return { x: b.left + (pt.x / 760) * b.width, y: b.top + (pt.y / 300) * b.height };
    };

    const swooshTip = (): Pt => {
      const b = seq!.board;
      return { x: b.left + (70 / 760) * b.width, y: b.top + (244 / 300) * b.height };
    };

    const greetPenAt = (p: number): Pt => {
      const g = seq?.greeting;
      if (!g) return { x: 0, y: 0 };
      const d = clamp(p, 0, 1) * g.total;
      const theta = d / (1.15 * g.r);
      const along = d - 0.45 * g.r * Math.sin(theta);
      const across = g.r * Math.cos(theta) - 0.3 * g.r;
      return {
        x: g.start.x + g.dir.x * along + g.normal.x * across,
        y: g.start.y + g.dir.y * along + g.normal.y * across,
      };
    };

    const setGreetReveal = (count: number) => {
      const g = seq?.greeting;
      if (!g) return;
      const n = clamp(count, 0, g.chars.length);
      if (n === run.greetRevealed) return;
      for (let i = 0; i < g.chars.length; i++) g.chars[i].el.classList.toggle('on', i < n);
      run.greetRevealed = n;
    };

    /* ----------------------------- fade groups --------------------- */
    const fadeEls = (key: string): HTMLElement[] => {
      let arr = fadeCache.get(key);
      if (!arr) {
        arr = Array.from(root.querySelectorAll<HTMLElement>(`[data-fade="${key}"]`));
        fadeCache.set(key, arr);
      }
      return arr;
    };

    const setFade = (key: string, on: boolean) => {
      for (const el of fadeEls(key)) el.classList.toggle('is-in', on);
    };

    const updateWriteChars = (piece: WritePiece, count: number) => {
      if (count === piece.reveal) return;
      const from = Math.min(count, piece.reveal);
      const to = Math.max(count, piece.reveal);
      const on = count > piece.reveal;
      for (let i = from; i < to; i++) piece.chars[i].el.classList.toggle('on', on);
      piece.reveal = count;
    };

    const renderPieces = (s: BuildResult, position: number) => {
      for (const piece of s.pieces) {
        const span = piece.end - piece.start;
        const p = span <= 0 ? (position >= piece.end ? 1 : 0) : clamp((position - piece.start) / span, 0, 1);
        if (p === piece.p) continue;
        piece.p = p;

        if (piece.type === 'move') continue;

        if (piece.type === 'ink' || piece.type === 'thread') {
          if (p <= 0) {
            piece.color = null;
            piece.el.setAttribute('stroke', 'transparent');
            piece.el.style.strokeDashoffset = String(piece.len);
            if (piece.cardEl) piece.cardEl.classList.remove('risen');
          } else {
            if (piece.color === null) piece.color = activeInk();
            piece.el.setAttribute('stroke', piece.color);
            piece.el.style.strokeDashoffset = String(p >= 1 ? 0 : piece.len * (1 - p));
            if (piece.cardEl) piece.cardEl.classList.add('risen');
          }
          continue;
        }

        if (piece.type === 'write') {
          if (p <= 0) {
            piece.color = null;
            piece.el.style.removeProperty('--piece-color');
            updateWriteChars(piece, 0);
            for (const f of piece.fades) setFade(f.key, false);
          } else {
            if (piece.color === null) {
              piece.color = activeInk();
              piece.el.style.setProperty('--piece-color', piece.color);
            }
            updateWriteChars(piece, writeRevealCount(piece, p));
            for (const f of piece.fades) setFade(f.key, p >= f.at);
          }
          continue;
        }

        if (piece.type === 'stamp') {
          piece.el.classList.toggle('stamped', p > 0);
        }
      }
    };

    /* ----------------------------- pen targeting ------------------- */
    const penForPiece = (piece: Piece, p: number): PenTarget => {
      if (piece.type === 'move') {
        const t = easeInOutCubic(p);
        return {
          x: lerp(piece.from.x, piece.to.x, t),
          y: lerp(piece.from.y, piece.to.y, t) - Math.sin(Math.PI * t) * 6,
          lift: 1,
        };
      }
      if (piece.type === 'write') return writePenAt(piece, p);
      if (piece.type === 'stamp') return { x: piece.pt.x, y: piece.pt.y, lift: 1 };
      const pt = piece.toDoc(p * piece.len);
      return { x: pt.x, y: pt.y, lift: 0 };
    };

    const pieceAt = (s: BuildResult, position: number): { piece: Piece; p: number } | null => {
      for (const piece of s.pieces) {
        if (position >= piece.start && position < piece.end) {
          return { piece, p: (position - piece.start) / (piece.end - piece.start) };
        }
      }
      return null;
    };

    const restForPosition = (s: BuildResult, position: number): PenTarget => {
      if (position <= 0) {
        const first = s.pieces[0];
        if (first && (first.type === 'ink' || first.type === 'thread')) {
          return { x: first.startPt.x, y: first.startPt.y, lift: 1 };
        }
        return { ...swooshTip(), lift: 1 };
      }
      let last: Piece | null = null;
      for (const piece of s.pieces) {
        if (piece.start <= position) last = piece;
        else break;
      }
      if (!last) return { ...swooshTip(), lift: 1 };
      const pt = pieceEndPoint(last);
      return { x: pt.x, y: pt.y, lift: 1 };
    };

    /* ----------------------------- intro --------------------------- */
    const renderIntro = (t: number): PenTarget => {
      const s = seq!;
      const board = s.board;
      const greetStart = greetPenAt(0);

      if (t < T_GREET) {
        const p = easeInOutCubic(clamp(t / INTRO.glide, 0, 1));
        const fromX = (window.scrollX || 0) + document.documentElement.clientWidth + 110;
        const fromY = greetStart.y - 170;
        return {
          x: lerp(fromX, greetStart.x, p),
          y: lerp(fromY, greetStart.y, p) - Math.sin(Math.PI * p) * 34,
          lift: 1,
        };
      }

      if (t < T_LIFT) {
        const p = clamp((t - T_GREET) / INTRO.greet, 0, 1);
        const d = p * (s.greeting?.total ?? 0);
        if (s.greeting) {
          let count = 0;
          for (const ch of s.greeting.chars) if (ch.threshold <= d + 2) count++;
          setGreetReveal(count);
        }
        return { ...greetPenAt(p), lift: 0 };
      }

      if (t < T_MAIN) {
        const p = clamp((t - T_LIFT) / INTRO.lift, 0, 1);
        const from = greetPenAt(1);
        const to = boardPoint(strokes[0].samples[0]);
        const e = easeInOutCubic(p);
        return { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) - Math.sin(Math.PI * p) * 28, lift: 1 };
      }

      if (t < T_CROSS) {
        const p = clamp((t - T_MAIN) / INTRO.main, 0, 1);
        advancePortfolio(0, p);
        const i = indexForProgress(strokes[0], p);
        return { ...boardPoint(strokes[0].samples[i]), lift: 0 };
      }

      const drawStroke = (idx: number, phase: number, moveShare: number): PenTarget => {
        const prev = strokes[idx - 1];
        const from = boardPoint(prev.samples[prev.samples.length - 1]);
        const to = boardPoint(strokes[idx].samples[0]);
        if (phase < moveShare) {
          const m = easeInOutCubic(clamp(phase / moveShare, 0, 1));
          return { x: lerp(from.x, to.x, m), y: lerp(from.y, to.y, m) - Math.sin(Math.PI * m) * 12, lift: 1 };
        }
        const dp = clamp((phase - moveShare) / (1 - moveShare), 0, 1);
        advancePortfolio(idx, dp);
        const i = indexForProgress(strokes[idx], dp);
        return { ...boardPoint(strokes[idx].samples[i]), lift: 0 };
      };

      if (t < T_DOT) return drawStroke(1, clamp((t - T_CROSS) / INTRO.cross, 0, 1), 0.34);
      if (t < T_SWOOSH) return drawStroke(2, clamp((t - T_DOT) / INTRO.dot, 0, 1), 0.5);

      if (t < T_REVEAL) {
        return drawStroke(3, clamp((t - T_SWOOSH) / INTRO.swoosh, 0, 1), 0.11);
      }

      els.stagger.forEach((el, i) => {
        if (t >= T_REVEAL + i * INTRO.revealGap) el.classList.add('revealed');
      });
      if (t >= T_REVEAL + (els.stagger.length - 1) * INTRO.revealGap + 220) finishIntro();
      return { ...swooshTip(), lift: 1 };
    };

    const finishIntro = () => {
      if (!run.active) return;
      run.active = false;
      run.phase = 'done';
      root.dataset.intro = 'done';
    };

    const resetWriteDom = () => {
      root.querySelectorAll<HTMLElement>('[data-write]').forEach((el) => {
        el.style.removeProperty('--piece-color');
        el.querySelectorAll<HTMLElement>('[data-wh-char]').forEach((ch) => ch.classList.remove('on'));
      });
      root.querySelectorAll<HTMLElement>('[data-fade]').forEach((el) => el.classList.remove('is-in'));
      root.querySelectorAll<HTMLElement>('[data-card]').forEach((el) => el.classList.remove('risen'));
      els.seal?.classList.remove('stamped');
      fadeCache.clear();
    };

    const beginIntro = () => {
      if (!seq) return;
      els.stagger.forEach((el) => el.classList.remove('revealed'));
      setGreetReveal(0);
      for (const ch of els.greetChars) ch.classList.remove('on');
      run.greetRevealed = 0;
      pProgress = strokes.map(() => 0);
      pDrawn = strokes.map(() => 0);
      portfolioColor = activeInk();
      if (els.greeting) els.greeting.style.color = portfolioColor;
      if (pCtx && els.portfolioCanvas) {
        pCtx.setTransform(1, 0, 0, 1, 0, 0);
        pCtx.clearRect(0, 0, els.portfolioCanvas.width, els.portfolioCanvas.height);
      }
      run.active = true;
      run.phase = 'run';
      run.start = performance.now();
      penStarted = false;
      penTilt = 0;
      penLift = 1;
      root.dataset.intro = 'running';
      pen.classList.add('ready');
    };

    const snapIntro = () => {
      if (!seq) return;
      if (run.phase === 'run') {
        setGreetReveal(seq.greeting?.chars.length ?? 0);
        for (let i = 0; i < strokes.length; i++) advancePortfolio(i, 1);
      }
      els.stagger.forEach((el) => el.classList.add('revealed'));
      finishIntro();
    };

    const applyReduced = () => {
      if (!seq) return;
      reduced = true;
      root.classList.add('reduced');
      portfolioColor = activeInk();
      if (els.greeting) els.greeting.style.color = portfolioColor;
      setGreetReveal(seq.greeting?.chars.length ?? 0);
      els.stagger.forEach((el) => el.classList.add('revealed'));
      pProgress = strokes.map(() => 1);
      redrawPortfolio();
      cur = seq.end;
      renderPieces(seq, cur);
      run.active = false;
      run.phase = 'done';
      root.dataset.intro = 'done';
    };

    /* ----------------------------- bottle -------------------------- */
    const bottleMouth = (): Pt => {
      const svg = els.bottleSvg;
      if (svg) {
        const ctm = svg.getScreenCTM();
        if (ctm) {
          const pt = svg.createSVGPoint();
          pt.x = 60;
          pt.y = 34;
          const scr = pt.matrixTransform(ctm);
          return { x: scr.x + (window.scrollX || 0), y: scr.y + (window.scrollY || 0) };
        }
      }
      const r = els.bottle?.getBoundingClientRect();
      return { x: (r?.left ?? 0) + 40, y: (r?.top ?? 0) + 60 + (window.scrollY || 0) };
    };

    const dipTarget = (now: number): PenTarget => {
      const d = dip!;
      const t = now - d.t0;
      const m = d.mouth;
      if (t < 380) {
        const p = easeInOutCubic(clamp(t / 380, 0, 1));
        return {
          x: lerp(d.from.x, m.x, p),
          y: lerp(d.from.y, m.y - 26, p) - Math.sin(Math.PI * p) * 22,
          lift: 1,
        };
      }
      if (t < 560) {
        const p = easeInOutCubic(clamp((t - 380) / 180, 0, 1));
        return { x: m.x, y: lerp(m.y - 26, m.y + 10, p), lift: p < 0.55 ? 1 : 0 };
      }
      if (t < 700) {
        return { x: m.x, y: m.y + 10, lift: 0 };
      }
      const p = easeOutCubic(clamp((t - 700) / 300, 0, 1));
      return { x: m.x, y: lerp(m.y + 8, m.y - 42, p), lift: 1 };
    };

    const startDip = () => {
      if (!seq || dip) return;
      if (reduced) {
        cycleInk();
        return;
      }
      if (run.active) snapIntro();
      dip = {
        t0: performance.now(),
        mouth: bottleMouth(),
        from: { x: penX, y: penY },
        rippled: false,
        cycled: false,
        dropped: false,
      };
    };

    els.bottle?.addEventListener('click', startDip);
    cleanups.push(() => {
      els.bottle?.removeEventListener('click', startDip);
    });

    /* ----------------------------- doodle input -------------------- */
    const localPoint = (e: PointerEvent): Pt => {
      const c = els.doodleCanvas!;
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      const c = els.doodleCanvas;
      if (!seq || !c) return;
      if (run.active) snapIntro();
      if (!dCtx || dW <= 0 || dH <= 0) fitDoodle();
      if (!dCtx || dW <= 0 || dH <= 0) return;
      const loc = localPoint(e);
      const color = activeInk();
      const stroke: DoodleStroke = { color, pts: [{ x: loc.x / dW, y: loc.y / dH }] };
      doodlesRef.current.push(stroke);
      drag = { pointerId: e.pointerId, stroke };
      try {
        c.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      drawDoodlePool(dCtx, loc, color);
      hover.inside = true;
      hover.x = loc.x + (window.scrollX || 0);
      hover.y = loc.y + (window.scrollY || 0);
      setHasDoodle(true);
      e.preventDefault();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const loc = localPoint(e);
      hover.inside = true;
      hover.x = loc.x + (window.scrollX || 0);
      hover.y = loc.y + (window.scrollY || 0);
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (dW <= 0 || dH <= 0) return;
      const st = drag.stroke;
      const lastPt = st.pts[st.pts.length - 1];
      const nx = loc.x / dW;
      const ny = loc.y / dH;
      if (Math.hypot((nx - lastPt.x) * dW, (ny - lastPt.y) * dH) < 1.1) return;
      st.pts.push({ x: nx, y: ny });
      if (dCtx) drawDoodleSegment(dCtx, { x: lastPt.x * dW, y: lastPt.y * dH }, loc, st.color);
    };

    const onUp = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.pointerId) drag = null;
    };

    const onLeave = () => {
      hover.inside = false;
    };

    const doodleCanvas = els.doodleCanvas;
    if (doodleCanvas) {
      doodleCanvas.addEventListener('pointerdown', onDown);
      doodleCanvas.addEventListener('pointermove', onMove);
      doodleCanvas.addEventListener('pointerenter', onMove);
      doodleCanvas.addEventListener('pointerup', onUp);
      doodleCanvas.addEventListener('pointercancel', onUp);
      doodleCanvas.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        doodleCanvas.removeEventListener('pointerdown', onDown);
        doodleCanvas.removeEventListener('pointermove', onMove);
        doodleCanvas.removeEventListener('pointerenter', onMove);
        doodleCanvas.removeEventListener('pointerup', onUp);
        doodleCanvas.removeEventListener('pointercancel', onUp);
        doodleCanvas.removeEventListener('pointerleave', onLeave);
      });
    }

    /* ----------------------------- frame loop ---------------------- */
    const applyPen = (target: PenTarget) => {
      if (!penStarted) {
        penX = target.x;
        penY = target.y;
        penStarted = true;
      }
      const beforeX = penX;
      penX += (target.x - penX) * 0.55;
      penY += (target.y - penY) * 0.55;
      const vx = penX - beforeX;
      const tiltTarget = clamp(vx * 1.5, -9, 9);
      penTilt += (tiltTarget - penTilt) * 0.25;
      penLift += (target.lift - penLift) * 0.22;
      pen.classList.toggle('is-lifted', target.lift > 0.5);

      const nx = penDim.w / 2;
      const ny = penDim.h * (316 / 320);
      const x = penX - nx;
      const y = penY - (window.scrollY || 0) - ny - penLift * 12;
      pen.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${penTilt.toFixed(2)}deg)`;
    };

    const frame = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(frame);
      if (!seq) return;

      if (run.active && (window.scrollY || 0) > 2) snapIntro();

      let target: PenTarget;

      if (run.active) {
        target = renderIntro(now - run.start);
      } else {
        const vh = window.innerHeight;
        const sy = window.scrollY || 0;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
        let scrollTarget = 0;
        if (sy >= 2) {
          const lastCap = seq.end - (maxScroll - 20 - sy) * 2.5;
          scrollTarget = Math.min(seq.end, Math.max(sy + vh * 0.62, lastCap));
        }
        cur += (scrollTarget - cur) * 0.22;
        renderPieces(seq, cur);

        const active = pieceAt(seq, cur);
        target = active ? penForPiece(active.piece, active.p) : restForPosition(seq, cur);

        if (dip) {
          const t = now - dip.t0;
          if (!dip.rippled && t >= 440) {
            dip.rippled = true;
            const svg = els.bottleSvg;
            if (svg) {
              svg.classList.remove('rippling');
              void svg.getBoundingClientRect();
              svg.classList.add('rippling');
            }
          }
          if (!dip.cycled && t >= 560) {
            dip.cycled = true;
            cycleInk();
          }
          if (!dip.dropped && t >= 720) {
            dip.dropped = true;
            const svg = els.bottleSvg;
            if (svg) {
              svg.classList.remove('dropping');
              void svg.getBoundingClientRect();
              svg.classList.add('dropping');
            }
          }
          if (t >= 1030) dip = null;
          else target = dipTarget(now);
        } else if (drag) {
          target = { x: hover.x, y: hover.y, lift: 0 };
        } else if (hover.inside && sy < 8 && run.phase === 'done') {
          target = { x: hover.x, y: hover.y, lift: 1 };
        }
      }

      applyPen(target);
    };

    /* ----------------------------- resize -------------------------- */
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (disposed || !seq) return;
        measurePen();
        if (run.active) snapIntro();

        const oldEnd = seq.end;
        // repaint the hero canvases at their current progress
        fitPortfolio();
        pDrawn = strokes.map(() => 0);
        if (pCtx) {
          if (!portfolioColor) portfolioColor = activeInk();
          strokes.forEach((st, i) => {
            const target = indexForProgress(st, pProgress[i]);
            if (target > 0) {
              drawPortfolioSegments(i, 0, target, portfolioColor);
              pDrawn[i] = target;
            }
          });
        }
        fitDoodle();
        redrawDoodles();

        // already-written pieces keep the ink colour they had when they started
        const oldColors = seq.pieces.map((piece) => piece.color);

        resetWriteDom();
        const s = buildSequence(root, overlayGroup);
        s.pieces.forEach((piece, i) => {
          if (oldColors[i]) piece.color = oldColors[i];
        });
        seq = s;

        if (reduced) {
          cur = s.end;
          renderPieces(s, cur);
          return;
        }
        const ratio = oldEnd > 0 ? clamp(cur / oldEnd, 0, 1) : 0;
        cur = ratio * s.end;
        penStarted = false;
        renderPieces(s, cur);
      }, 150);
    };
    window.addEventListener('resize', onResize);
    cleanups.push(() => window.removeEventListener('resize', onResize));

    /* ----------------------------- boot ---------------------------- */
    let booted = false;
    const initialise = () => {
      if (disposed || booted) return;
      booted = true;
      reduced = reducedQuery.matches;
      measurePen();
      fitPortfolio();
      fitDoodle();
      redrawDoodles();

      resetWriteDom();
      seq = buildSequence(root, overlayGroup);
      cur = 0;
      root.classList.remove('reduced');

      if (reduced) {
        applyReduced();
      } else {
        redrawPortfolio();
        measurePen();
        if ((window.scrollY || 0) > 2) {
          beginIntro();
          snapIntro();
        } else {
          beginIntro();
        }
        rafId = requestAnimationFrame(frame);
      }
    };

    const boot = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* carry on with fallback fonts */
      }
      if (disposed) return;
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
      initialise();
    };
    void boot();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      for (const fn of cleanups) fn();
      overlayGroup.innerHTML = '';
      root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => el.classList.remove('revealed'));
      delete root.dataset.intro;
      root.classList.remove('reduced');
    };
  }, []);

  const siteStyle = {
    '--ink': ink,
    '--ink-contrast': inkTextColor(ink),
  } as CSSProperties;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div ref={rootRef} className="site" style={siteStyle}>
        <div className="paper-grain" aria-hidden="true" />

        <SiteNav />

        <main id="main">
          <Hero hasDoodle={hasDoodle} onClearDoodle={clearDoodles} />
          <AboutSection />
          <ProcessSection />
          <WorkSection />
          <CredentialsSection />
          <ContactSection />
        </main>

        <SiteFooter />

        <svg ref={overlaySvgRef} className="ink-overlay" aria-hidden="true" focusable="false">
          <g ref={overlayGroupRef} />
        </svg>

        <div ref={penRef} className="pen" aria-hidden="true">
          <FountainPen />
        </div>

        <div className="sr-only" aria-live="polite">
          {announce}
        </div>
      </div>
    </>
  );
}
