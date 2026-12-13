/* Geometry for the standalone logo SVGs: fonts, SVG paths and polygon
 * operations, all in logo units (the letters are about 60 units high).
 *
 * Shapes are lists of closed polygons (Clipper paths, integer coordinates
 * at SCALE per unit). Curves are flattened finely enough that no facet
 * shows, even printed large; coordinates are rounded only when the SVG is
 * written. Every operation starts from the shapes given and returns new
 * ones: nothing is read back from a previous SVG. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import opentype from 'opentype.js';
import svgpath from 'svgpath';

const require = createRequire(import.meta.url);
const ClipperLib = require('clipper-lib');
const { Clipper, ClipperOffset, ClipType, PolyType, PolyFillType } = ClipperLib;
const { JoinType, EndType, PolyTree } = ClipperLib;

export const SCALE = 1000; // Clipper units per logo unit
const ARC_TOLERANCE = 0.002 * SCALE; // max error of round joins and caps

/* ---------- fonts ---------- */

const FONT_FILES = {
  bigshoulders:
    '@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff',
  exo: '@fontsource/exo-2/files/exo-2-latin-900-normal.woff',
};
const fonts = new Map();

export function font(key) {
  if (!fonts.has(key)) {
    if (!FONT_FILES[key]) throw new Error(`no font "${key}"`);
    const buf = readFileSync(require.resolve(FONT_FILES[key]));
    fonts.set(
      key,
      opentype.parse(
        buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
      ),
    );
  }
  return fonts.get(key);
}

/* Metrics of one character, in em (as the pages measure them): advance,
 * left edge of the ink, ink width, height above the baseline. */
export function measure(ch, key) {
  const f = font(key);
  const g = f.charToGlyph(ch);
  const b = g.getBoundingBox();
  const empty = b.x1 === 0 && b.x2 === 0 && b.y1 === 0 && b.y2 === 0;
  const u = f.unitsPerEm;
  return {
    adv: g.advanceWidth / u,
    left: empty ? 0 : b.x1 / u,
    ink: empty ? 0 : (b.x2 - b.x1) / u,
    asc: empty ? 0 : b.y2 / u,
  };
}

/* One character as a shape, its baseline origin at (x, y), size in units
 * per em. */
export function glyph(ch, key, x, y, size) {
  const p = font(key).charToGlyph(ch).getPath(x, y, size);
  return union(flatten(p.commands.map(toSegment)));
}

const toSegment = (c) =>
  c.type === 'M'
    ? ['M', c.x, c.y]
    : c.type === 'L'
      ? ['L', c.x, c.y]
      : c.type === 'C'
        ? ['C', c.x1, c.y1, c.x2, c.y2, c.x, c.y]
        : c.type === 'Q'
          ? ['Q', c.x1, c.y1, c.x, c.y]
          : ['Z'];

/* ---------- SVG paths ---------- */

/* Affine matrices [a, b, c, d, e, f], as in SVG. */
export const mul = (m, n) => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
export const translate = (x, y) => [1, 0, 0, 1, x, y];
export const scale = (s) => [s, 0, 0, s, 0, 0];
export const apply = (m, x, y) => [
  m[0] * x + m[2] * y + m[4],
  m[1] * x + m[3] * y + m[5],
];
export const matrixScale = (m) =>
  Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));

/* An SVG path's segments, absolute, arcs turned into curves, transformed
 * by matrix m. */
export function pathSegments(d, m = [1, 0, 0, 1, 0, 0]) {
  const segs = [];
  let cx = 0;
  let cy = 0;
  svgpath(d)
    .abs()
    .unarc()
    .unshort()
    .iterate((s) => {
      const [c] = s;
      const pt = (x, y) => apply(m, x, y);
      if (c === 'M') segs.push(['M', ...pt(s[1], s[2])]);
      else if (c === 'L') segs.push(['L', ...pt(s[1], s[2])]);
      else if (c === 'H') segs.push(['L', ...pt(s[1], cy)]);
      else if (c === 'V') segs.push(['L', ...pt(cx, s[1])]);
      else if (c === 'C')
        segs.push([
          'C',
          ...pt(s[1], s[2]),
          ...pt(s[3], s[4]),
          ...pt(s[5], s[6]),
        ]);
      else if (c === 'Q')
        segs.push(['Q', ...pt(s[1], s[2]), ...pt(s[3], s[4])]);
      else if (c === 'Z' || c === 'z') segs.push(['Z']);
      // Track the untransformed current point for H and V.
      if (c === 'H') cx = s[1];
      else if (c === 'V') cy = s[1];
      else if (c !== 'Z' && c !== 'z') {
        cx = s[s.length - 2];
        cy = s[s.length - 1];
      }
    });
  return segs;
}

/* Segments to polylines ([[x, y], ...] per subpath, in units). Curves are
 * cut into pieces of about a quarter of a unit or less. */
export function polylines(segs) {
  const lines = [];
  let cur = null;
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  const steps = (len) => Math.min(512, Math.max(2, Math.ceil(len * 4)));
  for (const s of segs) {
    if (s[0] === 'M') {
      cur = [[s[1], s[2]]];
      lines.push(cur);
      [x, y, sx, sy] = [s[1], s[2], s[1], s[2]];
    } else if (s[0] === 'L') {
      cur.push([s[1], s[2]]);
      [x, y] = [s[1], s[2]];
    } else if (s[0] === 'C') {
      const [, x1, y1, x2, y2, x3, y3] = s;
      const len =
        Math.hypot(x1 - x, y1 - y) +
        Math.hypot(x2 - x1, y2 - y1) +
        Math.hypot(x3 - x2, y3 - y2);
      const n = steps(len);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const u = 1 - t;
        cur.push([
          u * u * u * x +
            3 * u * u * t * x1 +
            3 * u * t * t * x2 +
            t * t * t * x3,
          u * u * u * y +
            3 * u * u * t * y1 +
            3 * u * t * t * y2 +
            t * t * t * y3,
        ]);
      }
      [x, y] = [x3, y3];
    } else if (s[0] === 'Q') {
      const [, x1, y1, x2, y2] = s;
      const n = steps(
        Math.hypot(x1 - x, y1 - y) + Math.hypot(x2 - x1, y2 - y1),
      );
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const u = 1 - t;
        cur.push([
          u * u * x + 2 * u * t * x1 + t * t * x2,
          u * u * y + 2 * u * t * y1 + t * t * y2,
        ]);
      }
      [x, y] = [x2, y2];
    } else if (s[0] === 'Z') {
      [x, y] = [sx, sy];
    }
  }
  return lines.filter((l) => l.length > 1);
}

const toClipper = (line) =>
  line.map(([x, y]) => ({
    X: Math.round(x * SCALE),
    Y: Math.round(y * SCALE),
  }));

/* Closed polygons from segments (unioned with the non-zero rule, as SVG
 * fills them by default). */
export const flatten = (segs) => polylines(segs).map(toClipper);

/* A filled SVG path, transformed by m. */
export const fillPath = (d, m) => union(flatten(pathSegments(d, m)));

/* A stroked SVG path, transformed by m: width in final units, cap 'butt'
 * or 'round'. */
export function strokePath(d, m, width, cap = 'butt') {
  const co = new ClipperOffset(2, ARC_TOLERANCE);
  co.AddPaths(
    polylines(pathSegments(d, m)).map(toClipper),
    JoinType.jtRound,
    cap === 'round' ? EndType.etOpenRound : EndType.etOpenButt,
  );
  const out = [];
  co.Execute(out, (width / 2) * SCALE);
  return union(out);
}

/* ---------- shapes ---------- */

function run(type, subject, clip = []) {
  const c = new Clipper();
  c.AddPaths(subject, PolyType.ptSubject, true);
  if (clip.length) c.AddPaths(clip, PolyType.ptClip, true);
  const out = [];
  c.Execute(type, out, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
  return out;
}

export const union = (...shapes) => run(ClipType.ctUnion, shapes.flat());
export const difference = (a, b) => run(ClipType.ctDifference, a, b);
export const intersection = (a, b) => run(ClipType.ctIntersection, a, b);

/* The shape grown (or shrunk, d < 0) by d units, with round corners, or
 * with sharp ones (join 'miter': corners kept as angles, very sharp ones
 * cut off at twice d). */
export function offset(shape, d, join = 'round') {
  if (!d) return shape;
  const co = new ClipperOffset(2, ARC_TOLERANCE);
  co.AddPaths(
    union(shape),
    join === 'miter' ? JoinType.jtMiter : JoinType.jtRound,
    EndType.etClosedPolygon,
  );
  const out = [];
  co.Execute(out, d * SCALE);
  return out;
}

/* The shape with every hole filled: its outer contours only. */
export function filled(shape) {
  const c = new Clipper();
  c.AddPaths(shape, PolyType.ptSubject, true);
  const tree = new PolyTree();
  c.Execute(
    ClipType.ctUnion,
    tree,
    PolyFillType.pftNonZero,
    PolyFillType.pftNonZero,
  );
  return tree.Childs().map((n) => n.Contour());
}

export const rect = (x, y, w, h) =>
  toClipper([
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ]);

export function circle(cx, cy, r) {
  const n = Math.max(64, Math.ceil(r * 8));
  return toClipper(
    Array.from({ length: n }, (_, i) => [
      cx + r * Math.cos((2 * Math.PI * i) / n),
      cy + r * Math.sin((2 * Math.PI * i) / n),
    ]),
  );
}

export const transformShape = (shape, m) =>
  shape.map((p) =>
    p.map(({ X, Y }) => {
      const [x, y] = apply(m, X / SCALE, Y / SCALE);
      return { X: Math.round(x * SCALE), Y: Math.round(y * SCALE) };
    }),
  );

export function bounds(shape) {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const p of shape)
    for (const { X, Y } of p) {
      x0 = Math.min(x0, X);
      y0 = Math.min(y0, Y);
      x1 = Math.max(x1, X);
      y1 = Math.max(y1, Y);
    }
  return [x0 / SCALE, y0 / SCALE, x1 / SCALE, y1 / SCALE];
}

/* Douglas-Peucker on a closed polygon: drops the points that stray less
 * than tol from the line through their neighbours that are kept. */
function simplify(pts, tol) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length);
  const dist = ([px, py], [ax, ay], [bx, by]) => {
    const dx = bx - ax;
    const dy = by - ay;
    const l = Math.hypot(dx, dy);
    return l
      ? Math.abs(dx * (ay - py) - dy * (ax - px)) / l
      : Math.hypot(px - ax, py - ay);
  };
  // Split the ring at its first point and the point farthest from it.
  let far = 0;
  let best = -1;
  pts.forEach((p, i) => {
    const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]);
    if (d > best) [best, far] = [d, i];
  });
  const stack = [
    [0, far],
    [far, pts.length],
  ];
  keep[0] = keep[far] = 1;
  while (stack.length) {
    const [a, b] = stack.pop();
    const pb = pts[b % pts.length];
    let m = -1;
    let dm = tol;
    for (let i = a + 1; i < b; i++) {
      const d = dist(pts[i], pts[a], pb);
      if (d > dm) [dm, m] = [d, i];
    }
    if (m >= 0) {
      keep[m] = 1;
      stack.push([a, m], [m, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

/* SVG path data, shifted by (dx, dy) then scaled by k: each polygon
 * simplified within tol logo units (far below what shows), coordinates
 * rounded to 2 decimals. */
export function pathData(shape, dx = 0, dy = 0, tol = 0.01, k = 1) {
  const r = (v) => Math.round(v * 100) / 100;
  return shape
    .map((p) => {
      const pts = [];
      for (const q of simplify(
        p.map(({ X, Y }) => [X / SCALE + dx, Y / SCALE + dy]),
        tol,
      )) {
        const s = [r(q[0] * k), r(q[1] * k)];
        const last = pts[pts.length - 1];
        if (last && last[0] === s[0] && last[1] === s[1]) continue;
        pts.push(s);
      }
      if (pts.length < 3) return '';
      return `M${pts.map(([x, y]) => `${x} ${y}`).join('L')}Z`;
    })
    .join('');
}

/* ---------- the fixed assets (shared/assets.js) ---------- */

let assets = null;
export function asset() {
  if (!assets) {
    const ctx = { window: {} };
    vm.runInNewContext(
      readFileSync(new URL('../shared/assets.js', import.meta.url), 'utf8'),
      ctx,
    );
    assets = ctx.window.RTB_ASSETS;
  }
  return assets;
}

/* The convex hull of a shape: one polygon around all its points. */
export function hull(shape) {
  const pts = shape
    .flat()
    .map(({ X, Y }) => [X, Y])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const h = [];
    for (const p of list) {
      while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], p) <= 0)
        h.pop();
      h.push(p);
    }
    h.pop();
    return h;
  };
  const ring = [...half(pts), ...half([...pts].reverse())];
  return [ring.map(([X, Y]) => ({ X, Y }))];
}
