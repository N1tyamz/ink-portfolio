import { STEP_ICON_PATHS, STEPS } from '@/lib/data';
import {
  SVG_NS,
  type Pt,
  catmullRomPath,
  clamp,
  heartPoints,
  lerp,
  linePath,
  makeThreadPath,
  organicLoopPoints,
  smoothstep,
} from '@/lib/writing';

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
}

export interface BasePiece {
  id: string;
  type: 'ink' | 'thread' | 'write' | 'move' | 'stamp';
  start: number;
  end: number;
  p: number;
  color: string | null;
}

export interface PathPiece extends BasePiece {
  type: 'ink' | 'thread';
  el: SVGPathElement;
  len: number;
  sw: number;
  startPt: Pt;
  endPt: Pt;
  startY: number;
  budget: number;
  toDoc: (u: number) => Pt;
  cardEl?: HTMLElement;
}

export interface MovePiece extends BasePiece {
  type: 'move';
  from: Pt;
  to: Pt;
}

export interface WriteChar {
  el: HTMLElement;
  threshold: number;
}

export interface WriteLine {
  left: number;
  right: number;
  middle: number;
  height: number;
  top: number;
  start: number;
  w: number;
  gapStart: number | null;
  chars: WriteChar[];
}

export interface FadeTrigger {
  key: string;
  at: number;
}

export interface WritePiece extends BasePiece {
  type: 'write';
  el: HTMLElement;
  lines: WriteLine[];
  chars: { el: HTMLElement; line: number; threshold: number }[];
  total: number;
  gap: number;
  r: number;
  budget: number;
  startY: number;
  reveal: number;
  fades: FadeTrigger[];
  box: Rect;
}

export interface StampPiece extends BasePiece {
  type: 'stamp';
  el: HTMLElement;
  pt: Pt;
}

export type Piece = PathPiece | MovePiece | WritePiece | StampPiece;

export interface GreetingGeo {
  start: Pt;
  dir: Pt;
  normal: Pt;
  total: number;
  r: number;
  height: number;
  chars: { el: HTMLElement; threshold: number }[];
}

export interface BuildResult {
  pieces: Piece[];
  end: number;
  board: Rect;
  greeting: GreetingGeo | null;
  sealCenter: Pt;
  contactRect: Rect;
}

interface RawChar {
  el: HTMLElement;
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
}

/* ------------------------------------------------------------------ */
/*  Pen path helpers for written headings (shared with the runtime)    */
/* ------------------------------------------------------------------ */

export function writePenAt(piece: WritePiece, progress: number): { x: number; y: number; lift: number } {
  const d = clamp(progress, 0, 1) * piece.total;
  const { lines, r, gap } = piece;
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (d >= ln.start && d <= ln.start + ln.w) {
      const local = d - ln.start;
      const theta = local / (1.15 * r);
      return {
        x: ln.left + local - 0.45 * r * Math.sin(theta),
        y: ln.middle + r * Math.cos(theta) - 0.3 * r,
        lift: 0,
      };
    }
    if (ln.gapStart != null && d > ln.gapStart && d < ln.gapStart + gap) {
      const next = lines[i + 1];
      const t = smoothstep((d - ln.gapStart) / gap);
      return {
        x: lerp(ln.right, next.left, t),
        y: lerp(ln.middle, next.middle, t) - Math.sin(Math.PI * t) * 7,
        lift: 1,
      };
    }
  }
  const last = lines[lines.length - 1];
  return { x: last.right, y: last.middle, lift: 1 };
}

export function writeStart(piece: WritePiece): Pt {
  const p = writePenAt(piece, 0);
  return { x: p.x, y: p.y };
}

export function writeEnd(piece: WritePiece): Pt {
  const p = writePenAt(piece, 1);
  return { x: p.x, y: p.y };
}

export function writeRevealCount(piece: WritePiece, progress: number): number {
  const d = clamp(progress, 0, 1) * piece.total;
  let count = 0;
  for (let i = 0; i < piece.lines.length; i++) {
    const ln = piece.lines[i];
    if (d < ln.start) break;
    const local = d - ln.start;
    for (const ch of ln.chars) {
      if (local >= ch.threshold) count++;
      else break;
    }
    if (d <= ln.start + ln.w) break;
  }
  return count;
}

export function pieceEndPoint(piece: Piece): Pt {
  switch (piece.type) {
    case 'move':
      return piece.to;
    case 'stamp':
      return piece.pt;
    case 'write':
      return writeEnd(piece);
    default:
      return piece.endPt;
  }
}

/* ------------------------------------------------------------------ */
/*  Sequence builder                                                   */
/* ------------------------------------------------------------------ */

interface PathPieceOptions {
  kind: 'ink' | 'thread';
  id: string;
  sw: number;
  transform?: { x: number; y: number; scale: number };
  cardEl?: HTMLElement;
  opacity?: number;
}

export function buildSequence(root: HTMLElement, group: SVGGElement): BuildResult {
  const overlaySvg = group.ownerSVGElement as SVGSVGElement;
  const scrollX = window.scrollX || 0;
  const scrollY = window.scrollY || 0;
  const docW = document.documentElement.clientWidth;
  const docH = document.documentElement.scrollHeight;
  overlaySvg.style.height = `${docH}px`;
  group.innerHTML = '';

  const q = <T extends Element>(sel: string): T => root.querySelector(sel) as T;
  const qa = <T extends Element>(sel: string): T[] => Array.from(root.querySelectorAll(sel)) as T[];

  const toRect = (r: DOMRect): Rect => {
    const left = r.left + scrollX;
    const top = r.top + scrollY;
    return { left, top, right: left + r.width, bottom: top + r.height, width: r.width, height: r.height, cx: left + r.width / 2, cy: top + r.height / 2 };
  };
  const rawChars = (el: Element): RawChar[] =>
    Array.from(el.querySelectorAll<HTMLElement>('[data-wh-char]')).map((c) => {
      const rc = toRect(c.getBoundingClientRect());
      return { el: c, ...rc };
    });

  const els = {
    board: q<HTMLCanvasElement>('[data-portfolio-canvas]'),
    greeting: q<HTMLElement>('[data-greeting]'),
    greetChars: qa<HTMLElement>('[data-greet-char]'),
    about: q<HTMLElement>('[data-write="about"]'),
    process: q<HTMLElement>('[data-write="process"]'),
    work: q<HTMLElement>('[data-write="work"]'),
    credentials: q<HTMLElement>('[data-write="credentials"]'),
    contact: q<HTMLElement>('[data-write="contact"]'),
    stepTitles: STEPS.map((_, i) => q<HTMLElement>(`[data-write="step-${i}"]`)),
    stepNums: STEPS.map((_, i) => q<HTMLElement>(`[data-step-num="${i}"]`)),
    iconBoxes: STEPS.map((_, i) => q<HTMLElement>(`[data-icon-box="${i}"]`)),
    workCards: qa<HTMLElement>('#work [data-card]'),
    workGroups: qa<HTMLElement>('#work [data-work-group]'),
    certCards: qa<HTMLElement>('#credentials [data-card]'),
    contactSection: q<HTMLElement>('[data-contact-section]'),
    contactBtn: q<HTMLElement>('[data-contact-btn]'),
    seal: q<HTMLElement>('[data-seal]'),
  };

  /* -------- measurement pass: neutralise card transforms first ------ */
  root.classList.add('is-measuring');
  void root.offsetHeight;

  const board = toRect(els.board.getBoundingClientRect());
  const raw = {
    about: rawChars(els.about),
    process: rawChars(els.process),
    work: rawChars(els.work),
    credentials: rawChars(els.credentials),
    contact: rawChars(els.contact),
    stepTitles: els.stepTitles.map((el) => rawChars(el)),
    stepNums: els.stepNums.map((el) => toRect(el.getBoundingClientRect())),
    iconBoxes: els.iconBoxes.map((el) => toRect(el.getBoundingClientRect())),
    workCards: els.workCards.map((el) => ({ el, rect: toRect(el.getBoundingClientRect()) })),
    certCards: els.certCards.map((el) => ({ el, rect: toRect(el.getBoundingClientRect()) })),
    contactSection: toRect(els.contactSection.getBoundingClientRect()),
    contactBtn: toRect(els.contactBtn.getBoundingClientRect()),
    sealSize: els.seal.offsetWidth || 88,
    greet: els.greetChars.map((el) => toRect(el.getBoundingClientRect())),
  };

  root.classList.remove('is-measuring');

  /* --------------------------- greeting geometry ------------------- */
  let greeting: GreetingGeo | null = null;
  if (raw.greet.length >= 2) {
    const first = raw.greet[0];
    const last = raw.greet[raw.greet.length - 1];
    const start = { x: first.left, y: first.cy };
    const end = { x: last.right, y: last.cy };
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const total = Math.hypot(dx, dy) || 1;
    const dir = { x: dx / total, y: dy / total };
    const normal = { x: -dir.y, y: dir.x };
    const height = raw.greet.reduce((m, r) => Math.max(m, r.height), 1);
    greeting = {
      start,
      dir,
      normal,
      total,
      r: 0.13 * height,
      height,
      chars: els.greetChars.map((el, i) => {
        const c = raw.greet[i];
        const proj = (c.cx - start.x) * dir.x + (c.cy - start.y) * dir.y;
        return { el, threshold: proj - c.width * 0.35 };
      }),
    };
  }

  /* --------------------------- piece plumbing ---------------------- */
  const pieces: Piece[] = [];
  let prevEnd = 0;
  let prevPoint: Pt = {
    x: board.left + (70 / 760) * board.width,
    y: board.top + (244 / 300) * board.height,
  };
  let threadCount = 0;

  const place = <T extends Piece>(piece: T, startY: number, budget: number): T => {
    piece.start = Math.round(Math.max(prevEnd, startY - 60) * 100) / 100;
    piece.end = piece.start + Math.max(0.6, budget);
    piece.p = -1;
    piece.color = null;
    prevEnd = piece.end;
    pieces.push(piece);
    return piece;
  };

  const makePathPiece = (d: string, o: PathPieceOptions): PathPiece => {
    const el = document.createElementNS(SVG_NS, 'path');
    el.setAttribute('d', d);
    const scale = o.transform?.scale ?? 1;
    if (o.transform) {
      el.setAttribute('transform', `translate(${o.transform.x} ${o.transform.y}) scale(${scale})`);
    }
    el.setAttribute('fill', 'none');
    el.setAttribute('stroke', 'transparent');
    el.setAttribute('stroke-width', String(o.sw));
    el.setAttribute('stroke-linecap', 'round');
    el.setAttribute('stroke-linejoin', 'round');
    if (o.opacity != null) el.setAttribute('stroke-opacity', String(o.opacity));
    group.appendChild(el);

    const toDoc = (u: number): Pt => {
      const pt = el.getPointAtLength(u);
      if (!o.transform) return { x: pt.x, y: pt.y };
      return { x: o.transform.x + pt.x * scale, y: o.transform.y + pt.y * scale };
    };

    const len = el.getTotalLength();
    const startPt = toDoc(0);
    const endPt = toDoc(len);
    const lenDoc = len * scale;

    // Net downward travel of the piece: how far the pen descends overall.
    const down = Math.max(0, endPt.y - startPt.y);
    const downwardDominant = down > 0.55 * lenDoc;
    const budget = downwardDominant ? down * 0.72 + 10 : lenDoc * 0.08 + down * 0.6;

    el.style.strokeDasharray = `${len} ${len}`;
    el.style.strokeDashoffset = String(len);

    return {
      id: o.id,
      type: o.kind,
      el,
      len,
      sw: o.sw,
      startPt,
      endPt,
      startY: Math.min(startPt.y, endPt.y),
      budget,
      toDoc,
      cardEl: o.cardEl,
      start: 0,
      end: 0,
      p: -1,
      color: null,
    };
  };

  const makeWrite = (
    key: string,
    el: HTMLElement,
    rawList: RawChar[],
    fades: FadeTrigger[],
  ): WritePiece => {
    const items = [...rawList].sort((a, b) => a.top - b.top || a.left - b.left);
    interface Group {
      top: number;
      bottom: number;
      left: number;
      right: number;
      items: RawChar[];
    }
    const groups: Group[] = [];
    for (const it of items) {
      const h = Math.max(1, it.height);
      const g = groups.find((gr) => Math.abs(it.top - gr.top) < h * 0.5);
      if (g) {
        g.bottom = Math.max(g.bottom, it.bottom);
        g.left = Math.min(g.left, it.left);
        g.right = Math.max(g.right, it.right);
        g.items.push(it);
      } else {
        groups.push({ top: it.top, bottom: it.bottom, left: it.left, right: it.right, items: [it] });
      }
    }
    groups.sort((a, b) => a.top - b.top);
    const lineHeight = groups.reduce((m, g) => Math.max(m, g.bottom - g.top), 1);
    const r = 0.13 * lineHeight;
    const gap = lineHeight * 0.5;

    const lines: WriteLine[] = [];
    const chars: WritePiece['chars'] = [];
    let total = 0;

    groups.forEach((g, gi) => {
      const left = g.left - 2;
      const right = g.right + 2;
      const middle = (g.top + g.bottom) / 2;
      const line: WriteLine = {
        left,
        right,
        middle,
        height: g.bottom - g.top,
        top: g.top,
        start: total,
        w: right - left,
        gapStart: null,
        chars: [],
      };
      const sorted = [...g.items].sort((a, b) => a.left - b.left);
      for (const it of sorted) {
        const cx = (it.left + it.right) / 2;
        const threshold = cx - left;
        line.chars.push({ el: it.el, threshold });
        chars.push({ el: it.el, line: gi, threshold });
      }
      total += line.w;
      if (gi < groups.length - 1) {
        line.gapStart = total;
        total += gap;
      }
      lines.push(line);
    });

    const safeTotal = Math.max(total, 1);
    const boxLeft = Math.min(...rawList.map((c) => c.left));
    const boxTop = Math.min(...rawList.map((c) => c.top));
    const boxRight = Math.max(...rawList.map((c) => c.right));
    const boxBottom = Math.max(...rawList.map((c) => c.bottom));

    return {
      id: key,
      type: 'write',
      el,
      lines,
      chars,
      total: safeTotal,
      gap,
      r,
      budget: safeTotal * 0.17,
      startY: lines[0]?.top ?? boxTop,
      reveal: 0,
      fades,
      box: {
        left: boxLeft,
        top: boxTop,
        right: boxRight,
        bottom: boxBottom,
        width: boxRight - boxLeft,
        height: boxBottom - boxTop,
        cx: (boxLeft + boxRight) / 2,
        cy: (boxTop + boxBottom) / 2,
      },
      start: 0,
      end: 0,
      p: -1,
      color: null,
    };
  };

  const schedulePath = (piece: PathPiece) => place(piece, piece.startY, piece.budget);
  const scheduleWrite = (piece: WritePiece) => place(piece, piece.startY, piece.budget);

  const addMove = (to: Pt) => {
    const from = prevPoint;
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    if (dist < 1.5) return;
    place<MovePiece>(
      { id: 'move', type: 'move', from, to, start: 0, end: 0, p: -1, color: null },
      Math.min(from.y, to.y),
      Math.min(12, dist * 0.06),
    );
    prevPoint = to;
  };

  const addThreadTo = (to: Pt) => {
    const from = prevPoint;
    const sign = threadCount % 2 === 0 ? 1 : -1;
    threadCount++;
    const d = makeThreadPath(from, to, sign, 18, docW - 18);
    const piece = makePathPiece(d, { kind: 'thread', id: `thread-${threadCount}`, sw: 2.2, opacity: 0.95 });
    place(piece, Math.min(from.y, to.y), Math.max(8, (to.y - from.y) * 0.72 + 10));
    prevPoint = piece.endPt;
  };

  /* ------------------------------ 1. About ------------------------- */
  const aboutPiece = makeWrite('about', els.about, raw.about, [
    { key: 'about-kicker', at: 0.35 },
    { key: 'about-copy', at: 0.35 },
    { key: 'about-pills', at: 0.35 },
  ]);
  addThreadTo(writeStart(aboutPiece));
  scheduleWrite(aboutPiece);
  prevPoint = writeEnd(aboutPiece);

  /* ---------------------------- 2. Process ------------------------- */
  const processPiece = makeWrite('process', els.process, raw.process, [{ key: 'process-kicker', at: 0.08 }]);
  addThreadTo(writeStart(processPiece));
  scheduleWrite(processPiece);
  prevPoint = writeEnd(processPiece);

  /* ------------------------------ 3. Steps ------------------------- */
  for (let i = 0; i < STEPS.length; i++) {
    const num = raw.stepNums[i];
    const maxRx = Math.min(num.cx - 8, docW - 8 - num.cx);
    const rx = Math.max(num.width / 2 + 12, Math.min(num.width / 2 + 24, maxRx));
    const ry = num.height / 2 + 16;
    const loopPts = organicLoopPoints(num.cx, num.cy, rx, ry, 1.12, 0.04, i * 1.7 + 0.4);
    addThreadTo(loopPts[0]);

    const circle = makePathPiece(catmullRomPath(loopPts), { kind: 'ink', id: `num-${i}`, sw: 2.6 });
    schedulePath(circle);
    prevPoint = circle.endPt;

    const titlePiece = makeWrite(`step-${i}`, els.stepTitles[i], raw.stepTitles[i], [
      { key: `step-desc-${i}`, at: 0.65 },
    ]);
    addMove(writeStart(titlePiece));
    scheduleWrite(titlePiece);
    prevPoint = writeEnd(titlePiece);

    const box = raw.iconBoxes[i];
    for (const d of STEP_ICON_PATHS[STEPS[i].icon]) {
      const stroke = makePathPiece(d, {
        kind: 'ink',
        id: `icon-${i}`,
        sw: 1.3,
        transform: { x: box.left, y: box.top, scale: 2 },
      });
      addMove(stroke.startPt);
      schedulePath(stroke);
      prevPoint = stroke.endPt;
    }
  }

  /* ------------------------------ 4. Work -------------------------- */
  const workFades: FadeTrigger[] = [
    { key: 'work-kicker', at: 0.08 },
    { key: 'work-lede', at: 0.24 },
  ];
  els.workGroups.forEach((_, i) => {
    workFades.push({
      key: `work-group-${i}`,
      at: 0.4 + (i / Math.max(els.workGroups.length, 1)) * 0.5,
    });
  });
  const workPiece = makeWrite('work', els.work, raw.work, workFades);
  addThreadTo(writeStart(workPiece));
  scheduleWrite(workPiece);
  prevPoint = writeEnd(workPiece);

  const wb = workPiece.box;
  const underlinePts: Pt[] = [
    { x: wb.left + 2, y: wb.bottom + 12 },
    { x: wb.left + wb.width * 0.16, y: wb.bottom + 7 },
    { x: wb.left + wb.width * 0.32, y: wb.bottom + 14 },
    { x: wb.left + wb.width * 0.48, y: wb.bottom + 7 },
    { x: wb.left + wb.width * 0.6, y: wb.bottom + 11 },
  ];
  const underline = makePathPiece(catmullRomPath(underlinePts), { kind: 'ink', id: 'work-underline', sw: 3 });
  addMove(underline.startPt);
  schedulePath(underline);
  prevPoint = underline.endPt;

  const scheduleCardTicks = (cards: ReadonlyArray<{ el: HTMLElement; rect: Rect }>, prefix: string) => {
    for (let ci = 0; ci < cards.length; ci++) {
      const card = cards[ci];
      const r = card.rect;
      const tickPts: Pt[] = [
        { x: r.right - 44, y: r.top - 16 },
        { x: r.right - 32, y: r.top - 3 },
        { x: r.right - 27, y: r.top - 6 },
        { x: r.right - 5, y: r.top - 32 },
      ];
      const tick = makePathPiece(catmullRomPath(tickPts), { kind: 'ink', id: `${prefix}-${ci}`, sw: 3.2, cardEl: card.el });
      addMove(tick.startPt);
      schedulePath(tick);
      prevPoint = tick.endPt;
    }
  };

  scheduleCardTicks(raw.workCards, 'tick');

  /* --------------------------- 5. Credentials ---------------------- */
  const credentialsPiece = makeWrite('credentials', els.credentials, raw.credentials, [
    { key: 'credentials-kicker', at: 0.1 },
    { key: 'credentials-intro', at: 0.35 },
    { key: 'credentials-edu', at: 0.55 },
    { key: 'credentials-certs', at: 0.8 },
  ]);
  addThreadTo(writeStart(credentialsPiece));
  scheduleWrite(credentialsPiece);
  prevPoint = writeEnd(credentialsPiece);

  scheduleCardTicks(raw.certCards, 'cert-tick');

  // Start the thread to Contact from below the certificate slips so it never crosses a card.
  const lastCert = raw.certCards[raw.certCards.length - 1]?.rect;
  if (lastCert) addMove({ x: lastCert.cx, y: lastCert.bottom + 40 });

  /* ----------------------------- 6. Contact ------------------------ */
  const contactPiece = makeWrite('contact', els.contact, raw.contact, [{ key: 'contact-kicker', at: 0.08 }]);
  addThreadTo(writeStart(contactPiece));
  scheduleWrite(contactPiece);
  prevPoint = writeEnd(contactPiece);

  const cb = contactPiece.box;
  const btn = raw.contactBtn;
  const arrowStart = { x: cb.cx, y: cb.bottom + 14 };
  const arrowEnd = { x: btn.cx + 2, y: btn.top - 12 };
  const ady = Math.max(24, arrowEnd.y - arrowStart.y);
  const arrowPts: Pt[] = [
    arrowStart,
    { x: arrowStart.x + 34, y: arrowStart.y + ady * 0.34 },
    { x: arrowStart.x - 28, y: arrowStart.y + ady * 0.68 },
    arrowEnd,
  ];
  const arrow = makePathPiece(catmullRomPath(arrowPts), { kind: 'ink', id: 'contact-arrow', sw: 2.6 });
  addMove(arrow.startPt);
  schedulePath(arrow);
  prevPoint = arrow.endPt;

  for (const wing of [
    { x: arrowEnd.x - 16, y: arrowEnd.y - 18 },
    { x: arrowEnd.x + 17, y: arrowEnd.y - 16 },
  ]) {
    const head = makePathPiece(linePath(arrowEnd, wing), { kind: 'ink', id: 'arrow-head', sw: 2.6 });
    addMove(head.startPt);
    schedulePath(head);
    prevPoint = head.endPt;
  }

  const btnPts = organicLoopPoints(btn.cx, btn.cy, btn.width / 2 + 26, btn.height / 2 + 16, 1.06, 0.03, 2.2);
  const btnLoop = makePathPiece(catmullRomPath(btnPts), { kind: 'ink', id: 'contact-loop', sw: 2.8 });
  addMove(btnPts[0]);
  schedulePath(btnLoop);
  prevPoint = btnLoop.endPt;

  const placeRight = btn.right + 172 <= docW;
  const heartC = placeRight ? { x: btn.right + 58, y: btn.cy - 4 } : { x: btn.cx + 8, y: btn.bottom + 62 };
  const hpts = heartPoints(heartC.x, heartC.y, 1.15);
  const heart = makePathPiece(catmullRomPath(hpts), { kind: 'ink', id: 'contact-heart', sw: 2.6 });
  addMove(hpts[0]);
  schedulePath(heart);
  prevPoint = heart.endPt;

  const sealCenter = placeRight ? { x: heartC.x + 66, y: heartC.y + 2 } : { x: heartC.x + 68, y: heartC.y + 8 };
  els.seal.style.left = `${sealCenter.x - raw.contactSection.left - raw.sealSize / 2}px`;
  els.seal.style.top = `${sealCenter.y - raw.contactSection.top - raw.sealSize / 2}px`;

  const stamp: StampPiece = {
    id: 'stamp',
    type: 'stamp',
    el: els.seal,
    pt: { x: sealCenter.x + 2, y: sealCenter.y - 58 },
    start: 0,
    end: 0,
    p: -1,
    color: null,
  };
  place(stamp, sealCenter.y - 60, 10);

  return {
    pieces,
    end: prevEnd,
    board,
    greeting,
    sealCenter,
    contactRect: raw.contactSection,
  };
}
