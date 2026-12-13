/* Logo explorations: shared drawing helpers and page renderer.
 *
 * Options are declared with RTB.define({...}) in path-a.js / path-b.js and
 * rendered by RTB.render('A' | 'B'). Every logo is drawn centred on (0, 0)
 * in a viewBox of [w, h] (from -w/2,-h/2 to w/2,h/2).
 *
 * Colours: shapes only use the classes of style.css
 *   i  = ink fill          is  = ink stroke
 *   p  = paper fill        ps  = paper stroke
 *   g1 = dark shade fill   g1s = dark shade stroke
 *   g2 = light shade fill  g2s = light shade stroke
 * Gaps and holes are drawn in paper (p), never left transparent, so the
 * logo is opaque.
 */
(function () {
  'use strict';

  const r2 = (n) => Math.round(n * 100) / 100;
  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const rad = (deg) => (deg * Math.PI) / 180;
  const strokeOf = (cls) =>
    ({ i: 'is', p: 'ps', g1: 'g1s', g2: 'g2s' })[cls] || cls;

  /* Fonts used by the options (loaded by the pages from Google Fonts). */
  const FONTS = {
    russo: "'Russo One', sans-serif",
    rubikmono: "'Rubik Mono One', sans-serif",
    bungee: "'Bungee', sans-serif",
    krona: "'Krona One', sans-serif",
    michroma: "'Michroma', sans-serif",
    audiowide: "'Audiowide', sans-serif",
    oxanium: "'Oxanium', sans-serif",
    chakra: "'Chakra Petch', sans-serif",
    goldman: "'Goldman', sans-serif",
    archivo: "'Archivo Black', sans-serif",
    orbitron: "'Orbitron', sans-serif",
    montserrat: "'Montserrat', sans-serif",
    poppins: "'Poppins', sans-serif",
    nunito: "'Nunito', sans-serif",
    fredoka: "'Fredoka', sans-serif",
    baloo: "'Baloo 2', sans-serif",
    anton: "'Anton', sans-serif",
    bebas: "'Bebas Neue', sans-serif",
    oswald: "'Oswald', sans-serif",
    robotoslab: "'Roboto Slab', serif",
    alfaslab: "'Alfa Slab One', serif",
    spacemono: "'Space Mono', monospace",
    jetbrains: "'JetBrains Mono', monospace",
    marker: "'Permanent Marker', cursive",
    bangers: "'Bangers', cursive",
    blackops: "'Black Ops One', sans-serif",
    shrikhand: "'Shrikhand', cursive",
    monoton: "'Monoton', cursive",
    syne: "'Syne', sans-serif",
    unbounded: "'Unbounded', sans-serif",
    bigshoulders: "'Big Shoulders Display', sans-serif",
    climate: "'Climate Crisis', sans-serif",
    stardos: "'Stardos Stencil', serif",
    saira: "'Saira Stencil One', sans-serif",
    righteous: "'Righteous', sans-serif",
    lilita: "'Lilita One', sans-serif",
    titan: "'Titan One', sans-serif",
    rye: "'Rye', serif",
    pressstart: "'Press Start 2P', monospace",
    silkscreen: "'Silkscreen', monospace",
    dmserif: "'DM Serif Display', serif",
    playfair: "'Playfair Display', serif",
    // Round 2 additions.
    archivox: "'Archivo', sans-serif", // use with extra: font-stretch
    barlowc: "'Barlow Condensed', sans-serif",
    spartan: "'League Spartan', sans-serif",
    outfit: "'Outfit', sans-serif",
    teko: "'Teko', sans-serif",
    exo: "'Exo 2', sans-serif",
    rubik: "'Rubik', sans-serif",
    sora: "'Sora', sans-serif",
    bricolage: "'Bricolage Grotesque', sans-serif",
    pacifico: "'Pacifico', cursive",
    kaushan: "'Kaushan Script', cursive",
    caveatbrush: "'Caveat Brush', cursive",
    zetta: "'Lexend Zetta', sans-serif",
    syncopate: "'Syncopate', sans-serif",
    dela: "'Dela Gothic One', sans-serif",
    leaguegothic: "'League Gothic', sans-serif",
    antonio: "'Antonio', sans-serif",
    sofiaxc: "'Sofia Sans Extra Condensed', sans-serif",
    sairaxc: "'Saira Extra Condensed', sans-serif",
    sixcaps: "'Six Caps', sans-serif",
    alumni: "'Alumni Sans', sans-serif",
  };

  function makeDraw(prefix) {
    let n = 0;
    const uid = (k = 'x') => `${prefix}-${k}-${++n}`;

    const D = {
      uid,
      F: FONTS,
      measure: (...a) => measure(...a),

      /* ---------- primitives ---------- */
      rect(x, y, w, h, cls = 'i', rx = 0, extra = '') {
        return `<rect class="${cls}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${r2(rx)}" ${extra}/>`;
      },
      circle(cx, cy, r, cls = 'i', extra = '') {
        return `<circle class="${cls}" cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" ${extra}/>`;
      },
      ring(cx, cy, r, w, cls = 'i', fill = null) {
        const f = fill ? D.circle(cx, cy, r, fill) : '';
        return (
          f +
          `<circle class="${strokeOf(cls)}" cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r - w / 2)}" stroke-width="${r2(w)}"/>`
        );
      },
      line(x1, y1, x2, y2, w, cls = 'i', cap = 'round') {
        return `<line class="${strokeOf(cls)}" x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke-width="${r2(w)}" stroke-linecap="${cap}"/>`;
      },
      path(d, cls = 'i', extra = '') {
        return `<path class="${cls}" d="${d}" ${extra}/>`;
      },
      spath(d, w, cls = 'i', extra = '') {
        return `<path class="${strokeOf(cls)}" d="${d}" stroke-width="${r2(w)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
      },
      poly(pts, cls = 'i') {
        return `<polygon class="${cls}" points="${pts.map(([x, y]) => `${r2(x)},${r2(y)}`).join(' ')}"/>`;
      },
      g(content, attrs = '') {
        return `<g ${attrs}>${content}</g>`;
      },

      /* ---------- text ----------
       * o: size, font (key of F or a family), weight, cls, anchor,
       *    len (textLength), adjust ('spacing' | 'spacingAndGlyphs'),
       *    ls (letter-spacing), baseline, italic, extra */
      text(x, y, str, o = {}) {
        const font = FONTS[o.font] || o.font || FONTS.archivo;
        const attrs = [
          `class="${o.cls || 'i'}"`,
          `x="${r2(x)}"`,
          `y="${r2(y)}"`,
          `font-family="${font}"`,
          `font-size="${r2(o.size || 20)}"`,
          `font-weight="${o.weight || 400}"`,
          `text-anchor="${o.anchor || 'middle'}"`,
        ];
        if (o.len)
          attrs.push(
            `textLength="${r2(o.len)}" lengthAdjust="${o.adjust || 'spacingAndGlyphs'}"`,
          );
        if (o.ls) attrs.push(`letter-spacing="${o.ls}"`);
        if (o.baseline) attrs.push(`dominant-baseline="${o.baseline}"`);
        if (o.italic) attrs.push('font-style="italic"');
        if (o.extra) attrs.push(o.extra);
        return `<text ${attrs.join(' ')}>${esc(str)}</text>`;
      },

      /* Text on a circle of radius r centred on (cx, cy), centred on the
       * top (letters outside the baseline) or the bottom (letters inside,
       * upright). o.span (degrees) fits the text to that arc. */
      arcText(cx, cy, r, str, o = {}) {
        const id = uid('arc');
        const top = o.side !== 'bottom';
        const d = top
          ? `M ${r2(cx)} ${r2(cy + r)} A ${r2(r)} ${r2(r)} 0 1 1 ${r2(cx)} ${r2(cy - r)} A ${r2(r)} ${r2(r)} 0 1 1 ${r2(cx)} ${r2(cy + r)}`
          : `M ${r2(cx)} ${r2(cy - r)} A ${r2(r)} ${r2(r)} 0 1 0 ${r2(cx)} ${r2(cy + r)} A ${r2(r)} ${r2(r)} 0 1 0 ${r2(cx)} ${r2(cy - r)}`;
        const font = FONTS[o.font] || o.font || FONTS.archivo;
        // Chrome ignores textLength on textPath: the span is filled by letter
        // spacing, measured once the fonts are loaded (see fitArcs).
        // o.fit 'size' scales the font instead (no extra spacing).
        const fit = o.span
          ? ` data-fit="${id}:${r2(r * rad(o.span))}:${o.fit === 'size' ? 'size' : 'ls'}"`
          : '';
        return (
          `<path id="${id}" d="${d}" fill="none" stroke="none"/>` +
          `<text class="${o.cls || 'i'}" font-family="${font}" font-size="${r2(o.size || 20)}" font-weight="${o.weight || 400}"${o.ls && !o.span ? ` letter-spacing="${o.ls}"` : ''}${o.extra ? ' ' + o.extra : ''}${fit}>` +
          (o.span
            ? `<textPath href="#${id}" startOffset="${r2(Math.PI * r - (r * rad(o.span)) / 2)}" text-anchor="start">${o.parts ? o.parts.map(([s, c]) => (c ? `<tspan class="${c}">${esc(s)}</tspan>` : esc(s))).join('') : esc(str)}</textPath></text>`
            : `<textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(str)}</textPath></text>`)
        );
      },

      /* Top and bottom words filling the band between rIn and rOut, both
       * upright. cap: cap height as a fraction of the font size. */
      ringText(cx, cy, rIn, rOut, top, bottom, o = {}) {
        const cap = o.cap || 0.72;
        const size = (rOut - rIn) / cap;
        let s = '';
        if (top)
          s += D.arcText(cx, cy, rIn, top, {
            ...o,
            size,
            side: 'top',
            span: o.spanTop || o.span,
          });
        if (bottom)
          s += D.arcText(cx, cy, rOut, bottom, {
            ...o,
            size,
            side: 'bottom',
            span: o.spanBottom || o.span,
          });
        return s;
      },

      /* ---------- the unicycle ----------
       * Wheel centred on (cx, cy), outer radius r.
       * o: lean (deg, seat post from vertical, + = saddle to the right),
       *    w (tyre width), post (seat height / r), crank (deg),
       *    cls, fill (wheel interior, default paper), cranks (bool),
       *    spokes (n), saddle (scale), solid (heavier). */
      uni(cx, cy, r, o = {}) {
        const cls = o.cls || 'i';
        const sc = strokeOf(cls);
        const lean = rad(o.lean ?? 18);
        const w = o.w ?? r * (o.solid ? 0.3 : 0.2);
        const post = o.post ?? 1.9;
        const sx = cx + Math.sin(lean) * r * post;
        const sy = cy - Math.cos(lean) * r * post;
        let s = '';
        if (o.fill !== null) s += D.circle(cx, cy, r - w / 2, o.fill || 'p');
        if (o.spokes) {
          for (let k = 0; k < o.spokes; k++) {
            const a = (Math.PI * 2 * k) / o.spokes;
            s += D.line(
              cx,
              cy,
              cx + Math.cos(a) * (r - w),
              cy + Math.sin(a) * (r - w),
              Math.max(w * 0.18, 0.6),
              cls,
              'butt',
            );
          }
        }
        s += `<circle class="${sc}" cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r - w / 2)}" stroke-width="${r2(w)}"/>`;
        s += D.line(cx, cy, sx, sy, w * (o.solid ? 0.95 : 1.1), cls);
        if (o.cranks !== false) {
          const a = rad(o.crank ?? -28);
          const cl = r * 0.5;
          const dx = Math.cos(a) * cl;
          const dy = Math.sin(a) * cl;
          s += D.line(cx - dx, cy - dy, cx + dx, cy + dy, w * 0.8, cls);
          const pl = r * 0.14;
          s += D.line(
            cx - dx - pl,
            cy - dy,
            cx - dx + pl,
            cy - dy,
            w * 0.75,
            cls,
          );
          s += D.line(
            cx + dx - pl,
            cy + dy,
            cx + dx + pl,
            cy + dy,
            w * 0.75,
            cls,
          );
        }
        s += D.circle(cx, cy, w * 0.75, cls);
        const k = r * (o.saddle ?? 1) * (o.solid ? 1.1 : 1);
        s += `<path class="${cls}" transform="translate(${r2(sx)} ${r2(sy)}) rotate(-5)" d="M${r2(-0.5 * k)},${r2(0.03 * k)} Q${r2(-0.55 * k)},${r2(-0.17 * k)} ${r2(-0.3 * k)},${r2(-0.18 * k)} L${r2(0.34 * k)},${r2(-0.12 * k)} Q${r2(0.54 * k)},${r2(-0.08 * k)} ${r2(0.45 * k)},${r2(0.08 * k)} Q0,${r2(0.17 * k)} ${r2(-0.5 * k)},${r2(0.03 * k)}Z"/>`;
        return s;
      },

      /* Saddle top of a unicycle drawn by uni() with the same arguments. */
      uniTop(cx, cy, r, o = {}) {
        const lean = rad(o.lean ?? 18);
        const post = o.post ?? 1.9;
        return [cx + Math.sin(lean) * r * post, cy - Math.cos(lean) * r * post];
      },

      /* ---------- Paris landmarks ----------
       * Base centred on (x, y), height h. o.cls (shape), o.hole (paper by
       * default), o.detail (default true). */
      eiffel(x, y, h, o = {}) {
        const c = o.cls || 'i';
        const X = (u) => r2(x + u * h);
        const Y = (v) => r2(y - v * h);
        let s = D.path(
          `M${X(-0.27)},${Y(0)} Q${X(-0.13)},${Y(0.3)} ${X(-0.075)},${Y(0.55)} L${X(-0.034)},${Y(0.86)} L${X(-0.012)},${Y(0.95)} L${X(0)},${Y(1)} L${X(0.012)},${Y(0.95)} L${X(0.034)},${Y(0.86)} L${X(0.075)},${Y(0.55)} Q${X(0.13)},${Y(0.3)} ${X(0.27)},${Y(0)}Z`,
          c,
        );
        if (o.detail !== false) {
          s += D.rect(x - 0.11 * h, y - 0.575 * h, 0.22 * h, 0.04 * h, c);
          s += D.rect(x - 0.17 * h, y - 0.33 * h, 0.34 * h, 0.045 * h, c);
        }
        if (o.hole !== null)
          s += D.path(
            `M${X(-0.155)},${Y(0)} Q${X(0)},${Y(0.36)} ${X(0.155)},${Y(0)}Z`,
            o.hole || 'p',
          );
        return s;
      },
      arcDeTriomphe(x, y, h, o = {}) {
        const c = o.cls || 'i';
        const W = 1.0 * h;
        let s = D.rect(x - W / 2, y - h * 0.9, W, h * 0.9, c);
        s += D.rect(x - W * 0.55, y - h, W * 1.1, h * 0.12, c);
        if (o.hole !== null) {
          const hole = o.hole || 'p';
          const aw = 0.17 * h;
          s += D.path(
            `M${r2(x - aw)},${r2(y)} L${r2(x - aw)},${r2(y - 0.42 * h)} A${r2(aw)} ${r2(aw)} 0 0 1 ${r2(x + aw)},${r2(y - 0.42 * h)} L${r2(x + aw)},${r2(y)}Z`,
            hole,
          );
          if (o.detail !== false)
            s += D.rect(x - W / 2, y - h * 0.77, W, h * 0.035, hole);
        }
        return s;
      },
      louvre(x, y, h, o = {}) {
        const c = o.cls || 'i';
        let s = D.poly(
          [
            [x - 0.78 * h, y],
            [x, y - h],
            [x + 0.78 * h, y],
          ],
          c,
        );
        if (o.detail !== false && o.hole !== null) {
          const hole = o.hole || 'p';
          const t = Math.max(h * 0.035, 0.5);
          for (const v of [0.34, 0.67]) {
            const hw = 0.78 * h * (1 - v);
            s += D.line(
              x - hw + t,
              y - v * h,
              x + hw - t,
              y - v * h,
              t,
              hole,
              'butt',
            );
          }
          s += D.line(x, y - h + t * 3, x, y, t, hole, 'butt');
          s += D.line(x - 0.39 * h, y, x, y - h + t * 3, t, hole, 'butt');
          s += D.line(x + 0.39 * h, y, x, y - h + t * 3, t, hole, 'butt');
        }
        return s;
      },
      sacreCoeur(x, y, h, o = {}) {
        const c = o.cls || 'i';
        const X = (u) => r2(x + u * h);
        const Y = (v) => r2(y - v * h);
        const dome = (cx, base, rw, top) =>
          D.path(
            `M${X(cx - rw)},${Y(base)} C${X(cx - rw)},${Y(base + (top - base) * 0.75)} ${X(cx - rw * 0.25)},${Y(base + (top - base) * 0.8)} ${X(cx)},${Y(top)} C${X(cx + rw * 0.25)},${Y(base + (top - base) * 0.8)} ${X(cx + rw)},${Y(base + (top - base) * 0.75)} ${X(cx + rw)},${Y(base)}Z`,
            c,
          );
        let s = D.rect(x - 0.62 * h, y - 0.3 * h, 1.24 * h, 0.3 * h, c);
        s += D.rect(x - 0.17 * h, y - 0.52 * h, 0.34 * h, 0.23 * h, c);
        s += dome(0, 0.51, 0.21, 0.88);
        s += D.rect(x - 0.03 * h, y - 0.95 * h, 0.06 * h, 0.09 * h, c);
        s += D.poly(
          [
            [x - 0.03 * h, y - 0.95 * h],
            [x, y - h],
            [x + 0.03 * h, y - 0.95 * h],
          ],
          c,
        );
        for (const side of [-1, 1]) {
          s += D.rect(
            x + side * 0.4 * h - 0.08 * h,
            y - 0.42 * h,
            0.16 * h,
            0.13 * h,
            c,
          );
          s += dome(side * 0.4, 0.41, 0.1, 0.6);
        }
        if (o.detail !== false && o.hole !== null) {
          const hole = o.hole || 'p';
          for (const u of [-0.45, -0.25, 0.25, 0.45]) {
            s += D.path(
              `M${X(u - 0.04)},${Y(0)} L${X(u - 0.04)},${Y(0.12)} A${r2(0.04 * h)} ${r2(0.04 * h)} 0 0 1 ${X(u + 0.04)},${Y(0.12)} L${X(u + 0.04)},${Y(0)}Z`,
              hole,
            );
          }
        }
        return s;
      },
      notreDame(x, y, h, o = {}) {
        const c = o.cls || 'i';
        let s = '';
        s += D.rect(x - 0.55 * h, y - 0.72 * h, 0.34 * h, 0.72 * h, c);
        s += D.rect(x + 0.21 * h, y - 0.72 * h, 0.34 * h, 0.72 * h, c);
        s += D.rect(x - 0.22 * h, y - 0.55 * h, 0.44 * h, 0.55 * h, c);
        s += D.poly(
          [
            [x - 0.035 * h, y - 0.55 * h],
            [x, y - h],
            [x + 0.035 * h, y - 0.55 * h],
          ],
          c,
        );
        if (o.detail !== false && o.hole !== null) {
          const hole = o.hole || 'p';
          s += D.circle(x, y - 0.38 * h, 0.1 * h, hole);
          s += D.path(
            `M${r2(x - 0.08 * h)},${r2(y)} L${r2(x - 0.08 * h)},${r2(y - 0.12 * h)} A${r2(0.08 * h)} ${r2(0.08 * h)} 0 0 1 ${r2(x + 0.08 * h)},${r2(y - 0.12 * h)} L${r2(x + 0.08 * h)},${r2(y)}Z`,
            hole,
          );
        }
        return s;
      },
      /* A Haussmann building: mansard roof, chimney, windows. */
      haussmann(x, y, w, h, o = {}) {
        const c = o.cls || 'i';
        let s = D.rect(x - w / 2, y - h * 0.78, w, h * 0.78, c);
        s += D.poly(
          [
            [x - w / 2, y - h * 0.78],
            [x - w * 0.4, y - h],
            [x + w * 0.4, y - h],
            [x + w / 2, y - h * 0.78],
          ],
          c,
        );
        s += D.rect(x + w * 0.22, y - h * 1.08, w * 0.08, h * 0.1, c);
        if (o.detail !== false && o.hole !== null) {
          const hole = o.hole || 'p';
          const cols = o.cols || 3;
          const rows = o.rows || 3;
          const cw = w / (cols * 2 + 1);
          for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
              s += D.rect(
                x - w / 2 + cw * (1 + i * 2),
                y - h * 0.72 + j * ((h * 0.62) / rows),
                cw,
                (h * 0.62) / rows - h * 0.06,
                hole,
              );
            }
          }
        }
        return s;
      },
      /* Draw a list of landmarks: [[kind, x, h, opts], ...] on baseline y. */
      skyline(y, items, o = {}) {
        let s = '';
        for (const [kind, x, h, io] of items) {
          const opt = {
            cls: o.cls,
            hole: o.hole,
            detail: o.detail,
            ...(io || {}),
          };
          if (kind === 'eiffel') s += D.eiffel(x, y, h, opt);
          else if (kind === 'arc') s += D.arcDeTriomphe(x, y, h, opt);
          else if (kind === 'louvre') s += D.louvre(x, y, h, opt);
          else if (kind === 'sacre') s += D.sacreCoeur(x, y, h, opt);
          else if (kind === 'notre') s += D.notreDame(x, y, h, opt);
          else if (kind === 'house')
            s += D.haussmann(x, y, (io && io.w) || h * 0.8, h, opt);
        }
        return s;
      },

      /* A marble ("bille"): disc with a swirl and a highlight. */
      marble(cx, cy, r, o = {}) {
        const c = o.cls || 'i';
        const hole = o.hole || 'p';
        let s = D.circle(cx, cy, r, c);
        s += D.spath(
          `M${r2(cx - r * 0.75)},${r2(cy + r * 0.1)} C${r2(cx - r * 0.3)},${r2(cy - r * 0.5)} ${r2(cx + r * 0.25)},${r2(cy + r * 0.55)} ${r2(cx + r * 0.72)},${r2(cy - r * 0.15)}`,
          r * 0.16,
          o.swirl || 'g1',
        );
        s += D.circle(cx - r * 0.38, cy - r * 0.42, r * 0.15, hole);
        return s;
      },

      /* Solid outline around a drawing, in the paper tone (or another
       * class): the drawing is drawn twice, the first copy fattened. Used
       * where a shape overlaps letters, so the logo stays opaque. */
      halo(content, w, cls = 'p') {
        return `<g class="halo-${cls}" style="--hw:${w}">${content}</g>${content}`;
      },

      /* Lay out letters one by one from x (anchor start) on baseline y.
       * Each item is a string (one or more letters, width = n * size * adv)
       * or { w, draw: (x, y, size) => svg } for a drawn letter.
       * o: size, font, weight, cls, adv (advance as a fraction of size),
       * gap. Returns { svg, width }. */
      letters(x, y, items, o = {}) {
        const size = o.size || 40;
        const adv = o.adv || 0.66;
        const gap = o.gap ?? size * 0.06;
        let cx = x;
        let svg = '';
        for (const it of items) {
          if (typeof it === 'string') {
            for (const ch of it) {
              const w =
                (ch === 'I' || ch === 'i' || ch === 'l'
                  ? 0.32
                  : ch === ' '
                    ? 0.3
                    : 1) *
                adv *
                size;
              if (ch !== ' ')
                svg += D.text(cx, y, ch, {
                  ...o,
                  size,
                  anchor: 'start',
                  len: w,
                  adjust: 'spacingAndGlyphs',
                });
              cx += w + gap;
            }
          } else {
            svg += it.draw(cx, y, size);
            cx += it.w * size + gap;
          }
        }
        return { svg, width: cx - x - gap };
      },
      /* Same, centred on x. */
      lettersC(x, y, items, o = {}) {
        const probe = D.letters(0, 0, items, o);
        return D.letters(x - probe.width / 2, y, items, o).svg;
      },

      /* A wave (the Seine, a road) from x0 to x1 around y. */
      wave(x0, x1, y, amp, periods, w, cls = 'i') {
        const step = (x1 - x0) / (periods * 2);
        let d = `M${r2(x0)},${r2(y)}`;
        for (let k = 0; k < periods * 2; k++) {
          const xa = x0 + step * (k + 0.5);
          const xb = x0 + step * (k + 1);
          d += ` Q${r2(xa)},${r2(y + (k % 2 ? amp : -amp))} ${r2(xb)},${r2(y)}`;
        }
        return D.spath(d, w, cls);
      },

      /* ---------- fixed assets (round 2 on) ----------
       * The unicycle and the skyline are drawn from shared/assets.js,
       * unchanged: they may only be moved, rotated and scaled.
       * Both are backed with paper (o.back, default 'p'; null for none) so
       * the logo stays opaque: the wheel is filled, and the area under the
       * skyline outline is filled down to the ground line. */

      /* Unicycle. o: x, y (position of the anchor), h (height) or s (scale),
       * anchor: 'base' (under the wheel, default) | 'hub' | 'c' (centre of
       * the box) | 'bl' | 'br' | 'tl' | 'tr', rot (degrees, around the
       * anchor), cls (stroke and fill shade: i | g1 | g2 | p), back. */
      uniF(o = {}) {
        const A = window.RTB_ASSETS.uni;
        const [x0, y0, x1, y1] = A.box;
        const s = o.s ?? (o.h ? o.h / (y1 - y0) : o.w ? o.w / (x1 - x0) : 0.1);
        const an = {
          base: [A.hub[0], y1],
          hub: A.hub,
          c: [(x0 + x1) / 2, (y0 + y1) / 2],
          bl: [x0, y1],
          br: [x1, y1],
          tl: [x0, y0],
          tr: [x1, y0],
        }[o.anchor || 'base'];
        const cls = o.cls || 'i';
        const back = o.back === undefined ? 'p' : o.back;
        // pad: extra width on each side, in logo units (0 = the drawing).
        const make = (c, pad, bk) => {
          let b = A.body
            .replace(/%S/g, strokeOf(c))
            .replace(/%F/g, c)
            .replace(/\{([\d.]+)\|([\d.]+)\}/g, (m, w, f) =>
              r2(+w + (2 * pad) / (s * f)),
            )
            .replace(/\{seat\|([\d.]+)\}/, (m, f) =>
              pad
                ? `stroke="var(--${{ i: 'ink', p: 'paper', g1: 'g1', g2: 'g2' }[c]})" stroke-width="${r2((2 * pad) / (s * f))}" stroke-linejoin="round"`
                : '',
            );
          if (bk)
            b = b.replace(
              '>',
              `><circle class="${bk}" cx="${A.wheel.cx}" cy="${A.wheel.cy}" r="${r2(A.wheel.r + (pad ? pad / (s * 1.9905) : 0))}"/>`,
            );
          if (pad)
            b = b.replace(/stroke-linecap="butt"/g, 'stroke-linecap="round"');
          return b;
        };
        // o.outline: a paper (o.outlineCls) silhouette of that width under
        // the drawing, to separate it from what it overlaps.
        // o.outlineBack === false: the outline follows the parts only, the wheel
        // stays open (what is behind it shows through).
        let body = o.outline
          ? make(
              o.outlineCls || 'p',
              o.outline,
              o.outlineBack === false ? null : o.outlineCls || 'p',
            )
          : '';
        body += make(cls, 0, back);
        return `<g transform="translate(${r2(o.x || 0)} ${r2(o.y || 0)}) rotate(${r2(o.rot || 0)}) scale(${s}) translate(${r2(-an[0])} ${r2(-an[1])})">${body}</g>`;
      },

      /* Size of the unicycle box, in logo units, for a given height. */
      uniSize(h) {
        const [x0, y0, x1, y1] = window.RTB_ASSETS.uni.box;
        return [((x1 - x0) * h) / (y1 - y0), h];
      },

      /* Skyline. o: parts 'LR' (default) | 'RL' | 'L' | 'R' (L = building,
       * Sacré-Cœur, Eiffel Tower; R = Arc de Triomphe, Louvre pyramid),
       * gap (between the halves, in asset units, default the original 430),
       * bridge (true: the ground line runs across the gap), x, y (anchor
       * point on the ground line's bottom edge), anchor 'bc' (default) |
       * 'bl' | 'br', w (total width) or h (height) or s, rot, cls, back. */
      skyF(o = {}) {
        const A = window.RTB_ASSETS;
        const g = skyGeom(o);
        const cls = o.cls || 'i';
        const back = o.back === undefined ? 'p' : o.back;
        const base = A.ground[1];
        let inner = '';
        let off = 0;
        const ends = [];
        for (const k of g.parts) {
          const P = k === 'L' ? A.skyL : A.skyR;
          const dx = off - P.box[0];
          let s = '';
          if (back)
            s += `<rect class="${back}" x="${P.box[0]}" y="${P.box[1]}" width="${r2(P.box[2] - P.box[0])}" height="${r2(base - P.box[1])}" clip-path="url(#rtb-back-sky${k})"/>`;
          s += `<path class="${cls}" d="${P.d}"/>`;
          inner += `<g transform="translate(${r2(dx)} ${-base})">${s}</g>`;
          ends.push([off, off + P.box[2] - P.box[0]]);
          off += P.box[2] - P.box[0] + g.gap;
        }
        if (o.bridge && ends.length === 2) {
          const [t, b] = A.ground;
          const xa = ends[0][1] - 20;
          const xb = ends[1][0] + 20;
          inner += `<rect class="${o.bridgeCls || cls}" x="${r2(xa)}" y="${r2(t - base)}" width="${r2(xb - xa)}" height="${r2(b - t)}"/>`;
        }
        const ax = { bl: 0, bc: g.w / 2, br: g.w }[o.anchor || 'bc'];
        return `<g transform="translate(${r2(o.x || 0)} ${r2(o.y || 0)}) rotate(${r2(o.rot || 0)}) scale(${g.s}) translate(${r2(-ax)} 0)">${inner}</g>`;
      },

      /* Size of the skyline, in logo units: { w, h, s, ground }. */
      skySize(o = {}) {
        const g = skyGeom(o);
        const [t, b] = window.RTB_ASSETS.ground;
        return { w: g.w * g.s, h: g.h * g.s, s: g.s, ground: (b - t) * g.s };
      },
    };
    return D;
  }

  function skyGeom(o) {
    const A = window.RTB_ASSETS;
    const parts = (o.parts || 'LR').split('');
    const gap = o.gap ?? A.skyR.box[0] - A.skyL.box[2];
    const wOf = (k) =>
      (k === 'L' ? A.skyL : A.skyR).box[2] -
      (k === 'L' ? A.skyL : A.skyR).box[0];
    const w = parts.reduce((a, k) => a + wOf(k), 0) + (parts.length - 1) * gap;
    const base = A.ground[1];
    const h =
      base -
      Math.min(...parts.map((k) => (k === 'L' ? A.skyL : A.skyR).box[1]));
    const s = o.s ?? (o.w ? o.w / w : o.h ? o.h / h : 0.1);
    return { parts, gap, w, h, s };
  }

  /* ---------- page ---------- */
  const options = [];
  const define = (o) => options.push(o);

  const SYMBOLS = new Map();
  // Logos drawn from standalone SVG files (shortlist): they carry their own
  // halo path, shown in place of the halo filter.
  const FILE_SYMBOLS = new Set();
  const HALO = 5; // halo radius of the protected variants, in logo units

  function defsHtml() {
    const halo = (id, color) =>
      `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">` +
      `<feMorphology in="SourceAlpha" operator="dilate" radius="${HALO}" result="d"/>` +
      `<feFlood flood-color="${color}" result="c"/>` +
      `<feComposite in="c" in2="d" operator="in" result="h"/>` +
      `<feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    // Paper backing of the skyline halves: the outline, copied downwards
    // in small steps, covers everything under it (clipped by the caller's
    // rectangle at the ground line).
    const A = window.RTB_ASSETS;
    let back = '';
    if (A) {
      for (const k of ['L', 'R']) {
        const P = A['sky' + k];
        back += `<path id="rtb-sky${k}" d="${P.d}"/>`;
        let copies = '';
        for (let dy = 0; dy <= A.ground[1] - P.box[1]; dy += 8)
          copies += `<use href="#rtb-sky${k}" y="${dy}"/>`;
        back += `<clipPath id="rtb-back-sky${k}" clipPathUnits="userSpaceOnUse">${copies}</clipPath>`;
      }
    }
    return halo('halo-white', '#fff') + halo('halo-black', '#000') + back;
  }

  function inst(symId, vb, cls, o = {}) {
    const [w, h] = vb;
    const size = o.box ? fit(vb, o.box) : null;
    const dims = size ? `width="${r2(size[0])}" height="${r2(size[1])}"` : '';
    const file = FILE_SYMBOLS.has(symId);
    const filter = o.halo && !file ? ` filter="url(#halo-${o.halo})"` : '';
    const pad = o.halo && !file ? HALO + 1 : 0;
    if (file && o.halo) cls += ` show-halo-${o.halo}`;
    // Content is inlined (not <use>): Chrome would resolve the colour
    // variables in the context of the original, where they are unset.
    // Ids are dropped; textPath references resolve to the hidden copy.
    const content = SYMBOLS.get(symId).replace(/ id="[^"]+"/g, '');
    return `<svg class="logo ${cls}" viewBox="${r2(-w / 2 - pad)} ${r2(-h / 2 - pad)} ${r2(w + pad * 2)} ${r2(h + pad * 2)}" ${dims} role="img"><g${filter}>${content}</g></svg>`;
  }

  function fit([w, h], [bw, bh]) {
    const s = Math.min(bw / w, bh / h);
    return [w * s, h * s];
  }

  function latestVotes(all) {
    const map = new Map();
    for (const v of all) map.set(`${v.option.toUpperCase()}|${v.voter}`, v);
    return [...map.values()];
  }

  function avg(list) {
    return list.length ? list.reduce((a, b) => a + b, 0) / list.length : null;
  }

  /* Option identifiers (A12, B07.2, M44) become links to their card, on
   * their own page: path-a.html, path-b.html, simplified.html or
   * shortlist.html. */
  const PAGES = {
    A: 'path-a.html',
    B: 'path-b.html',
    M: 'simplified.html',
    S: 'shortlist.html',
  };
  const optHref = (id) =>
    `${PAGES[id[0].toUpperCase()]}#opt-${id.toUpperCase()}`;
  const optLink = (id) =>
    `<a class="opt-link mono" href="${optHref(id)}">${esc(id)}</a>`;
  /* Escapes text and turns every option identifier in it into a link. */
  const linkIds = (text) =>
    esc(text).replace(/\b([ABMS]\d{2,3}(?:\.\d+)?)\b/g, (m, id) => optLink(id));

  const fmtScore = (s) => (s === null ? '' : (s > 0 ? '+' : '') + s.toFixed(1));

  function tagList(o) {
    const out = [];
    for (const [k, v] of Object.entries(o.tags || {})) {
      for (const val of [].concat(v)) out.push(`${k}:${val}`);
    }
    return out;
  }

  /* Measure every arc text in the hidden copies and turn its span into a
   * letter spacing, in the hidden copy and in the symbol strings. */
  async function fitArcs(holder) {
    const ls = new Map();
    for (const t of holder.querySelectorAll('text[data-fit]')) {
      const [fid, target, mode] = t.getAttribute('data-fit').split(':');
      const n = t.textContent.length;
      const nat = t.getComputedTextLength();
      if (mode === 'size') {
        const fs = (+t.getAttribute('font-size') * +target) / nat;
        ls.set(fid, `style="font-size:${r2(fs)}px"`);
        t.style.fontSize = `${r2(fs)}px`;
      } else {
        const v = (+target - nat) / Math.max(1, n - 1);
        ls.set(fid, `letter-spacing="${r2(v)}"`);
        t.setAttribute('letter-spacing', r2(v));
      }
    }
    for (const [k, c] of SYMBOLS)
      SYMBOLS.set(
        k,
        c.replace(/data-fit="([^:"]+):[^"]*"/g, (m, fid) => ls.get(fid) || ''),
      );
  }

  async function loadFonts() {
    const loads = [];
    for (const f of Object.values(FONTS))
      for (const w of [400, 700, 800, 900])
        loads.push(document.fonts.load(`${w} 20px ${f}`).catch(() => null));
    await Promise.all(loads);
  }

  /* Font metrics, per unit of font size, from a canvas (fonts loaded).
   * Returns adv (advance), left (ink start from the origin), ink (ink
   * width) and asc (ink height above the baseline). */
  const CANVAS = document.createElement('canvas').getContext('2d');
  const STRETCH = {
    '50%': 'ultra-condensed',
    '62.5%': 'extra-condensed',
    '75%': 'condensed',
    '87.5%': 'semi-condensed',
    '100%': 'normal',
    '112.5%': 'semi-expanded',
    '125%': 'expanded',
  };
  function measure(str, font, weight = 400, stretch) {
    CANVAS.font = `${weight} 100px ${FONTS[font] || font}`;
    CANVAS.fontStretch = STRETCH[stretch] || 'normal';
    const m = CANVAS.measureText(str);
    return {
      adv: m.width / 100,
      left: -m.actualBoundingBoxLeft / 100,
      ink: (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100,
      asc: m.actualBoundingBoxAscent / 100,
    };
  }

  /* What the cards show. render(letter, view) turns parts off with
   * view.headers, view.avatars, view.favicons set to false; view.tiles
   * replaces the row of tryouts (a list of [variant, background, caption,
   * halo]), view.tileRows lays them out on several rows (a list of such
   * lists); view.showcase adds the main logo again, full size, under it
   * ([variant, background, caption, halo]); view.versions groups the cards by option (S01, S01.2, S01.3…),
   * the latest version on top and the earlier ones folded underneath,
   * instead of by round. */
  let VIEW = {};
  const TILES = [
    ['v-dark', 'bg-white', 'dark'],
    ['v-light', 'bg-black', 'light'],
    ['v-dark', 'bg-busy', 'protected dark', 'white'],
    ['v-light', 'bg-busy', 'protected light', 'black'],
    ['v-dark', 'bg-rust', 'protected dark', 'white'],
    ['v-pink', 'bg-white', 'pink ink'],
  ];

  async function render(letter, view = {}) {
    VIEW = view;
    await loadFonts();
    const opts = options.filter((o) => o.id.startsWith(letter));
    // All votes, not only this page's: a card shows the comments of its
    // ancestors, which may live on another page (S01 refines B71).
    const entries = window.RTB_VOTES || [];
    // Scored lines are votes (latest per voter counts); lines without a
    // score are comments, all kept, and never count in the scores. A line
    // with retract: true withdraws the voter's vote on the option (its
    // comment, if any, stays as a comment).
    const group = (list) => {
      const m = new Map();
      for (const v of list) {
        const k = v.option.toUpperCase();
        if (!m.has(k)) m.set(k, []);
        m.get(k).push(v);
      }
      return m;
    };
    const byOpt = group(
      latestVotes(entries.filter((v) => v.score != null || v.retract)).filter(
        (v) => !v.retract,
      ),
    );
    const notesBy = group(entries.filter((v) => v.score == null));

    // Hidden definitions: filters and one group per logo.
    let defs = defsHtml();
    for (const o of opts) {
      for (const part of ['main', 'mark']) {
        if (!o[part]) continue;
        const D = makeDraw(`${o.id.replace(/\./g, '_')}-${part}`);
        const content = o[part].draw(D);
        SYMBOLS.set(`sym-${o.id.replace(/\./g, '_')}-${part}`, content);
        if (o[part].file)
          FILE_SYMBOLS.add(`sym-${o.id.replace(/\./g, '_')}-${part}`);
        defs += content;
      }
    }
    const holder = document.createElement('div');
    holder.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`;
    document.body.prepend(holder);
    await fitArcs(holder);

    renderSummary(opts, byOpt);

    // Toolbar: compact view and go to an option.
    const bar = document.getElementById('toolbar');
    const params = new URLSearchParams(location.search);
    if (params.has('compact')) document.body.classList.add('compact');
    bar.innerHTML =
      `<button data-compact="1">compact view</button>` +
      `<label>Go to <input id="goto" size="7" placeholder="${letter}01" class="mono"></label>`;
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-compact]');
      if (!b) return;
      document.body.classList.toggle('compact');
      b.classList.toggle('on', document.body.classList.contains('compact'));
    });
    bar
      .querySelector('#goto')
      .addEventListener('change', (e) => showOption(e.target.value.trim()));
    window.addEventListener('hashchange', () => showOption(hashId()));

    // Cards, grouped by round. ?only=A01,A02 limits the page to those.
    const only = params.get('only');
    const shown = only
      ? opts.filter((o) =>
          only.toUpperCase().split(',').includes(o.id.toUpperCase()),
        )
      : opts;
    const main = document.getElementById('options');
    const cardOf = (o) =>
      card(o, {
        votes: byOpt.get(o.id.toUpperCase()) || [],
        notes: notesBy.get(o.id.toUpperCase()) || [],
        ancestors: inherited(o, byOpt, notesBy),
      });
    if (view.versions) {
      renderVersions(main, shown, cardOf, !!only || params.has('all'));
      if (hashId()) showOption(hashId());
      return;
    }
    const rounds = [...new Set(shown.map((o) => o.round))].sort(
      (a, b) => a - b,
    );
    // The latest round is open; older rounds are folded (open with ?all).
    const latest = Math.max(...rounds);
    for (const r of [...rounds].reverse()) {
      const box = document.createElement('details');
      box.className = 'round';
      box.open = r === latest || !!only || params.has('all');
      const n = shown.filter((x) => x.round === r).length;
      box.innerHTML = `<summary class="round-title">Round ${r} <small>(${n} options${r === latest ? '' : ', older round'})</small></summary>`;
      const grid = document.createElement('div');
      grid.className = 'cards';
      for (const o of shown.filter((x) => x.round === r))
        grid.append(cardOf(o));
      box.append(grid);
      main.append(box);
    }
    // A link to a card (#opt-B07) works once the cards exist.
    if (hashId()) showOption(hashId());
  }

  /* Cards grouped by option: S01, S01.2, S01.3… are versions of S01. The
   * latest version (highest number; S01 itself is version 1) is shown, the
   * earlier ones are folded underneath, newest first. */
  function renderVersions(main, shown, cardOf, unfold) {
    const groups = new Map();
    for (const o of shown) {
      const base = o.id.split('.')[0];
      if (!groups.has(base)) groups.set(base, []);
      groups.get(base).push(o);
    }
    const num = (o) => +(o.id.split('.')[1] || 1);
    for (const [base, list] of groups) {
      list.sort((a, b) => num(b) - num(a));
      const box = document.createElement('section');
      box.className = 'versions';
      box.append(cardOf(list[0]));
      if (list.length > 1) {
        const older = document.createElement('details');
        older.className = 'older';
        older.open = unfold;
        older.innerHTML = `<summary>Earlier versions of ${esc(base)} <small>(${list.length - 1})</small></summary>`;
        const grid = document.createElement('div');
        grid.className = 'cards';
        for (const o of list.slice(1)) grid.append(cardOf(o));
        older.append(grid);
        box.append(older);
      }
      main.append(box);
    }
  }

  const hashId = () => location.hash.replace(/^#opt-/, '');

  /* Scrolls to an option's card, opening its round if it is folded. */
  function showOption(id) {
    const el = id && document.getElementById(`opt-${id.toUpperCase()}`);
    if (!el) return;
    const round = el.closest('details');
    if (round) round.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* The commented ancestors of an option, nearest first:
   * { id, votes, notes }. Their comments surface on the option's card, so a
   * comment on a parent is not repeated on its children. */
  function inherited(o, byOpt, notesBy) {
    const byId = new Map(options.map((x) => [x.id.toUpperCase(), x]));
    const out = [];
    const seen = new Set([o.id.toUpperCase()]);
    let p = o.parent && byId.get(o.parent.toUpperCase());
    while (p && !seen.has(p.id.toUpperCase())) {
      seen.add(p.id.toUpperCase());
      const votes = byOpt.get(p.id.toUpperCase()) || [];
      const notes = notesBy.get(p.id.toUpperCase()) || [];
      if (votes.length || notes.length) out.push({ id: p.id, votes, notes });
      p = p.parent && byId.get(p.parent.toUpperCase());
    }
    return out;
  }

  function card(o, { votes, notes, ancestors }) {
    const sid = o.id.replace(/\./g, '_');
    const M = `sym-${sid}-main`;
    const K = o.mark ? `sym-${sid}-mark` : M;
    const mvb = o.main.vb;
    const kvb = o.mark ? o.mark.vb : mvb;
    const tags = tagList(o);
    const score = avg(votes.map((v) => v.score));
    const el = document.createElement('article');
    // Voted cards stand out, tinted by the sign of their average score.
    el.className =
      score === null
        ? 'card'
        : `card voted ${score > 0 ? 'voted-pos' : score < 0 ? 'voted-neg' : 'voted-zero'}`;
    el.id = `opt-${o.id.toUpperCase()}`;
    el.dataset.tags = tags.join(' ');

    const tile = (sym, vb, variant, bg, cap, halo) =>
      `<figure><div class="tile ${bg}">${inst(sym, vb, variant, { halo })}</div><figcaption>${cap}</figcaption></figure>`;
    const hdr = (sym, vb, px, cap) =>
      `<figure><div class="hdr"><div class="slot" style="width:${r2(Math.max(px, (px * vb[0]) / vb[1]))}px;height:${px}px">${inst(sym, vb, 'v-header')}</div>` +
      `<div><div class="name">Monocycle</div><div class="sub">Paris / Île de France</div></div></div><figcaption>${cap}</figcaption></figure>`;

    // view.showcase: [variant, background, caption, halo], the main logo
    // again at full size under it (to show its protective outline).
    const showcase = VIEW.showcase
      ? `<div class="hero ${VIEW.showcase[1]}"><figure>${inst(M, mvb, VIEW.showcase[0], { box: [340, 250], halo: VIEW.showcase[3] })}<figcaption>${VIEW.showcase[2]}</figcaption></figure></div>`
      : '';

    // Tryouts: one row, or the rows of view.tileRows.
    const rows = (VIEW.tileRows || [VIEW.tiles || TILES]).map((row) =>
      row.map(([v, bg, cap, halo]) => tile(M, mvb, v, bg, cap, halo)).join(''),
    );
    const tileRows = rows.map((r) => `<div class="strip">${r}</div>`).join('');

    // Last strip: avatars, the simplified version's other variants, icons.
    const last = [
      VIEW.avatars === false
        ? ''
        : `<figure><div class="avatar">${inst(M, mvb, 'v-dark')}</div><figcaption>avatar · main</figcaption></figure>`,
      o.mark && VIEW.avatars !== false
        ? `<figure><div class="avatar">${inst(K, kvb, 'v-dark')}</div><figcaption>avatar · simplified</figcaption></figure>`
        : '',
      o.mark ? tile(K, kvb, 'v-light', 'bg-black', 'simplified light') : '',
      o.mark
        ? tile(K, kvb, 'v-dark', 'bg-busy', 'simplified protected', 'white')
        : '',
      VIEW.favicons === false
        ? ''
        : `<figure><div class="fav">${[48, 32, 16].map((px) => inst(K, kvb, 'v-dark', { box: [px, px] })).join('')}</div><figcaption>48 · 32 · 16 px</figcaption></figure>`,
    ].join('');

    el.innerHTML = `
      <div class="card-head">
        <a class="card-id" href="${optHref(o.id)}">${esc(o.id)}</a>
        <span class="card-title">${linkIds(o.title)}</span>
        <span class="card-score ${score > 0 ? 'pos' : score < 0 ? 'neg' : ''}">${score === null ? '' : fmtScore(score) + ` <small>(${votes.length})</small>`}</span>
      </div>
      <div class="card-idea">${linkIds(o.idea)}</div>
      <div class="card-meta">Round ${o.round}${o.parent ? ` · refines <b>${optLink(o.parent)}</b>` : ''}${o.change ? ` · change: ${linkIds(o.change)}` : ''}</div>
      ${votesHtml(o.id, votes, notes, ancestors)}
      <div class="tags">${tags.map((t) => `<span class="tag" data-tag="${esc(t)}">${esc(t)}</span>`).join('')}</div>
      <div class="hero">
        <figure>${inst(M, mvb, 'v-dark', { box: [340, 250] })}<figcaption>main</figcaption></figure>
        ${o.mark ? `<figure>${inst(K, kvb, 'v-dark', { box: [150, 150] })}<figcaption>simplified</figcaption></figure>` : ''}
      </div>
      ${showcase}
      ${
        VIEW.headers === false
          ? ''
          : `<div class="strip">
        ${hdr(M, mvb, 72, 'header 72 px · main')}
        ${o.mark ? hdr(K, kvb, 72, 'header 72 px · simplified') : ''}
        ${hdr(K, kvb, 40, `header 40 px · ${o.mark ? 'simplified' : 'main'}`)}
      </div>`
      }
      ${tileRows}
      ${last ? `<div class="strip">${last}</div>` : ''}
`;
    return el;
  }

  /* A comment split into one remark per item (remarks are separated by
   * "; " or ". "). */
  function remarksOf(comment) {
    return (comment || '')
      .split(/;\s+|\.\s+/)
      .map((r) => r.trim().replace(/\.$/, ''))
      .map((r) => r.charAt(0).toUpperCase() + r.slice(1))
      .filter(Boolean);
  }

  /* A remark 'Resolves "<remark>"' marks an inherited remark as dealt with:
   * struck out on this option, hidden on the options refined from it. Returns the remark's
   * key, or null. */
  const resolvedKey = (r) => {
    const m = /^resolves\s+"(.+)"$/i.exec(r);
    return m ? m[1].toLowerCase() : null;
  };

  /* Each voter's latest vote and the comments with their remarks, then the
   * remarks inherited from commented ancestors (nearest first, scores not
   * inherited). A remark already shown higher up is not shown again. A
   * resolved remark is struck out on the option that resolved it, naming
   * it, and no longer shown on the options refined from that one. */
  function votesHtml(id, votes, notes, ancestors = []) {
    const seen = new Set();
    const resolved = new Map();
    const resolveFrom = (id, list) => {
      for (const v of list)
        for (const r of remarksOf(v.comment)) {
          const k = resolvedKey(r);
          if (k && !resolved.has(k)) resolved.set(k, id);
        }
    };
    const fresh = (comment) =>
      remarksOf(comment).filter((r) => {
        const k = r.toLowerCase();
        if (resolvedKey(r) || seen.has(k)) return false;
        // Resolved further up the chain: gone from the refinements.
        if (resolved.has(k) && resolved.get(k) !== id) return false;
        seen.add(k);
        return true;
      });
    const sign = (n) => (n > 0 ? 'pos' : n < 0 ? 'neg' : '');
    const item = (r) => {
      const by = resolved.get(r.toLowerCase());
      return by
        ? `<li class="resolved"><s>${linkIds(r)}</s> <small>resolved in ${optLink(by)}</small></li>`
        : `<li>${linkIds(r)}</li>`;
    };
    const list = (remarks) =>
      remarks.length ? `<ul>${remarks.map(item).join('')}</ul>` : '';
    const score = (v) =>
      v.score == null ? '' : `${v.score > 0 ? '+' : ''}${v.score}`;
    const row = (head, v, remarks, after = '') =>
      `<div class="vote">${head}<div><span class="voter">${esc(v.voter)}</span>${after}${list(remarks)}</div></div>`;

    resolveFrom(id, notes);
    resolveFrom(id, votes);
    const own = [];
    for (const v of [...votes, ...notes]) {
      const remarks = fresh(v.comment);
      if (v.score != null || remarks.length)
        own.push(
          row(
            `<b class="${sign(v.score)}">${v.score == null ? '·' : score(v)}</b>`,
            v,
            remarks,
          ),
        );
    }
    const from = [];
    for (const a of ancestors) {
      for (const v of [...a.votes, ...a.notes]) {
        const remarks = fresh(v.comment);
        if (!remarks.length) continue;
        from.push(
          row(
            `<b>${optLink(a.id)}</b>`,
            v,
            remarks,
            v.score == null
              ? ''
              : ` <small class="${sign(v.score)}">(${score(v)})</small>`,
          ),
        );
      }
      // A resolution on this ancestor applies to the ones further up.
      resolveFrom(a.id, a.notes);
      resolveFrom(a.id, a.votes);
    }
    if (!own.length && !from.length) return '';
    return (
      `<div class="votes">${own.join('')}` +
      (from.length
        ? `<div class="inherited"><div class="inherited-title">From earlier versions</div>${from.join('')}</div>`
        : '') +
      `</div>`
    );
  }

  function renderSummary(opts, byOpt) {
    const box = document.getElementById('summary');
    const scored = opts
      .map((o) => ({ o, list: byOpt.get(o.id.toUpperCase()) || [] }))
      .filter((x) => x.list.length)
      .map((x) => ({ ...x, avg: avg(x.list.map((v) => v.score)) }));
    if (!scored.length) {
      box.innerHTML = `<b>${opts.length} options.</b> No votes yet. Vote in the chat, for example <code>${opts[0] ? opts[0].id : 'A01'} +2: comment</code>.`;
      return;
    }
    scored.sort((a, b) => b.avg - a.avg);
    const row = (x) =>
      `<tr><td>${optLink(x.o.id)}</td><td>${linkIds(x.o.title)}</td><td class="mono ${x.avg > 0 ? 'pos' : 'neg'}">${fmtScore(x.avg)}</td><td>${x.list.length} vote(s)</td></tr>`;

    // Disagreements: at least one positive and one negative latest vote.
    const split = scored.filter(
      (x) => x.list.some((v) => v.score > 0) && x.list.some((v) => v.score < 0),
    );

    box.innerHTML = `
      <b>${opts.length} options, ${scored.length} voted.</b>
      <h3>Ranking</h3>
      <table>${scored.map(row).join('')}</table>
      <h3>Disagreements</h3>
      ${split.length ? `<table>${split.map(row).join('')}</table>` : '<p>None so far.</p>'}`;
  }

  window.RTB = { define, render, options, FONTS, measure };
})();
