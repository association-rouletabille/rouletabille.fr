/* Builds the standalone logo SVGs of the shortlist (svg/<version>.svg).
 *
 * Each version is defined below and drawn from scratch: the letters from
 * the font files, the unicycle and the skyline from shared/assets.js, with
 * real shape operations (the paper cuts are holes, every enclosed space is
 * filled by the halo). Nothing is read back from an earlier SVG.
 *
 * Each SVG holds two paths: the halo (fill var(--logo-halo, #fff)), the
 * logo grown by HALO with its holes filled, and the ink (fill currentColor).
 *
 *   npm run build:svg              builds the versions that have no file yet
 *   npm run build:svg -- S01.2     rebuilds these versions
 *   npm run build:svg -- --all     rebuilds everything (files already voted
 *                                  on should not change: use with care)
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import {
  apply,
  asset,
  bounds,
  circle,
  difference,
  filled,
  fillPath,
  glyph,
  hull,
  intersection,
  matrixScale,
  measure,
  mul,
  offset,
  pathData,
  rect,
  scale,
  strokePath,
  translate,
  union,
  SCALE,
} from './geometry.mjs';
import { pathToFileURL } from 'node:url';
import ClipperLib from 'clipper-lib';

const HALO = 5; // halo width, logo units (letters are Hc = 60 high)

/* ---------- building blocks ---------- */

/* M44: Big Shoulders Display Black, tight letters, the wheel nibbling the
 * bottom left of the first letter, the unicycle 15% below the baseline and
 * just tall enough for the saddle to clear the letter, thin paper cut. */
const M44 = {
  font: 'bigshoulders',
  Hc: 60,
  ls: -0.02,
  wheelOverlap: 0.15,
  drop: 0.15,
  outline: 0.03,
};

const sizeFor = (Hc, ch, font) => Hc / measure(ch, font).asc;

/* Letters placed one by one from pen position x on baseline y (no kerning,
 * as the exploration pages do). ls: extra space after each letter. */
function letters(text, font, size, x, y, ls = 0) {
  const shapes = [];
  const parts = [];
  let first = null;
  let inkR = x;
  for (const ch of text) {
    const m = measure(ch, font);
    if (m.ink) {
      shapes.push(glyph(ch, font, x, y, size));
      parts.push({ ch, shape: shapes[shapes.length - 1] });
      if (first === null) first = x + m.left * size;
      inkR = x + (m.left + m.ink) * size;
    }
    x += m.adv * size + ls;
  }
  // parts: each letter's shape, in order.
  return { shape: union(...shapes), parts, inkL: first, inkR, end: x };
}

/* `text` on baseline y with its ink running exactly from a to b: the
 * letter spacing takes up the difference. */
function spreadLine(text, font, size, a, b, y) {
  return spreadLetters(text, font, size, a, b, y).shape;
}

/* spreadLine, returning the letters (see letters). */
function spreadLetters(text, font, size, a, b, y) {
  const ms = [...text].map((ch) => measure(ch, font));
  const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
  const last = ms[ms.length - 1];
  const span = (advs + last.left + last.ink - ms[0].left) * size;
  const ls = (b - a - span) / (ms.length - 1);
  return letters(text, font, size, a - ms[0].left * size, y, ls);
}

/* The deepest point of the dents on the right of a shape between heights
 * y0 and y1 (the waist of a B, the stem of an E): the least x its
 * rightmost ink reaches on thin strips across that band. */
function rightDent(shape, y0, y1) {
  let x = Infinity;
  for (let y = y0; y <= y1; y += 0.25)
    x = Math.min(x, bounds(intersection(shape, [rect(-1e3, y, 2e3, 0.25)]))[2]);
  return x;
}

/* The shape kept right of x. */
const rightOf = (shape, x) =>
  intersection(shape, [rect(x, -1e3, 1e3 - x, 2e3)]);

/* The shape kept left of x. */
const leftOf = (shape, x) =>
  intersection(shape, [rect(-1e3, -1e3, 1e3 + x, 2e3)]);

/* The unicycle with its box's bottom left at (x, y), h high: its ink, the
 * wheel disc, and the hub and wheel radius, in logo units. */
function unicycle(x, y, h) {
  const U = asset().uni;
  const [x0, , , y1] = U.box;
  const s = h / (U.box[3] - U.box[1]);
  const base = mul(mul(translate(x, y), scale(s)), translate(-x0, -y1));
  const parts = [];
  const stack = [base];
  let outer = null;
  const re =
    /<g transform="matrix\(([^)]*)\)"\s*>|<\/g>|<path class="%([SF])"([^>]*?)d="([^"]+)"\s*\/>/g;
  for (const t of U.body.matchAll(re)) {
    if (t[1]) {
      const m = mul(stack[stack.length - 1], t[1].split(',').map(Number));
      if (!outer) outer = m;
      stack.push(m);
    } else if (t[0] === '</g>') stack.pop();
    else {
      const m = stack[stack.length - 1];
      if (t[2] === 'F') parts.push(fillPath(t[4], m));
      else {
        const w = +t[3].match(/\{([\d.]+)\|/)[1];
        const cap = /stroke-linecap="round"/.test(t[3]) ? 'round' : 'butt';
        parts.push(strokePath(t[4], m, w * matrixScale(m), cap));
      }
    }
  }
  const [cx, cy] = apply(outer, U.wheel.cx, U.wheel.cy);
  const [hx, hy] = apply(base, ...U.hub);
  return {
    ink: union(...parts),
    disc: [circle(cx, cy, U.wheel.r * matrixScale(outer))],
    hub: [hx, hy],
    wheelR: 349.1 * s,
    w: (U.box[2] - U.box[0]) * s,
  };
}

/* What a unicycle drawn over other ink leaves of it: a paper cut of width
 * `cut` around the unicycle and its wheel, the wheel opaque. */
const cutOut = (under, uni, cut) =>
  difference(under, offset(union(uni.ink, uni.disc), cut));

/* uniWord (path B, round 3): `word` on the baseline y = 0, the unicycle
 * over its first letter. */
function uniWord(word, o) {
  const { font, Hc } = o;
  const size = sizeFor(Hc, 'R', font);
  const ls = o.ls * Hc;
  const R = measure(word[0], font);
  const line = letters(word, font, size, 0, 0, ls);
  const firstR = (R.left + R.ink) * size;
  const U = asset().uni.box;
  const uh = ((1 + o.drop + 0.05) / 0.77) * Hc; // saddle bottom at 0.77
  const uw = ((U[2] - U[0]) * uh) / (U[3] - U[1]);
  const wheelR = (749.6 - U[0]) / (U[2] - U[0]);
  // o.uniShift: the unicycle moved right (left if < 0), in logo units.
  const uLeft =
    line.inkL +
    o.wheelOverlap * (firstR - line.inkL) -
    wheelR * uw +
    (o.uniShift || 0);
  const uBase = o.drop * Hc;
  return {
    letters: line.shape,
    uni: unicycle(uLeft, uBase, uh),
    size,
    inkL: line.inkL,
    inkR: line.inkR,
  };
}

/* The two lines of B71 without the unicycle: ROULE as in M44, TA BILLE in
 * Exo 2 Black at a third of the height, from the R's left to the E's right. */
function b71Lines() {
  const w = uniWord('ROULE', M44);
  const h2 = M44.Hc / 3;
  const size2 = sizeFor(h2, 'T', 'exo');
  const y2 = 0.08 * M44.Hc + h2;
  return {
    w,
    line2: spreadLine('TA BILLE', 'exo', size2, w.inkL, w.inkR, y2),
  };
}

/* The original skyline (skyline.originale.svg, its own unicycle in the
 * right half), the halves connected: the right half slides left until its
 * ground line meets the left half's, and a strip of ground line covers the
 * joint. x: left edge, y: bottom of the ground line, w: total width.
 * Returns the ink and the paper backing the buildings (the outline swept
 * down to the ground line) and the wheel. */
function skyOriginal(x, y, w) {
  const O = asset().skyO;
  const join = 30; // overlap of the ground lines, asset units
  const dx = O.leftEnd - O.rightStart + join;
  const k = w / (O.box[2] + dx - O.box[0]);
  const [gt, gb] = O.ground;
  const top = O.box[1];
  const base = O.box[3];
  const M = mul(mul(translate(x, y), scale(k)), translate(-O.box[0], -base));
  const MR = mul(M, translate(dx, 0));
  const box = (m, x0, y0, x1, y1) => {
    const [a, b] = apply(m, x0, y0);
    const [c, d] = apply(m, x1, y1);
    return [rect(a, b, c - a, d - b)];
  };
  const left = intersection(
    fillPath(O.d, M),
    box(M, O.box[0] - 10, top - 10, O.split, base + 10),
  );
  const right = intersection(
    fillPath(O.d, MR),
    box(MR, O.split, top - 10, O.box[2] + 10, base + 10),
  );
  const strip = box(M, O.leftEnd - join, gt, O.rightStart + dx + join, gb);
  // Paper under the buildings: each half swept downwards, kept above the
  // bottom of the ground line, within the half's backing range.
  const sweep = (shape, m, [a, e]) => {
    const L = Math.round((base - top) * k * SCALE);
    const pattern = [
      { X: 0, Y: 0 },
      { X: 1, Y: 0 },
      { X: 1, Y: L },
      { X: 0, Y: L },
    ];
    const swept = union(ClipperLib.Clipper.MinkowskiSum(pattern, shape, true));
    return intersection(swept, box(m, a, top, e, gb));
  };
  const [wx, wy] = apply(MR, O.wheel.cx, O.wheel.cy);
  const wheel = intersection(
    [circle(wx, wy, O.wheel.r * k)],
    box(MR, O.split, top, O.box[2], gb),
  );
  return {
    ink: union(left, right, strip),
    back: union(
      sweep(left, M, O.backs[0]),
      sweep(right, MR, O.backs[1]),
      wheel,
    ),
    h: (base - top) * k,
  };
}

/* ---------- the logos ---------- */

/* M44: RTB with the unicycle over the R. block: the letters' convex
 * hull, for a blocky halo (see svg). o.openB: the block stops at the
 * deepest point of the dent on the right of the B (between its bowls), so
 * the halo follows the B there. */
function m44(o = {}) {
  const w = uniWord('RTB', { ...M44, ...o });
  let block = hull(w.letters);
  if (o.openB)
    block = leftOf(block, rightDent(w.letters, -0.75 * M44.Hc, -0.25 * M44.Hc));
  return {
    ink: union(cutOut(w.letters, w.uni, M44.outline * M44.Hc), w.uni.ink),
    block,
  };
}

/* B71: ROULE as in M44, TA BILLE in Exo 2 Black at a third of the height;
 * TA starts where the wheel crosses the top of line 2, pushed right by a
 * fifth of the line's height, and TA BILLE is spaced to end under the E. */
function b71(o2 = {}) {
  const o = { ...M44, ...o2 };
  const w = uniWord('ROULE', o);
  const h2 = o.Hc / 3;
  const size2 = sizeFor(h2, 'T', 'exo');
  const yTop = 0.08 * o.Hc;
  const y2 = yTop + h2;
  const [hx, hy] = w.uni.hub;
  const rw = w.uni.wheelR;
  const dy = Math.min(rw, Math.abs(yTop - hy));
  // TA starts from where the wheel would be without o.uniShift: moving
  // the unicycle leaves TA BILLE where it is.
  const a = hx - (o.uniShift || 0) + Math.sqrt(rw * rw - dy * dy) + 0.2 * h2;
  const line2 = spreadLine('TA BILLE', 'exo', size2, a, w.inkR, y2);
  const cut = o.outline * o.Hc;
  // For a halo on a plate: a rectangle around ROULE and TA BILLE, its
  // sides flush with the halo of the leftmost letter (the T, which starts
  // left of the R) and of the E (right), from the top of ROULE's halo to
  // under TA BILLE. TA BILLE is not grown on
  // its own (the plate stands for its halo); ROULE and the unicycle are.
  const [lx0, ly0] = bounds(union(w.letters, line2));
  const y1 = bounds(line2)[3] + HALO;
  const plate = {
    ink: union(cutOut(w.letters, w.uni, cut), w.uni.ink),
    block: [],
    shape: [
      rect(lx0 - HALO, ly0 - HALO, w.inkR - lx0 + 2 * HALO, y1 - ly0 + HALO),
    ],
  };
  return {
    ink: union(cutOut(union(w.letters, line2), w.uni, cut), w.uni.ink),
    plate,
  };
}

/* B106: B71's two lines (TA under the R) under the original skyline,
 * connected, centred, 85% of the width of ROULE, 12% of the letter height
 * above it. */
function b106(share = 0.85, skyGap = 0.12, o = {}) {
  const { w, line2 } = b71Lines();
  const W = w.inkR - w.inkL;
  const sw = share * W;
  const sky = skyOriginal(w.inkL + (W - sw) / 2, -M44.Hc - skyGap * M44.Hc, sw);
  // For a halo with line 2 on a plate: the E of ROULE as a block (its
  // notches filled), and the plate, from the baseline of line 1 to under
  // line 2, its sides flush with the halo of the R and of the E.
  const eW = measure('E', M44.font).ink * w.size;
  const block = hull(rightOf(w.letters, w.inkR - eW - 0.5));
  const y1 = bounds(line2)[3] + HALO;
  // o.squareTop: the halo's top left corner (at the R) and top right corner
  // (at the E) are square, not round.
  const Hc = M44.Hc;
  const corner = (x) => rect(x - HALO, -Hc - HALO, 2 * HALO, 2 * HALO);
  const plate = {
    top: 0,
    block,
    shape: union(
      [rect(w.inkL - HALO, 0, W + 2 * HALO, y1)],
      o.squareTop ? [corner(w.inkL), corner(w.inkR)] : [],
    ),
  };
  return {
    ink: union(w.letters, line2, sky.ink),
    back: sky.back,
    block,
    plate,
    feet: -Hc - HALO, // the top of ROULE's halo, under the skyline's
  };
}

/* B107: the unicycle is the O of ROULE (Big Shoulders Display Black), the
 * R over the wheel with a paper cut, TA BILLE in Exo 2 Black at a third of
 * the height underneath, from the R's left to the E's right. */
function b107(o = {}) {
  const Hc = 60;
  const font = 'bigshoulders';
  const ratio = 1 / 3;
  const gap2 = 0.08;
  const uOverlap = 0.04;
  const rOverlap = 0.2;
  const saddleGap = 0.05;
  const cut = 0.03 * Hc;
  const size = sizeFor(Hc, 'R', font);
  const R = measure('R', font);
  const rShape = glyph('R', font, 0, 0, size);
  const inkL = R.left * size;
  const U = asset().uni.box;
  const uBase = 0.015 * Hc;
  const uh = (Hc * (1 + saddleGap) + uBase) / 0.77; // saddle bottom at 0.77
  const d = (uh * 2 * 349.1) / (U[3] - U[1]); // wheel diameter
  const wx = (R.left + R.ink) * size - rOverlap * d; // wheel left
  const uni = unicycle(wx, uBase, uh);
  const Um = measure('U', font);
  const ule = letters(
    'ULE',
    font,
    size,
    wx + d - uOverlap * d - Um.left * size,
    0,
  );
  const h2 = ratio * Hc;
  const size2 = sizeFor(h2, 'T', 'exo');
  const y2 = gap2 * Hc + h2;
  const l2 = spreadLetters('TA BILLE', 'exo', size2, inkL, ule.inkR, y2);
  const line2 = l2.shape;
  const behind = union(cutOut(union(ule.shape, line2), uni, cut), uni.ink);
  // The R in front: its outline grown by the cut (counter included) is
  // taken out of what lies behind it.
  // The blocks, for a blocky halo: U, L and E as one (but for the U's own
  // opening, and the E's notches); T and A as one; a strip along the
  // bottoms of B, I, L, L and E.
  const [U1] = ule.parts;
  const opening = difference(hull(U1.shape), U1.shape);
  const ta = union(...l2.parts.slice(0, 2).map((p) => p.shape));
  // The T's stem: its leftmost ink just above the baseline.
  const stem = bounds(
    intersection(l2.parts[0].shape, [rect(-1e3, y2 - 2, 2e3, 1)]),
  )[0];
  const bille = union(...l2.parts.slice(2).map((p) => p.shape));
  // o.closeE: the block also covers the E's notches.
  const block1 = o.closeE
    ? difference(hull(ule.shape), opening)
    : leftOf(
        difference(hull(ule.shape), opening),
        rightDent(ule.shape, -0.85 * Hc, -0.15 * Hc),
      );
  const block = union(
    block1,
    rightOf(hull(ta), stem),
    hull(intersection(bille, [rect(-1e3, y2 - 4, 2e3, 10)])),
  );
  // The plate, for a halo with line 2 on a rectangle: from the baseline of
  // line 1 to under line 2, its sides flush with the halo of the R (left)
  // and of the E of ROULE (right); a piece is taken out under the left arm
  // of the T, as its own halo would leave it.
  const T = l2.parts[0].shape;
  const armBottom = bounds(
    intersection(T, [rect(-1e3, -1e3, 1e3 + stem, 2e3)]),
  )[3];
  const x0 = inkL - HALO;
  const x1 = ule.inkR + HALO;
  const y1 = bounds(line2)[3] + HALO;
  const plate = {
    top: gap2 * Hc, // ink above this is grown as usual
    block: block1,
    // o.fullPlate: nothing taken out under the T.
    shape: o.fullPlate
      ? [rect(x0, 0, x1 - x0, y1)]
      : difference(
          [rect(x0, 0, x1 - x0, y1)],
          [rect(x0 - 1, armBottom + HALO, stem - HALO - x0 + 1, y1)],
        ),
  };
  return {
    ink: union(difference(behind, offset(filled(rShape), cut)), rShape),
    block,
    plate,
  };
}

/* Each version, built from its own definition. Never edit a version once
 * its file is committed: add a new one.
 * centred: the logo is centred on (0, 0), its viewBox running from
 * (-W/2, -H/2); the first versions (.2) start at (0, 0).
 * fit: the logo is scaled so its longer side is this long (the halo
 * included); by default 1 logo unit is 1 (letters 60 high). */
const centred = (make) => ({ make, centred: true });
const fit1000 = (make) => ({ make, centred: true, fit: 1000 });
const VERSIONS = {
  'S00.2': m44,
  'S01.2': b71,
  'S02.2': () => b106(),
  'S03.2': b107,
  // As .2, centred on (0, 0).
  'S00.3': centred(m44),
  'S01.3': centred(b71),
  'S02.3': centred(() => b106()),
  'S03.3': centred(b107),
  // As .3, scaled to fit a 1000 × 1000 box: the longer side is 1000.
  'S00.4': fit1000(m44),
  'S01.4': fit1000(b71),
  'S02.4': fit1000(() => b106()),
  'S03.4': fit1000(b107),
  // S00.4 with a blocky halo: the letters' block (no holes or dents
  // between or inside R, T and B: straight bottoms, a straight right side
  // on the B), and the dents along the unicycle filled (saddle and T,
  // bottom of the wheel and R).
  'S00.5': { ...fit1000(m44), halo: { block: true, close: 8 } },
  // S00.4 with a blocky halo, angles kept: sharp corners, the letters'
  // block, the dents along the unicycle (saddle and T, bottom of the
  // wheel and R) filled with straight lines.
  'S00.6': {
    ...fit1000(m44),
    halo: { block: true, miter: true, bevel: 6 },
  },
  // S00.6 without the bevels: the block's top and bottom edges run straight
  // on, right to left, until they meet the saddle's and the wheel's halo.
  'S00.7': { ...fit1000(m44), halo: { block: true, miter: true } },
  // S00.7 with the unicycle 2 units to the left: its cut no longer chips
  // the top left corner of the R (it clears it from 1.5 units on).
  'S00.8': {
    ...fit1000(() => m44({ uniShift: -2 })),
    halo: { block: true, miter: true },
  },
  // S01.4 with the unicycle 2 units to the left, as in S00.8: its cut no
  // longer chips the top left corner of the R. TA BILLE stays put.
  'S01.5': fit1000(() => b71({ uniShift: -2 })),
  // S01.5 on a plate, as S02: a rectangle around ROULE and TA BILLE, sharp
  // corners top right, bottom right and bottom left.
  'S01.6': { ...fit1000(() => b71({ uniShift: -2 })), halo: { plate: true } },
  // S00.8 with the dent on the right of the B (between its bowls) back.
  'S00.9': {
    ...fit1000(() => m44({ uniShift: -2, openB: true })),
    halo: { block: true, miter: true },
  },
  // S03.4 with a blocky halo, angles kept: sharp corners; U, L and E as one
  // block (the U's opening and the E's notches kept), T and A as one block
  // from the T's stem, a strip along the bottoms of B, I, L, L and E.
  'S03.5': {
    ...fit1000(b107),
    halo: { block: true, miter: true, split: true, tidy: 0.5 },
  },
  // S03.5 with line 2 on a plate: a rectangle flush with the halo of the R
  // and of the E of ROULE, straight under TA BILLE, the space under the
  // T's left arm taken out.
  'S03.6': {
    ...fit1000(b107),
    halo: { block: true, miter: true, split: true, tidy: 0.5, plate: true },
  },
  // S02.4 with line 2 on a plate (as S03.7) and the E's notches on line 1
  // filled; the rest of the halo as it was (round).
  'S02.5': { ...fit1000(() => b106()), halo: { block: true, plate: true } },
  // S02.5 with square corners at the top left of the R and the top right
  // of the E.
  'S02.6': {
    ...fit1000(() => b106(0.85, 0.12, { squareTop: true })),
    halo: { block: true, plate: true },
  },
  // S02.6 with the skyline's halo dropping straight down to ROULE's at both
  // ends (no notch under its round ends).
  'S02.7': {
    ...fit1000(() => b106(0.85, 0.12, { squareTop: true })),
    halo: { block: true, plate: true, feet: true },
  },
  // S03.6 with the plate whole (the space under the T's left arm filled)
  // and the E's notches on line 1 filled.
  'S03.7': {
    ...fit1000(() => b107({ fullPlate: true, closeE: true })),
    halo: { block: true, miter: true, split: true, tidy: 0.5, plate: true },
  },
};

/* ---------- output ---------- */

/* The halo: the logo grown by HALO, its holes filled. Options:
 * block: it also covers the logo's block (the letters' hull: no dents
 * between or inside them); close: dents narrower than about twice this
 * (logo units) are filled, the halo grown by it then shrunk (rounded);
 * miter: sharp corners (angles kept) instead of round ones;
 * bevel: with block, the dents where the rest of the logo meets the
 * block's top and bottom edges are filled with a straight line, the
 * convex hull of the halo in a square of this half-size at the corner;
 * split: the ink and the block are grown apart; tidy: tiny notches
 * closed; plate: the shape's plate stands for the halo of its bottom part;
 * feet: (round halo only) see feet. */
function haloOf(shape, o = {}) {
  let { ink, back = [], block = [] } = shape;
  // plate: the shape's plate stands for the halo below plate.top; above,
  // the ink and plate.block are grown as usual.
  // (or plate.ink, if given, is grown instead of the ink).
  if (o.plate) {
    ink =
      shape.plate.ink ??
      intersection(ink, [rect(-1e4, -1e4, 2e4, 1e4 + shape.plate.top)]);
    block = shape.plate.block;
  }
  const base = union(ink, back, o.block ? block : []);
  let halo;
  if (!o.miter) {
    const close = o.close || 0;
    halo = filled(offset(offset(base, HALO + close), -close));
    if (o.plate) halo = filled(union(halo, shape.plate.shape));
    return o.feet ? feet(halo, shape.feet) : halo;
  }
  // split: the ink and the block are grown apart, then joined, so the
  // block only ever adds to the halo of the ink.
  halo = o.split
    ? filled(
        union(
          offset(union(ink, back), HALO, 'miter'),
          offset(block, HALO, 'miter'),
        ),
      )
    : filled(offset(base, HALO, 'miter'));
  if (o.bevel && o.block) {
    const [, by0, , by1] = bounds(block);
    const r = o.bevel;
    // Top edge: the corner is where the halo above it ends on the right;
    // bottom edge: where the halo below it ends on the right.
    for (const [y, strip] of [
      [by0 - HALO, rect(-1e4, by0 - HALO - 0.3, 2e4, 0.3)],
      [by1 + HALO, rect(-1e4, by1 + HALO, 2e4, 0.3)],
    ]) {
      const x = bounds(intersection(halo, [strip]))[2];
      const win = rect(x - r, y - r, 2 * r, 2 * r);
      halo = union(halo, hull(intersection(halo, [win])));
    }
  }
  if (o.plate) halo = filled(union(halo, shape.plate.shape));
  // tidy: notches narrower than twice this are filled, angles kept (the
  // halo grown by it then shrunk, with sharp corners).
  if (o.tidy)
    halo = filled(offset(offset(halo, o.tidy, 'miter'), -o.tidy, 'miter'));
  return halo;
}

/* The halo standing on the line y (the top of the halo under it): its
 * part above y drops straight down to y from its leftmost and rightmost
 * points, filling the notches its round ends leave there. */
function feet(halo, y) {
  const top = intersection(halo, [rect(-1e4, -1e4, 2e4, 1e4 + y)]);
  const [x0, , x1] = bounds(top);
  const at = (x) =>
    bounds(intersection(top, [rect(x - 0.05, -1e4, 0.1, 2e4)]))[3];
  // From the lowest point at the far left (right) down to y, HALO wide.
  return filled(
    union(halo, [
      rect(x0, at(x0 + 0.05) - 0.5, HALO, y - at(x0 + 0.05) + 0.6),
      rect(x1 - HALO, at(x1 - 0.05) - 0.5, HALO, y - at(x1 - 0.05) + 0.6),
    ]),
  );
}

/* The SVG file: halo (options as for haloOf) and ink, centred or not,
 * scaled to fit a box or not. */
function svg(shape, centre, fit, halo0 = {}) {
  const halo = haloOf(shape, halo0);
  const [x0, y0, x1, y1] = bounds(halo);
  const r = (v) => Math.round(v * 100) / 100;
  const k = fit ? fit / Math.max(x1 - x0, y1 - y0) : 1;
  const W = r((x1 - x0) * k);
  const H = r((y1 - y0) * k);
  // The shift that puts the halo's box at (0, 0), or its centre there.
  const dx = centre ? -(x0 + x1) / 2 : -x0;
  const dy = centre ? -(y0 + y1) / 2 : -y0;
  const vb = centre ? `${-W / 2} ${-H / 2} ${W} ${H}` : `0 0 ${W} ${H}`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${W}" height="${H}">\n` +
    `<title>Roule Ta Bille</title>\n` +
    `<path class="halo" fill="var(--logo-halo, #fff)" fill-rule="evenodd" d="${pathData(halo, dx, dy, 0.01, k)}"/>\n` +
    `<path class="ink" fill="currentColor" fill-rule="evenodd" d="${pathData(union(shape.ink), dx, dy, 0.01, k)}"/>\n` +
    `</svg>\n`
  );
}

/* Builds the versions asked for (see the top of the file), then svgs.js. */
function main(args) {
  const out = new URL('./svg/', import.meta.url);
  mkdirSync(out, { recursive: true });
  const all = args.includes('--all');
  const asked = args.filter((a) => !a.startsWith('--'));
  for (const id of asked)
    if (!VERSIONS[id]) throw new Error(`no version "${id}" in build.mjs`);
  for (const [id, v] of Object.entries(VERSIONS)) {
    const file = new URL(`${id}.svg`, out);
    const wanted =
      all || asked.includes(id) || (!asked.length && !existsSync(file));
    if (!wanted) continue;
    writeFileSync(
      file,
      v.make ? svg(v.make(), v.centred, v.fit, v.halo) : svg(v()),
    );
    console.log(`built svg/${id}.svg`);
  }
  // The page inlines the files (to recolour them, and to work from file://):
  // svgs.js bundles every file in svg/, as it is on disk.
  const bundle = {};
  for (const f of readdirSync(out)
    .filter((f) => f.endsWith('.svg'))
    .sort()) {
    const text = readFileSync(new URL(f, out), 'utf8');
    const vb = text
      .match(/viewBox="([^"]+)"/)[1]
      .split(' ')
      .map(Number);
    const d = (cls) =>
      text.match(new RegExp(`class="${cls}"[^>]* d="([^"]*)"`))[1];
    // vb: x, y, width, height of the file's viewBox.
    bundle[f.slice(0, -4)] = { vb, halo: d('halo'), ink: d('ink') };
  }
  writeFileSync(
    new URL('./svgs.js', import.meta.url),
    `/* Generated by build.mjs from svg/*.svg: do not edit. */\nwindow.RTB_SVGS = ${JSON.stringify(bundle)};\n`,
  );
}

// Run from the command line; imported (to try things out), only exports.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main(process.argv.slice(2));

export { m44, b71, b106, b107, svg, VERSIONS };
