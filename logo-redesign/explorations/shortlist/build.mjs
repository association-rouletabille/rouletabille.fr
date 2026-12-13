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
  let first = null;
  let inkR = x;
  for (const ch of text) {
    const m = measure(ch, font);
    if (m.ink) {
      shapes.push(glyph(ch, font, x, y, size));
      if (first === null) first = x + m.left * size;
      inkR = x + (m.left + m.ink) * size;
    }
    x += m.adv * size + ls;
  }
  return { shape: union(...shapes), inkL: first, inkR, end: x };
}

/* `text` on baseline y with its ink running exactly from a to b: the
 * letter spacing takes up the difference. */
function spreadLine(text, font, size, a, b, y) {
  const ms = [...text].map((ch) => measure(ch, font));
  const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
  const last = ms[ms.length - 1];
  const span = (advs + last.left + last.ink - ms[0].left) * size;
  const ls = (b - a - span) / (ms.length - 1);
  return letters(text, font, size, a - ms[0].left * size, y, ls).shape;
}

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
  const uLeft = line.inkL + o.wheelOverlap * (firstR - line.inkL) - wheelR * uw;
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

/* M44: RTB with the unicycle over the R. */
function m44() {
  const w = uniWord('RTB', M44);
  return {
    ink: union(cutOut(w.letters, w.uni, M44.outline * M44.Hc), w.uni.ink),
  };
}

/* B71: ROULE as in M44, TA BILLE in Exo 2 Black at a third of the height;
 * TA starts where the wheel crosses the top of line 2, pushed right by a
 * fifth of the line's height, and TA BILLE is spaced to end under the E. */
function b71() {
  const o = M44;
  const w = uniWord('ROULE', o);
  const h2 = o.Hc / 3;
  const size2 = sizeFor(h2, 'T', 'exo');
  const yTop = 0.08 * o.Hc;
  const y2 = yTop + h2;
  const [hx, hy] = w.uni.hub;
  const rw = w.uni.wheelR;
  const dy = Math.min(rw, Math.abs(yTop - hy));
  const a = hx + Math.sqrt(rw * rw - dy * dy) + 0.2 * h2;
  const line2 = spreadLine('TA BILLE', 'exo', size2, a, w.inkR, y2);
  return {
    ink: union(
      cutOut(union(w.letters, line2), w.uni, o.outline * o.Hc),
      w.uni.ink,
    ),
  };
}

/* B106: B71's two lines (TA under the R) under the original skyline,
 * connected, centred, 85% of the width of ROULE, 12% of the letter height
 * above it. */
function b106(share = 0.85, skyGap = 0.12) {
  const { w, line2 } = b71Lines();
  const W = w.inkR - w.inkL;
  const sw = share * W;
  const sky = skyOriginal(w.inkL + (W - sw) / 2, -M44.Hc - skyGap * M44.Hc, sw);
  return { ink: union(w.letters, line2, sky.ink), back: sky.back };
}

/* B107: the unicycle is the O of ROULE (Big Shoulders Display Black), the
 * R over the wheel with a paper cut, TA BILLE in Exo 2 Black at a third of
 * the height underneath, from the R's left to the E's right. */
function b107() {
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
  const line2 = spreadLine(
    'TA BILLE',
    'exo',
    size2,
    inkL,
    ule.inkR,
    gap2 * Hc + h2,
  );
  const behind = union(cutOut(union(ule.shape, line2), uni, cut), uni.ink);
  // The R in front: its outline grown by the cut (counter included) is
  // taken out of what lies behind it.
  return {
    ink: union(difference(behind, offset(filled(rShape), cut)), rShape),
  };
}

/* Each version, built from its own definition. Never edit a version once
 * its file is committed: add a new one. */
const VERSIONS = {
  'S00.2': m44,
  'S01.2': b71,
  'S02.2': () => b106(),
  'S03.2': b107,
};

/* ---------- output ---------- */

function svg({ ink, back = [] }) {
  const halo = filled(offset(union(ink, back), HALO));
  const [x0, y0, x1, y1] = bounds(halo);
  const r = (v) => Math.round(v * 100) / 100;
  const W = r(x1 - x0);
  const H = r(y1 - y0);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">\n` +
    `<title>Roule Ta Bille</title>\n` +
    `<path class="halo" fill="var(--logo-halo, #fff)" fill-rule="evenodd" d="${pathData(halo, -x0, -y0)}"/>\n` +
    `<path class="ink" fill="currentColor" fill-rule="evenodd" d="${pathData(union(ink), -x0, -y0)}"/>\n` +
    `</svg>\n`
  );
}

const out = new URL('./svg/', import.meta.url);
mkdirSync(out, { recursive: true });
const args = process.argv.slice(2);
const all = args.includes('--all');
const asked = args.filter((a) => !a.startsWith('--'));
for (const id of asked)
  if (!VERSIONS[id]) throw new Error(`no version "${id}" in build.mjs`);
for (const [id, make] of Object.entries(VERSIONS)) {
  const file = new URL(`${id}.svg`, out);
  const wanted =
    all || asked.includes(id) || (!asked.length && !existsSync(file));
  if (!wanted) continue;
  writeFileSync(file, svg(make()));
  console.log(`built svg/${id}.svg`);
}
// The page inlines the files (to recolour them, and to work from file://):
// svgs.js bundles every file in svg/, as it is on disk.
const bundle = {};
for (const f of readdirSync(out)
  .filter((f) => f.endsWith('.svg'))
  .sort()) {
  const text = readFileSync(new URL(f, out), 'utf8');
  const [, w, h] = text.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const d = (cls) =>
    text.match(new RegExp(`class="${cls}"[^>]* d="([^"]*)"`))[1];
  bundle[f.slice(0, -4)] = { vb: [+w, +h], halo: d('halo'), ink: d('ink') };
}
writeFileSync(
  new URL('./svgs.js', import.meta.url),
  `/* Generated by build.mjs from svg/*.svg: do not edit. */\nwindow.RTB_SVGS = ${JSON.stringify(bundle)};\n`,
);
