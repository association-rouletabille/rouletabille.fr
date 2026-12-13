/* Path B, round 3: grown from the simplified logo M44 (simplified.html).
 * The unicycle and the R of M44 are kept as they are; OULE follows the R to
 * spell ROULE, and TA BILLE goes on a second line. The simplified version
 * is M44 itself. Geometry is computed at draw time from measured metrics. */
(function () {
  const def = (o) => RTB.define({ round: 3, ...o });

  // M44: Big Shoulders Display Black, tight letters, the wheel nibbling the
  // bottom left of the first letter, the unicycle 15% below the baseline and
  // just tall enough for the saddle to clear the letter, thin paper cut.
  const M44 = {
    font: 'bigshoulders',
    weight: 900,
    Hc: 60,
    ls: -0.02,
    wheelOverlap: 0.15,
    drop: 0.15,
    outline: 0.03,
  };

  /* Lays out `word` on the baseline y = 0 with the unicycle over its first
   * letter. Returns the svg (letters, then the unicycle) and the geometry. */
  function uniWord(D, word, o) {
    const { font, weight, Hc } = o;
    const size = Hc / D.measure('R', font, weight).asc;
    const ls = o.ls * Hc;
    let x = 0;
    let s = '';
    let first = null;
    let inkR = 0;
    // o.shade: { index: class } for letters in another shade.
    [...word].forEach((ch, i) => {
      const m = D.measure(ch, font, weight);
      const l = { inkL: x + m.left * size, inkR: x + (m.left + m.ink) * size };
      if (!first) first = l;
      inkR = l.inkR;
      const shade = (o.shade && o.shade[i]) || 'i';
      const t = { size, font, weight, anchor: 'start' };
      if (shade === 'inner') {
        // Inner border: paper fill, ink stroke twice the border width,
        // clipped to the letter so only the inside half of the stroke shows.
        const id = D.uid('in');
        const bw = (o.stroke ?? 0.05) * Hc;
        s += `<clipPath id="${id}">${D.text(x, 0, ch, t)}</clipPath>`;
        s += D.text(x, 0, ch, {
          ...t,
          cls: 'ip',
          extra: `stroke-width="${2 * bw}" stroke-linejoin="round" clip-path="url(#${id})"`,
        });
      } else s += D.text(x, 0, ch, { ...t, cls: shade });
      x += m.adv * size + ls;
    });
    const U = window.RTB_ASSETS.uni.box;
    const uh = ((1 + o.drop + 0.05) / 0.77) * Hc; // saddle bottom at 0.77 of the height
    const uw = ((U[2] - U[0]) * uh) / (U[3] - U[1]);
    const wheelR = (749.6 - U[0]) / (U[2] - U[0]);
    const uLeft =
      first.inkL + o.wheelOverlap * (first.inkR - first.inkL) - wheelR * uw;
    const uBase = o.drop * Hc;
    const uni = D.uniF({
      x: uLeft,
      y: uBase,
      h: uh,
      anchor: 'bl',
      outline: o.outline * Hc,
    });
    return {
      s: s + uni,
      letters: s,
      uni,
      size,
      inkL: first.inkL,
      inkR,
      uLeft,
      uw,
      uBase,
      uTop: uBase - uh,
    };
  }

  /* Wraps svg drawn in [xmin, xmax] × [ymin, ymax] into a logo centred on 0. */
  function frame(logo, s, xmin, xmax, ymin, ymax, pad) {
    logo.vb = [xmax - xmin + 2 * pad, ymax - ymin + 2 * pad];
    return `<g transform="translate(${-(xmin + xmax) / 2} ${-(ymin + ymax) / 2})">${s}</g>`;
  }

  /* Italics: letters slanted to the right about their baseline y (the
   * typefaces have no true italic, so all of them get the same oblique). */
  const SLANT = 10; // degrees
  const slantDx = (h) => h * Math.tan((SLANT * Math.PI) / 180);
  const slant = (svg, y, on) =>
    on
      ? `<g transform="translate(0 ${y}) skewX(${-SLANT}) translate(0 ${-y})">${svg}</g>`
      : svg;

  /* Main logo. start: where TA BILLE starts, 'uni-left' (under the left of
   * the unicycle), 'uni-centre' (under the middle of the unicycle), 'r'
   * (under the R), 'centred' (the line centred under ROULE and the unicycle). */
  function main(start) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'ROULE', o);
      const m = D.measure('TA BILLE', o.font, o.weight);
      // Lines set close (a gap of 14% of the letter height); the wheel may
      // eat into the top of TA, its paper cut keeps them apart.
      const y2 = o.Hc * 1.14;
      const inkW = m.ink * w.size;
      const a =
        start === 'uni-left'
          ? w.uLeft
          : start === 'uni-centre'
            ? w.uLeft + w.uw / 2
            : start === 'r'
              ? w.inkL
              : (w.uLeft + w.inkR) / 2 - inkW / 2;
      // Line 2 first, so the unicycle's paper cut stays on top of everything.
      const line2 = D.text(a - m.left * w.size, y2, 'TA BILLE', {
        size: w.size,
        font: o.font,
        weight: o.weight,
        anchor: 'start',
      });
      const xmin = Math.min(w.uLeft, a);
      const xmax = Math.max(w.inkR, a + inkW);
      return frame(
        logo,
        line2 + w.s,
        xmin,
        xmax,
        w.uTop,
        Math.max(y2, w.uBase),
        0.06 * o.Hc,
      );
    };
    return logo;
  }

  function mark() {
    const logo = { vb: [140, 100] };
    logo.draw = (D) => {
      const w = uniWord(D, 'RTB', M44);
      return frame(logo, w.s, w.uLeft, w.inkR, w.uTop, w.uBase, 0.06 * M44.Hc);
    };
    return logo;
  }

  const OPTIONS = [
    [
      'B47',
      'uni-left',
      'under the unicycle, left-aligned',
      'TA BILLE starts under the unicycle, aligned on its left edge: a flush-left block, the unicycle as a drop cap.',
    ],
    [
      'B48',
      'uni-centre',
      'from the middle of the unicycle',
      'TA BILLE starts under the middle of the unicycle: the second line steps in, half under the rider.',
    ],
    [
      'B49',
      'r',
      'under the R',
      'TA BILLE starts under the R: both lines align on their first letter, the unicycle stands out on the left.',
    ],
    [
      'B50',
      'centred',
      'centred',
      'TA BILLE centred under ROULE and the unicycle together.',
    ],
  ];
  for (const [id, start, label, how] of OPTIONS) {
    def({
      id,
      title: `ROULE / TA BILLE from M44, TA BILLE ${label}`,
      idea: `Grown from the simplified logo M44: its unicycle and R are kept as they are, OULE follows to spell ROULE (Big Shoulders Display Black), and TA BILLE goes on a second line. ${how} Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: 'condensed',
        text: 'stacked',
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': start,
        tones: 1,
      },
      main: main(start),
      mark: mark(),
    });
  }

  /* B51-B53: one line, the name written as one word. */
  const oneWord = (shade) => {
    const logo = { vb: [200, 60] };
    logo.draw = (D) => {
      const w = uniWord(D, 'ROULETABILLE', { ...M44, shade });
      return frame(logo, w.s, w.uLeft, w.inkR, w.uTop, w.uBase, 0.06 * M44.Hc);
    };
    return logo;
  };
  const ONE = {
    pattern: ['P2', 'P8'],
    shape: 'banner',
    type: 'condensed',
    unicycle: ['left', 'overlaps-r'],
    skyline: 'none',
  };
  def({
    id: 'B51',
    title: 'ROULETABILLE in one word, TA in grey',
    idea: 'Grown from the simplified logo M44: its unicycle and R are kept as they are, followed by OULETABILLE with no spaces, so the name reads as one word, ROULETABILLE; TA is in grey to split it back into ROULE · TA · BILLE. One line, built for a wide header. Simplified: M44.',
    tags: { ...ONE, text: ['one-line', 'one-word', 'ta-grey'], tones: 2 },
    main: oneWord({ 5: 'g1', 6: 'g1' }),
    mark: mark(),
  });
  def({
    id: 'B52',
    parent: 'B51',
    change: 'TA in black',
    title: 'ROULETABILLE in one word, all black',
    idea: 'B51 with TA in black like the rest: one solid word, ROULETABILLE, nothing splits it.',
    tags: { ...ONE, text: ['one-line', 'one-word'], tones: 1 },
    main: oneWord(null),
    mark: mark(),
  });
  // B53 (outline centred on the letter edge, so TA grew) was dropped.
  def({
    id: 'B54',
    parent: 'B51',
    change: 'TA with an inner border',
    title: 'ROULETABILLE in one word, TA with an inner border',
    idea: 'B51 with TA drawn as a black border on the inside of the letters, filled with opaque white: TA keeps exactly the size and shape of the other letters, only hollowed. Set apart without a second shade.',
    tags: {
      ...ONE,
      text: ['one-line', 'one-word', 'ta-inner-border'],
      tones: 1,
    },
    main: oneWord({ 5: 'inner', 6: 'inner' }),
    mark: mark(),
  });

  /* Sets `text` on the baseline y with its ink running exactly from a to
   * b: the letter spacing takes up the difference. */
  function spreadLine(D, text, font, weight, size, a, b, y) {
    const chars = [...text];
    const ms = chars.map((ch) => D.measure(ch, font, weight));
    const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
    const last = ms[ms.length - 1];
    const span = (advs + last.left + last.ink - ms[0].left) * size;
    const ls = (b - a - span) / (chars.length - 1);
    let x = a - ms[0].left * size;
    let out = '';
    chars.forEach((ch, i) => {
      out += D.text(x, y, ch, { size, font, weight, anchor: 'start' });
      x += ms[i].adv * size + ls;
    });
    return out;
  }

  /* B55-B58 (TA BILLE in a smaller Big Shoulders) were replaced by B59-B62.
   * B59-B62: B47 with TA BILLE at half the height in a squarer typeface, set
   * close under ROULE. TA starts where the wheel's outer edge crosses the top
   * of the second line, pulled left by a quarter of its letter height so the
   * wheel nibbles the top left of the T; the letter spacing is then set so
   * the final E of BILLE ends where the final E of ROULE ends. */
  function squareLine(font, weight, ratio = 0.5, eat = 0.25, italic = {}) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'ROULE', o);
      const h2 = ratio * o.Hc;
      const size2 = h2 / D.measure('T', font, weight).asc;
      const yTop = 0.08 * o.Hc; // small gap under the ROULE baseline
      const y2 = yTop + h2;
      // Wheel circle, from the unicycle's svg geometry (box bottom left at
      // uLeft, uBase; hub at 400.5, 717.4; outer radius 349.1).
      const U = window.RTB_ASSETS.uni.box;
      const k = w.uw / (U[2] - U[0]);
      const hx = w.uLeft + (400.5 - U[0]) * k;
      const hy = w.uBase - (U[3] - 717.4) * k;
      const rw = 349.1 * k;
      const dy = Math.min(rw, Math.abs(yTop - hy));
      // eat 'r': TA starts on the R's left edge instead of at the wheel.
      const a =
        eat === 'r' ? w.inkL : hx + Math.sqrt(rw * rw - dy * dy) - eat * h2;
      // The spacing stretches TA BILLE to end with ROULE.
      const line2 = spreadLine(
        D,
        'TA BILLE',
        font,
        weight,
        size2,
        a,
        w.inkR,
        y2,
      );
      return frame(
        logo,
        slant(line2, y2, italic.l2) + slant(w.letters, 0, italic.l1) + w.uni,
        Math.min(w.uLeft, a),
        w.inkR + (italic.l1 ? slantDx(o.Hc) : italic.l2 ? slantDx(h2) : 0),
        w.uTop,
        Math.max(y2, w.uBase),
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  const SQUARE = [
    ['B59', 'oxanium', 800, 'Oxanium ExtraBold'],
    ['B60', 'chakra', 700, 'Chakra Petch Bold'],
    ['B61', 'russo', 400, 'Russo One'],
    ['B62', 'exo', 900, 'Exo 2 Black'],
  ];
  for (const [id, font, weight, name] of SQUARE) {
    def({
      id,
      parent: 'B47',
      change: `TA BILLE at half the height in ${name}, ends aligned`,
      title: `ROULE / TA BILLE in ${name} at half the height, ends aligned`,
      idea: `B47 with ROULE unchanged and TA BILLE at half the height in ${name}, a squarer face than the condensed Big Shoulders, set close underneath. TA starts left of the R, the wheel nibbling the top left of the T; the letter spacing stretches TA BILLE so its final E ends exactly under the final E of ROULE. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'squarish'],
        text: ['stacked', 'line-2-small', 'ends-aligned'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': '50%',
        tones: 1,
      },
      main: squareLine(font, weight),
      mark: mark(),
    });
  }

  /* B63-B65: B47 with ROULE unchanged and "ta bille" handwritten, rising
   * to the top right from under the R and overlapping the bottom of ROULE.
   * A thin paper halo (a paper stroke drawn under the script) keeps the
   * script readable where it crosses the black letters. */
  function scriptLine(font, weight, o2 = {}) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'ROULE', o);
      const angle = o2.angle ?? 8; // degrees, rising to the right
      const y0 = (o2.base ?? 0.72) * o.Hc; // baseline at the start
      const halo = 0.05 * o.Hc;
      const m = D.measure('ta bille', font, weight);
      const W = (o2.width ?? 0.85) * (w.inkR - w.inkL); // ink width
      const size = W / m.ink;
      const a = w.inkL; // ink starts under the R
      const t = { size, font, weight, anchor: 'start' };
      const x = a - m.left * size;
      const g =
        D.text(x, y0, 'ta bille', {
          ...t,
          cls: 'ps',
          extra: `stroke-width="${2 * halo}" stroke-linejoin="round"`,
        }) + D.text(x, y0, 'ta bille', t);
      const rad = (angle * Math.PI) / 180;
      const script = `<g transform="rotate(${-angle} ${a} ${y0})">${g}</g>`;
      return frame(
        logo,
        w.s + script,
        Math.min(w.uLeft, a - halo),
        Math.max(w.inkR, a + W * Math.cos(rad) + halo),
        w.uTop,
        Math.max(w.uBase, y0 + 0.25 * size + halo),
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  const SCRIPT = [
    ['B63', 'kaushan', 400, 'Kaushan Script'],
    ['B64', 'pacifico', 400, 'Pacifico'],
    ['B65', 'caveatbrush', 400, 'Caveat Brush'],
  ];
  for (const [id, font, weight, name] of SCRIPT) {
    def({
      id,
      parent: 'B47',
      change: `"ta bille" handwritten in ${name}, rising over ROULE`,
      title: `ROULE with "ta bille" handwritten in ${name}`,
      idea: `B47 with ROULE unchanged and "ta bille" handwritten in ${name}, rising slightly to the top right from under the R and overlapping the bottom of ROULE. A thin paper halo around the script keeps it readable over the black letters. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'script'],
        text: ['stacked', 'tilted', 'line-2-script'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        tones: 1,
      },
      main: scriptLine(font, weight),
      mark: mark(),
    });
  }

  /* B66-B67: M44 with ROULE squished vertically, its top kept in place, and
   * TA BILLE in the freed space below, in the same squished face. T lines up
   * with R and the final Es line up: TA BILLE, longer, is also narrowed.
   * floor: where the block ends, the letters' baseline ('base') or the floor
   * of the unicycle ('uni', its drop below the baseline). */
  function squished(floor) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'ROULE', o); // unicycle and ROULE's ink extents
      const gap = 0.08 * o.Hc;
      const bottom = floor === 'uni' ? w.uBase : 0;
      const h = (o.Hc + bottom - gap) / 2; // each line's letter height
      const k = h / o.Hc; // vertical squish
      const ls = o.ls * o.Hc;
      // Lays out a word at baseline 0 and natural size; returns its ink span.
      const row = (word) => {
        let x = 0;
        let s = '';
        let inkL = null;
        let inkR = 0;
        for (const ch of word) {
          const m = D.measure(ch, o.font, o.weight);
          if (inkL === null) inkL = x + m.left * w.size;
          inkR = x + (m.left + m.ink) * w.size;
          s += D.text(x, 0, ch, {
            size: w.size,
            font: o.font,
            weight: o.weight,
            anchor: 'start',
          });
          x += m.adv * w.size + ls;
        }
        return { s, inkL, inkR };
      };
      const r1 = row('ROULE');
      const r2 = row('TA BILLE');
      const sx = (w.inkR - w.inkL) / (r2.inkR - r2.inkL);
      // ROULE: same x as in M44, cap top kept at -Hc.
      const y1 = -o.Hc + h;
      const line1 = `<g transform="translate(${w.inkL - r1.inkL} ${y1}) scale(1 ${k})">${r1.s}</g>`;
      const line2 = `<g transform="translate(${w.inkL} ${bottom}) scale(${sx} ${k}) translate(${-r2.inkL} 0)">${r2.s}</g>`;
      return frame(
        logo,
        line1 + line2 + w.uni,
        w.uLeft,
        w.inkR,
        w.uTop,
        w.uBase,
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  const SQUISH = [
    [
      'B66',
      'base',
      "the block ends on the letters' baseline, as in M44",
      'baseline',
    ],
    [
      'B67',
      'uni',
      'the block runs down to the floor of the unicycle, so both lines are a little taller',
      'unicycle floor',
    ],
  ];
  for (const [id, floor, how, label] of SQUISH) {
    def({
      id,
      title: `ROULE / TA BILLE squished into M44's letter height, down to the ${label}`,
      idea: `Grown from the simplified logo M44: ROULE is squished vertically, its top kept where it was, and TA BILLE fills the space freed below in the same squished Big Shoulders Display Black. T lines up with R and the final Es line up; TA BILLE, longer, is also narrowed to fit. Here ${how}. The unicycle is unchanged. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: 'condensed',
        text: ['stacked', 'squished', 'justified'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        tones: 1,
      },
      main: squished(floor),
      mark: mark(),
    });
  }

  /* B68-B69: B60 with TA BILLE smaller; the ends stay aligned, so the
   * letter spacing opens up. */
  for (const [id, ratio, h] of [
    ['B68', 1 / 4, 'a quarter'],
    ['B69', 1 / 3, 'a third'],
  ]) {
    def({
      id,
      parent: 'B60',
      change: `TA BILLE at ${h} of the height`,
      title: `ROULE / TA BILLE in Chakra Petch Bold at ${h} of the height, ends aligned`,
      idea: `B60 with TA BILLE at ${h} of ROULE's height instead of half. TA still starts left of the R with the wheel nibbling the T, and the final E still ends under the final E of ROULE, so the letters spread out. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'squarish'],
        text: ['stacked', 'line-2-small', 'ends-aligned'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': `${Math.round(ratio * 100)}%`,
        tones: 1,
      },
      main: squareLine('chakra', 700, ratio, 0),
      mark: mark(),
    });
  }

  /* B70-B73: B68 and B69 in a heavier face, TA moved right of the wheel's
   * edge (by a fifth of its letter height) so the T stays whole. */
  for (const [id, parent, font, weight, name, ratio, h] of [
    ['B70', 'B68', 'exo', 900, 'Exo 2 Black', 1 / 4, 'a quarter'],
    ['B71', 'B69', 'exo', 900, 'Exo 2 Black', 1 / 3, 'a third'],
    ['B72', 'B68', 'russo', 400, 'Russo One', 1 / 4, 'a quarter'],
    ['B73', 'B69', 'russo', 400, 'Russo One', 1 / 3, 'a third'],
  ]) {
    def({
      id,
      parent,
      change: `TA BILLE in ${name}, T clear of the wheel`,
      title: `ROULE / TA BILLE in ${name} at ${h} of the height, ends aligned`,
      idea: `${parent} with TA BILLE in the heavier ${name}, at ${h} of ROULE's height. TA starts just right of the wheel, so the T stays whole, and the final E ends under the final E of ROULE. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'squarish'],
        text: ['stacked', 'line-2-small', 'ends-aligned'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': `${Math.round(ratio * 100)}%`,
        tones: 1,
      },
      main: squareLine(font, weight, ratio, -0.2),
      mark: mark(),
    });
  }

  /* B74-B77: B70-B73 with TA BILLE starting on the R's left edge, so both
   * lines are justified on R/T and on the final Es. */
  for (const [id, parent, font, weight, name, ratio, h] of [
    ['B74', 'B70', 'exo', 900, 'Exo 2 Black', 1 / 4, 'a quarter'],
    ['B75', 'B71', 'exo', 900, 'Exo 2 Black', 1 / 3, 'a third'],
    ['B76', 'B72', 'russo', 400, 'Russo One', 1 / 4, 'a quarter'],
    ['B77', 'B73', 'russo', 400, 'Russo One', 1 / 3, 'a third'],
  ]) {
    def({
      id,
      parent,
      change: 'T aligned with the R',
      title: `ROULE / TA BILLE in ${name} at ${h} of the height, T under R`,
      idea: `${parent} with TA BILLE starting exactly under the left edge of the R: the two lines are justified, T under R and E under E. ${name} at ${h} of ROULE's height. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'squarish'],
        text: ['stacked', 'line-2-small', 'ends-aligned', 'justified'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': `${Math.round(ratio * 100)}%`,
        tones: 1,
      },
      main: squareLine(font, weight, ratio, 'r'),
      mark: mark(),
    });
  }

  /* B78: B71 with both lines scaled down together (sizes and gap) so the
   * block fits in the height the R had: ROULE's top stays at the top of the
   * R, TA BILLE sits on M44's baseline. The unicycle keeps its size and
   * place, and ROULE keeps its left edge. TA starts just right of the wheel
   * at the height of the second line (the wheel's widest point over that
   * band, plus a fifth of the letter height), and ends under ROULE's E. */
  function scaledBlock(font, weight, ratio) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'ROULE', o); // unicycle and the original R
      const f = 1 / (1 + 0.08 + ratio); // block height back to Hc
      const r = uniWord(D, 'ROULE', { ...o, Hc: f * o.Hc });
      const dx = w.inkL - r.inkL; // keep ROULE's left edge
      const y1 = -o.Hc + f * o.Hc; // ROULE's baseline
      const h2 = ratio * f * o.Hc;
      const yTop = 0; // TA BILLE's cap top
      const size2 = h2 / D.measure('T', font, weight).asc;
      const U = window.RTB_ASSETS.uni.box;
      const k = w.uw / (U[2] - U[0]);
      const hx = w.uLeft + (400.5 - U[0]) * k;
      const hy = w.uBase - (U[3] - 717.4) * k;
      const rw = 349.1 * k;
      // Closest the band [y1 + gap, 0] comes to the hub, vertically.
      const top = y1 + 0.08 * f * o.Hc;
      const dy =
        top <= hy && hy <= yTop
          ? 0
          : Math.min(Math.abs(top - hy), Math.abs(yTop - hy));
      const a = hx + Math.sqrt(Math.max(0, rw * rw - dy * dy)) + 0.2 * h2;
      const end = dx + r.inkR;
      const chars = [...'TA BILLE'];
      const ms = chars.map((ch) => D.measure(ch, font, weight));
      const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
      const last = ms[ms.length - 1];
      const span = (advs + last.left + last.ink - ms[0].left) * size2;
      const ls = (end - a - span) / (chars.length - 1);
      let x = a - ms[0].left * size2;
      let line2 = '';
      chars.forEach((ch, i) => {
        line2 += D.text(x, 0, ch, {
          size: size2,
          font,
          weight,
          anchor: 'start',
        });
        x += ms[i].adv * size2 + ls;
      });
      const line1 = `<g transform="translate(${dx} ${y1})">${r.letters}</g>`;
      return frame(
        logo,
        line1 + line2 + w.uni,
        w.uLeft,
        end,
        w.uTop,
        w.uBase,
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  /* M46 (simplified page): M44 with RTB scaled down as ROULE is in B78. */
  function scaledMark(f) {
    const logo = { vb: [140, 100] };
    logo.draw = (D) => {
      const o = M44;
      const w = uniWord(D, 'RTB', o);
      const r = uniWord(D, 'RTB', { ...o, Hc: f * o.Hc });
      const dx = w.inkL - r.inkL;
      const y1 = -o.Hc + f * o.Hc;
      const s =
        `<g transform="translate(${dx} ${y1})">${r.letters}</g>` + w.uni;
      return frame(logo, s, w.uLeft, dx + r.inkR, w.uTop, w.uBase, 0.06 * o.Hc);
    };
    return logo;
  }
  def({
    id: 'B78',
    parent: 'B71',
    change: 'both lines scaled down to fit the height of the R',
    title: 'ROULE / TA BILLE in Exo 2 Black, both lines in the height of the R',
    idea: "B71 with ROULE and TA BILLE scaled down together, in proportion, so the two lines fit in the height the R had in M44: ROULE's top stays at the top of the R and TA BILLE sits on the baseline. The unicycle keeps its size, so it now stands taller than the text. TA starts just right of the wheel and the final Es line up. Simplified: M46, M44 with RTB scaled down the same way.",
    tags: {
      pattern: ['P2', 'P8'],
      shape: 'wide',
      type: ['condensed', 'squarish'],
      text: ['stacked', 'line-2-small', 'ends-aligned', 'block-in-r-height'],
      unicycle: ['left', 'overlaps-r'],
      skyline: 'none',
      'line-2': '33%',
      tones: 1,
    },
    main: scaledBlock('exo', 900, 1 / 3),
    mark: scaledMark(1 / (1 + 0.08 + 1 / 3)),
  });

  /* B79: B71 with the R kept full size (as in M44) and OULE + TA BILLE
   * scaled down together (sizes and gap, as in B78) so the two lines fill
   * the R's height: OULE's top level with the R's top, TA BILLE on the R's
   * baseline. OULE keeps M44's distance from the R; TA BILLE starts under
   * the O and ends under the final E. */
  function bigR(font, weight, ratio) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const R = uniWord(D, 'R', o); // the R and the unicycle
      // OULE keeps M44's distance from the R.
      const gapRO = (() => {
        const ro = uniWord(D, 'RO', o);
        return (
          ro.inkR - D.measure('O', o.font, o.weight).ink * ro.size - R.inkR
        );
      })();
      const f = 1 / (1 + 0.08 + ratio); // block height back to Hc
      const r = uniWord(D, 'OULE', { ...o, Hc: f * o.Hc });
      const x0 = R.inkR + gapRO; // OULE's ink starts here
      const dx = x0 - r.inkL;
      const y1 = -o.Hc + f * o.Hc; // OULE's baseline
      const end = dx + r.inkR;
      const h2 = ratio * f * o.Hc;
      const size2 = h2 / D.measure('T', font, weight).asc;
      const chars = [...'TA BILLE'];
      const ms = chars.map((ch) => D.measure(ch, font, weight));
      const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
      const last = ms[ms.length - 1];
      const span = (advs + last.left + last.ink - ms[0].left) * size2;
      const ls = (end - x0 - span) / (chars.length - 1);
      let x = x0 - ms[0].left * size2;
      let line2 = '';
      chars.forEach((ch, i) => {
        line2 += D.text(x, 0, ch, {
          size: size2,
          font,
          weight,
          anchor: 'start',
        });
        x += ms[i].adv * size2 + ls;
      });
      const line1 = `<g transform="translate(${dx} ${y1})">${r.letters}</g>`;
      return frame(
        logo,
        R.letters + line1 + line2 + R.uni,
        R.uLeft,
        end,
        R.uTop,
        R.uBase,
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  def({
    id: 'B79',
    parent: 'B71',
    change: 'R full size, OULE and TA BILLE scaled down beside it',
    title: 'Big R, OULE / TA BILLE in Exo 2 Black stacked in its height',
    idea: "B71 with the R and the unicycle kept exactly as in M44, and OULE and TA BILLE scaled down together, in proportion, so the two lines stack in the R's height: OULE's top level with the top of the R, TA BILLE on the R's baseline. TA BILLE starts under the O and ends under the final E. The same effect as B78, with the R kept big. Simplified: M44.",
    tags: {
      pattern: ['P2', 'P8'],
      shape: 'wide',
      type: ['condensed', 'squarish'],
      text: ['stacked', 'line-2-small', 'ends-aligned', 'big-r'],
      unicycle: ['left', 'overlaps-r'],
      skyline: 'none',
      'line-2': '33%',
      tones: 1,
    },
    main: bigR('exo', 900, 1 / 3),
    mark: mark(),
  });

  /* B80-B81: B79 with OULE's weight brought back to the R's. Scaled down,
   * OULE's stems are thinner than the R's by the same factor.
   * 'thick': OULE stays proportional but gets an ink outline that brings its
   *   stems back to the R's stem width; it is drawn a little smaller so the
   *   outlined letters keep the same height, and spaced by the outline.
   * 'squish': OULE is only squished vertically (as ROULE in B66), so its
   *   upright stems keep the R's width; the line gets wider.
   * TA BILLE is fitted again so the final Es keep lining up. */
  function bigRWeight(font, weight, ratio, mode) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const R = uniWord(D, 'R', o); // the R and the unicycle
      // OULE keeps M44's distance from the R.
      const ro = uniWord(D, 'RO', o);
      const gapRO =
        ro.inkR - D.measure('O', o.font, o.weight).ink * ro.size - R.inkR;
      const x0 = R.inkR + gapRO; // OULE's ink starts here
      const f = 1 / (1 + 0.08 + ratio); // block height back to Hc
      let line1;
      let end;
      if (mode === 'thick') {
        // Stem of the full-size R, measured on an I.
        const S = D.measure('I', o.font, o.weight).ink * R.size;
        // Outline t so that the shrunk stem plus t equals S, the letters
        // shrunk further by t so the outlined height stays f * Hc.
        const t = (S * (1 - f)) / (1 - S / o.Hc);
        const fp = f - t / o.Hc;
        const r = uniWord(D, 'OULE', {
          ...o,
          Hc: fp * o.Hc,
          ls: o.ls + t / (fp * o.Hc),
        });
        const dx = x0 + t / 2 - r.inkL;
        const y1 = -o.Hc + t / 2 + fp * o.Hc;
        line1 = `<g transform="translate(${dx} ${y1})" stroke="var(--ink)" stroke-width="${t}" stroke-linejoin="miter">${r.letters}</g>`;
        end = dx + r.inkR + t / 2;
      } else {
        const r = uniWord(D, 'OULE', o);
        const dx = x0 - r.inkL;
        const y1 = -o.Hc + f * o.Hc;
        line1 = `<g transform="translate(${dx} ${y1}) scale(1 ${f})">${r.letters}</g>`;
        end = dx + r.inkR;
      }
      const h2 = ratio * f * o.Hc;
      const size2 = h2 / D.measure('T', font, weight).asc;
      const chars = [...'TA BILLE'];
      const ms = chars.map((ch) => D.measure(ch, font, weight));
      const advs = ms.slice(0, -1).reduce((t, m) => t + m.adv, 0);
      const last = ms[ms.length - 1];
      const span = (advs + last.left + last.ink - ms[0].left) * size2;
      const ls = (end - x0 - span) / (chars.length - 1);
      let x = x0 - ms[0].left * size2;
      let line2 = '';
      chars.forEach((ch, i) => {
        line2 += D.text(x, 0, ch, {
          size: size2,
          font,
          weight,
          anchor: 'start',
        });
        x += ms[i].adv * size2 + ls;
      });
      return frame(
        logo,
        R.letters + line1 + line2 + R.uni,
        R.uLeft,
        end,
        R.uTop,
        R.uBase,
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  for (const [id, mode, change, how] of [
    [
      'B80',
      'thick',
      "OULE thickened to the R's weight",
      "OULE keeps its proportions but gets an ink outline that brings its stems back to the width of the R's, so the R no longer looks heavier; it is drawn a little smaller to keep the same height, and spaced a little more.",
    ],
    [
      'B81',
      'squish',
      'OULE squished vertically only',
      "OULE is only squished vertically, not narrowed, so its upright stems keep the width of the R's; the line gets wider and TA BILLE spreads with it.",
    ],
  ]) {
    def({
      id,
      parent: 'B79',
      change,
      title: `Big R, OULE / TA BILLE in its height, ${change}`,
      idea: `B79, where the shrunk OULE looked lighter than the full-size R. ${how} TA BILLE still ends under the final E. Simplified: M44.`,
      tags: {
        pattern: ['P2', 'P8'],
        shape: 'wide',
        type: ['condensed', 'squarish'],
        text: ['stacked', 'line-2-small', 'ends-aligned', 'big-r'],
        unicycle: ['left', 'overlaps-r'],
        skyline: 'none',
        'line-2': '33%',
        tones: 1,
      },
      main: bigRWeight('exo', 900, 1 / 3, mode),
      mark: mark(),
    });
  }

  /* Lays out `word` on the baseline y = 0 from x = 0: capitals for the
   * indexes in `big`, small caps (capitals at 72% of the height) for the
   * rest. thick: the small caps get an ink outline that brings their stems
   * back to the capitals' stem width, drawn a little smaller to keep their
   * height. Returns the svg and the ink extents. */
  function smallCapsRow(D, word, big, thick) {
    const o = M44;
    const size = o.Hc / D.measure('R', o.font, o.weight).asc;
    const sc = 0.72; // small-cap height, share of the cap height
    const S = D.measure('I', o.font, o.weight).ink * size;
    const t = thick ? (S * (1 - sc)) / (1 - S / o.Hc) : 0;
    const fp = sc - t / o.Hc; // drawn size of the small caps
    const ls = o.ls * o.Hc;
    let x = 0;
    let caps = '';
    let small = '';
    let inkL = null;
    let inkR = 0;
    [...word].forEach((ch, i) => {
      const isBig = big.includes(i);
      const m = D.measure(ch, o.font, o.weight);
      const sz = isBig ? size : fp * size;
      const pad = isBig ? 0 : t / 2;
      const t1 = { size: sz, font: o.font, weight: o.weight, anchor: 'start' };
      if (isBig) caps += D.text(x, 0, ch, t1);
      else small += D.text(x + pad, -pad, ch, t1);
      if (inkL === null) inkL = x + m.left * sz;
      inkR = x + pad + (m.left + m.ink) * sz + pad;
      x += m.adv * sz + 2 * pad + ls;
    });
    const smallG = thick
      ? `<g stroke="var(--ink)" stroke-width="${t}" stroke-linejoin="miter">${small}</g>`
      : small;
    return { s: caps + smallG, inkL, inkR };
  }

  /* B82-B83: B51 in small caps. R, T and B stay full capitals, OULE, A and
   * ILLE are small caps, all in black. Big Shoulders has no small caps, so
   * they are made from smaller capitals; B83 adds the outline (as OULE in
   * B80) so they keep the capitals' weight. */
  function smallCaps(thick) {
    const logo = { vb: [200, 60] };
    logo.draw = (D) => {
      const R = uniWord(D, 'R', M44); // the R and the unicycle
      const row = smallCapsRow(D, 'ROULETABILLE', [0, 5, 7], thick);
      return frame(
        logo,
        row.s + R.uni,
        R.uLeft,
        row.inkR,
        R.uTop,
        R.uBase,
        0.06 * M44.Hc,
      );
    };
    return logo;
  }
  for (const [id, thick, change, how] of [
    [
      'B82',
      false,
      'small caps, no shade',
      'The small caps are plain smaller capitals, so they are a little lighter than R, T and B.',
    ],
    [
      'B83',
      true,
      "small caps at the capitals' weight, no shade",
      'The small caps get an ink outline that brings their stems back to the weight of R, T and B, as real small caps would be drawn.',
    ],
  ]) {
    def({
      id,
      parent: 'B51',
      change,
      title: `RouleTaBille in one word, ${change}`,
      idea: `B51 with OULE, A and ILLE in small caps (capitals at 72% of the height, on the same baseline) and R, T and B as full capitals, so the three words show through the case alone; TA is black like the rest. ${how} Simplified: M44.`,
      tags: {
        ...ONE,
        text: ['one-line', 'one-word', 'small-caps'],
        tones: 1,
      },
      main: smallCaps(thick),
      mark: mark(),
    });
  }

  /* B84: B82 on two lines. Roule stays as it is; TaBille, at the same
   * heights, goes on a second line under the unicycle and Roule, its final
   * E under the final E of Roule. */
  function smallCapsTwoLines() {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const o = M44;
      const R = uniWord(D, 'R', o); // the R and the unicycle
      const l1 = smallCapsRow(D, 'ROULE', [0], false);
      const l2 = smallCapsRow(D, 'TABILLE', [0, 2], false);
      const dx = l1.inkR - l2.inkR; // final Es aligned
      const y2 = R.uBase + 0.1 * o.Hc + o.Hc; // just under the wheel
      const s =
        l1.s + `<g transform="translate(${dx} ${y2})">${l2.s}</g>` + R.uni;
      return frame(
        logo,
        s,
        Math.min(R.uLeft, dx + l2.inkL),
        l1.inkR,
        R.uTop,
        y2,
        0.06 * o.Hc,
      );
    };
    return logo;
  }
  def({
    id: 'B84',
    parent: 'B82',
    change: 'TaBille on a second line, under the unicycle and Roule',
    title: 'Roule / TaBille in small caps, two lines',
    idea: 'B82 on two lines: Roule stays as it is, with the unicycle over its R; TaBille, at the same heights (T and B capitals, a and ille small caps), goes on a second line under the unicycle and Roule, its final E under the final E of Roule. Simplified: M44.',
    tags: {
      pattern: ['P2', 'P8'],
      shape: 'wide',
      type: 'condensed',
      text: ['stacked', 'small-caps', 'ends-aligned'],
      unicycle: ['left', 'overlaps-r'],
      skyline: 'none',
      tones: 1,
    },
    main: smallCapsTwoLines(),
    mark: mark(),
  });

  /* The bounding box of a letter's counters (its enclosed holes), in em
   * units from the text origin (x right, y down from the baseline), or null.
   * Found by drawing the letter on a canvas and flood-filling from the
   * outside: what stays unreached and blank is a counter. In a heavy letter
   * the box's corners fall inside the letter's ink, so a paper rectangle
   * on that box, drawn under the letter, makes the holes opaque. */
  const COUNTERS = new Map();
  function counterBox(ch, font, weight) {
    const key = `${ch}|${font}|${weight}`;
    if (COUNTERS.has(key)) return COUNTERS.get(key);
    const em = 400;
    const W = 2 * em;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = W;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = `${weight} ${em}px ${RTB.FONTS[font] || font}`;
    const ox = em / 2;
    const oy = 1.5 * em;
    g.fillText(ch, ox, oy);
    const a = g.getImageData(0, 0, W, W).data;
    const ink = (i) => a[4 * i + 3] >= 128;
    const out = new Uint8Array(W * W);
    const stack = [0];
    out[0] = 1;
    while (stack.length) {
      const i = stack.pop();
      const x = i % W;
      for (const j of [
        x > 0 ? i - 1 : -1,
        x < W - 1 ? i + 1 : -1,
        i - W,
        i + W,
      ]) {
        if (j < 0 || j >= W * W || out[j] || ink(j)) continue;
        out[j] = 1;
        stack.push(j);
      }
    }
    let box = null;
    for (let i = 0; i < W * W; i++) {
      if (out[i] || ink(i)) continue;
      const x = i % W;
      const y = (i - x) / W;
      if (!box) box = [x, y, x, y];
      else {
        box[0] = Math.min(box[0], x);
        box[1] = Math.min(box[1], y);
        box[2] = Math.max(box[2], x);
        box[3] = Math.max(box[3], y);
      }
    }
    const res = box && [
      (box[0] - 1 - ox) / em,
      (box[1] - 1 - oy) / em,
      (box[2] + 2 - ox) / em,
      (box[3] + 2 - oy) / em,
    ];
    COUNTERS.set(key, res);
    return res;
  }

  /* B85: B04 with the real unicycle as the O of ROULE (no Eiffel Tower).
   * ROULE in Montserrat Black; the wheel takes the place of the O, sized
   * to the letter height, and slightly overlaps the U, so the saddle, at
   * the unicycle's native lean, hangs just over the top of the U. TA BILLE
   * goes underneath in a smaller size, spaced to span ROULE end to end.
   * rOverlap: the wheel overlaps the bowl of the R by this share of its
   * diameter (by default the wheel sits where the O would be).
   * saddleGap: the letters grow against the unicycle until the bottom of
   * the saddle is this share of the letter height above the U, as the
   * saddle clears the R in M44 (by default the wheel is the size of an O).
   * line1, line2: { font, weight } for R ULE and for TA BILLE (by default
   * Montserrat Black). gap2: the gap between the lines, a share of the letter height.
   * uOverlap: how far the U starts inside the wheel, a share of its
   * diameter. rFront: the R is drawn over the wheel, with a paper cut
   * around it and its counter filled with paper, so the unicycle never
   * shows through it. */
  function wheelO({
    ratio = 0.5,
    gap2 = 0.22,
    uOverlap = 0.08,
    rFront = false,
    italic = {},
    rOverlap = null,
    saddleGap = null,
    line1 = null,
    line2 = null,
  } = {}) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const font = 'montserrat';
      const weight = 900;
      const Hc = 60;
      const f1 = line1 || { font, weight };
      const size = Hc / D.measure('R', f1.font, f1.weight).asc;
      const m = (ch) => D.measure(ch, f1.font, f1.weight);
      const t = { size, font: f1.font, weight: f1.weight, anchor: 'start' };
      // R, then the wheel in place of the O: by default a little bigger
      // than the letters, as a round O overshoots them.
      const R = m('R');
      const O = m('O');
      const rSvg = D.text(0, 0, 'R', t);
      let s = rFront ? '' : rSvg;
      const inkL = R.left * size;
      const pen = R.adv * size;
      // The unicycle's box starts at the wheel's left and ends at its bottom
      // (hub 400.5, 717.4, radius 349.1 in the svg).
      const U = window.RTB_ASSETS.uni.box;
      const uBase = 0.015 * Hc;
      // The saddle's bottom is at 0.77 of the unicycle's height.
      const uh =
        saddleGap === null
          ? (1.03 * Hc * (U[3] - U[1])) / (2 * 349.1)
          : (Hc * (1 + saddleGap) + uBase) / 0.77;
      const d = (uh * 2 * 349.1) / (U[3] - U[1]);
      const uw = ((U[2] - U[0]) * uh) / (U[3] - U[1]);
      const wx =
        rOverlap === null
          ? pen + (O.left + O.ink / 2) * size - d / 2
          : (R.left + R.ink) * size - rOverlap * d; // wheel left
      const uni = D.uniF({
        x: wx,
        y: uBase,
        h: uh,
        anchor: 'bl',
        outline: 0.03 * Hc,
      });
      // U starts inside the wheel by uOverlap of its diameter, then L and E.
      const Um = m('U');
      let x = wx + d - uOverlap * d - Um.left * size;
      let inkR = 0;
      for (const ch of 'ULE') {
        const c = m(ch);
        s += D.text(x, 0, ch, t);
        inkR = x + (c.left + c.ink) * size;
        x += c.adv * size;
      }
      // TA BILLE: smaller, under ROULE, ends aligned with R and E.
      const h2 = ratio * Hc;
      const f2 = line2 || { font, weight };
      const size2 = h2 / D.measure('T', f2.font, f2.weight).asc;
      const y2 = gap2 * Hc + h2;
      const l2 = spreadLine(
        D,
        'TA BILLE',
        f2.font,
        f2.weight,
        size2,
        inkL,
        inkR,
        y2,
      );
      // The R in front: paper over its counter, a paper cut, then the ink.
      function front() {
        const cb = counterBox('R', f1.font, f1.weight);
        const cut = 0.03 * Hc;
        return (
          (cb
            ? D.rect(
                cb[0] * size,
                cb[1] * size,
                (cb[2] - cb[0]) * size,
                (cb[3] - cb[1]) * size,
                'p',
              )
            : '') +
          D.text(0, 0, 'R', {
            ...t,
            cls: 'ps',
            extra: `stroke-width="${2 * cut}" stroke-linejoin="round"`,
          }) +
          rSvg
        );
      }
      return frame(
        logo,
        slant(s, 0, italic.l1) +
          slant(l2, y2, italic.l2) +
          uni +
          (rFront ? slant(front(), 0, italic.l1) : ''),
        Math.min(inkL, wx),
        Math.max(
          inkR + (italic.l1 ? slantDx(Hc) : italic.l2 ? slantDx(h2) : 0),
          wx + uw,
        ),
        uBase - uh,
        y2,
        0.06 * Hc,
      );
    };
    return logo;
  }
  def({
    id: 'B85',
    parent: 'B04',
    change: 'the real unicycle as the O, no Eiffel Tower, TA BILLE smaller',
    title: 'The unicycle is the O, TA BILLE smaller underneath',
    idea: "B04 with the real unicycle: its wheel is the O of ROULE (Montserrat Black), slightly overlapping the U, so the saddle hangs just over the top of the U. No Eiffel Tower. TA BILLE at half the height underneath, spaced so it runs from the R's left edge to the final E's right edge. Simplified: M44.",
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: 'geometric',
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: 'in-letter',
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '50%',
      tones: 1,
    },
    main: wheelO(),
    mark: mark(),
  });
  def({
    id: 'B86',
    parent: 'B85',
    change: 'R against the wheel, TA BILLE at two thirds of its size',
    title: 'The unicycle is the O, R against the wheel, TA BILLE at a third',
    idea: "B85 with the R brought against the unicycle, the wheel slightly overlapping the bowl of the R (by 6% of its diameter), and TA BILLE smaller: two thirds of B85's, a third of ROULE's height, still running from the left of the R to the right of the final E. Simplified: M44.",
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: 'geometric',
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({ ratio: 1 / 3, rOverlap: 0.06 }),
    mark: mark(),
  });
  def({
    id: 'B87',
    parent: 'B86',
    change: 'R closer still, letters taller against the unicycle',
    title: 'The unicycle is the O, letters up to the saddle',
    idea: 'B86 with the R closer still (the wheel overlaps its bowl by 12% of its diameter) and ROULE taller against the unicycle, about 8% taller than the wheel, so the bottom of the saddle sits just above the U (5% of the letter height), as the saddle clears the R in M44. TA BILLE at a third of the letter height, ends aligned. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: 'geometric',
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({ ratio: 1 / 3, rOverlap: 0.12, saddleGap: 0.05 }),
    mark: mark(),
  });
  def({
    id: 'B88',
    parent: 'B87',
    change: 'TA BILLE back to its B85 size',
    title: 'The unicycle is the O, letters up to the saddle, TA BILLE at half',
    idea: 'B87 with TA BILLE back to its B85 size, half the letter height, ends still aligned with the R and the final E. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: 'geometric',
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '50%',
      tones: 1,
    },
    main: wheelO({ ratio: 0.5, rOverlap: 0.12, saddleGap: 0.05 }),
    mark: mark(),
  });
  def({
    id: 'B89',
    parent: 'B87',
    change: 'R ULE in Big Shoulders Display Black',
    title: 'The unicycle is the O, R ULE in Big Shoulders',
    idea: 'B87 with R ULE in Big Shoulders Display Black, the narrow face of M44, so the main logo matches the simplified version. The wheel still nibbles the bowl of the R and the left of the U, the saddle just above the U; TA BILLE stays in Montserrat Black at a third of the height, running from the left of the R to the right of the final E. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      rOverlap: 0.12,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  def({
    id: 'B90',
    parent: 'B89',
    change: 'wheel eases off the R, TA BILLE closer to ROULE',
    title: 'The unicycle is the O, R ULE in Big Shoulders, lines closer',
    idea: 'B89 with the wheel eased off the R (it overlaps the bowl by 6% of its diameter instead of 12%) and still nibbling the U as before, and TA BILLE moved up closer to ROULE (a gap of 12% of the letter height instead of 22%). TA BILLE stays at a third of the height, as in B87. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      gap2: 0.12,
      rOverlap: 0.06,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  /* B91-B92: B90 with TA BILLE closer still (half the gap) and smaller. */
  for (const [id, ratio, smaller, share] of [
    ['B91', 2 / 9, 'a third', '22%'],
    ['B92', 1 / 4, 'a quarter', '25%'],
  ]) {
    def({
      id,
      parent: 'B90',
      change: `TA BILLE ${smaller} smaller, half the gap`,
      title: `The unicycle is the O, R ULE in Big Shoulders, TA BILLE ${smaller} smaller`,
      idea: `B90 with TA BILLE closer to ROULE (half the gap: 6% of the letter height) and ${smaller} smaller (${share} of ROULE's height instead of a third), ends still aligned with the R and the final E. Simplified: M44.`,
      tags: {
        pattern: 'P8',
        shape: 'landscape',
        type: ['condensed', 'geometric'],
        weight: 'black',
        text: ['stacked', 'line-2-small', 'ends-aligned'],
        unicycle: ['in-letter', 'overlaps-r'],
        skyline: 'none',
        letter: 'wheel-O',
        'line-2': share,
        tones: 1,
      },
      main: wheelO({
        ratio,
        gap2: 0.06,
        rOverlap: 0.06,
        saddleGap: 0.05,
        line1: { font: 'bigshoulders', weight: 900 },
      }),
      mark: mark(),
    });
  }
  def({
    id: 'B93',
    parent: 'B90',
    change: 'TA BILLE a third closer to ROULE',
    title:
      'The unicycle is the O, R ULE in Big Shoulders, TA BILLE a third closer',
    idea: 'B90 with TA BILLE a third closer to ROULE (a gap of 8% of the letter height instead of 12%), still at a third of the height, ends aligned with the R and the final E. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      gap2: 0.08,
      rOverlap: 0.06,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  def({
    id: 'B94',
    parent: 'B93',
    change: 'ULE eased off the wheel',
    title: 'The unicycle is the O, R ULE in Big Shoulders, ULE eased off',
    idea: 'B93 with ULE moved slightly away from the wheel: the wheel still overlaps the U, by 4% of its diameter instead of 8%. TA BILLE stretches to stay aligned with the R and the final E. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'overlaps-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      gap2: 0.08,
      rOverlap: 0.06,
      uOverlap: 0.04,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  def({
    id: 'B95',
    parent: 'B94',
    change: 'the R in front of the wheel, moved slightly right',
    title: 'The unicycle is the O, the R in front of the wheel',
    idea: "B94 with the R in front of the wheel instead of behind it, moved slightly right (it now covers 14% of the wheel's diameter instead of 6%). A thin paper cut separates the R from the wheel, and the R's counter is filled with paper, so the unicycle never shows through the R. Simplified: M44.",
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'behind-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      gap2: 0.08,
      rOverlap: 0.14,
      uOverlap: 0.04,
      rFront: true,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  def({
    id: 'B96',
    parent: 'B95',
    change: 'the R further over the wheel',
    title: 'The unicycle is the O, the R further over the wheel',
    idea: "B95 with the R moved slightly further right, over more of the wheel: it covers 20% of the wheel's diameter instead of 14%. Paper cut and opaque counter as in B95. Simplified: M44.",
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'behind-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({
      ratio: 1 / 3,
      gap2: 0.08,
      rOverlap: 0.2,
      uOverlap: 0.04,
      rFront: true,
      saddleGap: 0.05,
      line1: { font: 'bigshoulders', weight: 900 },
    }),
    mark: mark(),
  });
  /* B97-B100: B71 and B96 in italics: line 1 only, or both lines. */
  const B96 = {
    ratio: 1 / 3,
    gap2: 0.08,
    rOverlap: 0.2,
    uOverlap: 0.04,
    rFront: true,
    saddleGap: 0.05,
    line1: { font: 'bigshoulders', weight: 900 },
  };
  for (const [id, parent, both] of [
    ['B97', 'B71', false],
    ['B98', 'B71', true],
    ['B99', 'B96', false],
    ['B100', 'B96', true],
  ]) {
    const italic = { l1: true, l2: both };
    const which = both ? 'both lines' : 'ROULE';
    const b71 = parent === 'B71';
    def({
      id,
      parent,
      change: `${which} in italics`,
      title: `${b71 ? 'ROULE / TA BILLE in Exo 2 Black at a third' : 'The unicycle is the O, the R over the wheel'}, ${which} in italics`,
      idea: `${parent} with ${both ? 'both lines' : 'ROULE in italics, TA BILLE upright as it was'}${both ? ' in italics' : ''}: the letters lean right by ${SLANT}° about their baseline (an oblique, the same for every typeface). The unicycle is not slanted. The ends stay aligned at the baseline. Simplified: M44.`,
      tags: {
        pattern: b71 ? ['P2', 'P8'] : 'P8',
        shape: b71 ? 'wide' : 'landscape',
        type: b71
          ? ['condensed', 'squarish', 'italic']
          : ['condensed', 'geometric', 'italic'],
        text: [
          'stacked',
          'line-2-small',
          'ends-aligned',
          both ? 'italic-both' : 'italic-line-1',
        ],
        unicycle: b71 ? ['left', 'overlaps-r'] : ['in-letter', 'behind-r'],
        skyline: 'none',
        ...(b71 ? {} : { letter: 'wheel-O' }),
        'line-2': '33%',
        tones: 1,
      },
      main: b71
        ? squareLine('exo', 900, 1 / 3, -0.2, italic)
        : wheelO({ ...B96, italic }),
      mark: mark(),
    });
  }
  /* The two lines of B101: ROULE in Big Shoulders Display Black over TA
   * BILLE in Montserrat Black, natural spacing, TA BILLE as wide as ROULE.
   * Returns { s, inkL, W (ink width), y2 (baseline of line 2) }. */
  function plainLines(D, Hc) {
    const f1 = { font: 'bigshoulders', weight: 900 };
    const f2 = { font: 'montserrat', weight: 900 };
    const size = Hc / D.measure('R', f1.font, f1.weight).asc;
    const w1 = D.measure('ROULE', f1.font, f1.weight);
    const inkL = w1.left * size;
    const W = w1.ink * size;
    let s = D.text(0, 0, 'ROULE', { ...f1, size, anchor: 'start' });
    const w2 = D.measure('TA BILLE', f2.font, f2.weight);
    const size2 = W / w2.ink;
    const y2 = 0.08 * Hc + D.measure('T', f2.font, f2.weight).asc * size2;
    s += D.text(inkL - w2.left * size2, y2, 'TA BILLE', {
      ...f2,
      size: size2,
      anchor: 'start',
    });
    return { s, inkL, W, y2 };
  }

  /* The two lines of B71 without its unicycle: ROULE as in M44, TA BILLE in
   * Exo 2 Black at a third of the height, spaced to run from the left of
   * the R to the right of the final E. */
  function b71Lines(D) {
    const w = uniWord(D, 'ROULE', M44);
    const font = 'exo';
    const weight = 900;
    const h2 = M44.Hc / 3;
    const size2 = h2 / D.measure('T', font, weight).asc;
    const y2 = 0.08 * M44.Hc + h2;
    return {
      s:
        w.letters +
        spreadLine(D, 'TA BILLE', font, weight, size2, w.inkL, w.inkR, y2),
      inkL: w.inkL,
      W: w.inkR - w.inkL,
      y2,
    };
  }

  /* B101-B102: B96 without the unicycle in the word. ROULE (Big Shoulders
   * Display Black, plain O, natural spacing) over TA BILLE (Montserrat
   * Black, natural spacing, sized so both lines have the same width), with
   * the skyline on top of ROULE: left half, the unicycle standing on the
   * ground line, right half. mode 'centred': the skyline is narrower than
   * ROULE and centred over it; 'justified': the skyline spans ROULE, the gap
   * around the unicycle taking up the difference.
   * o.detached: the halves stand apart (no ground line across the gap) and
   * the unicycle stands on its own, o.uniGap above ROULE; o.skyGap: the gap
   * between ROULE and the ground line. Both are shares of the letter height.
   * o.air: the space on each side of the unicycle in the gap, a share of its
   * width (default 0.2; the skyline keeps the size set with 0.2).
   * o.lines: the two lines of text (default plainLines). */
  function skyWord(mode, o = {}) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const A = window.RTB_ASSETS;
      const Hc = 60;
      const lines = (o.lines || plainLines)(D, Hc);
      const { inkL, W, y2 } = lines;
      let s = lines.s;
      // Skyline and unicycle: the unicycle at 70% of the letter height, the
      // skyline scaled so that, centred, it spans 85% of ROULE with the
      // unicycle and a little air on each side of it in the gap.
      const uh = 0.7 * Hc;
      const uw = D.uniSize(uh)[0];
      const halves =
        A.skyL.box[2] - A.skyL.box[0] + (A.skyR.box[2] - A.skyR.box[0]);
      const air = 0.2 * uw;
      const sc = (0.85 * W - uw - 2 * air) / halves;
      const gapW =
        mode === 'justified' ? W - halves * sc : uw + 2 * (o.air ?? 0.2) * uw;
      const total = halves * sc + gapW;
      const x0 = inkL + (W - total) / 2;
      const yG = -Hc - (o.skyGap ?? 0.1) * Hc; // bottom of the ground line
      const z = D.skySize({ s: sc, gap: gapW / sc });
      s += D.skyF({
        x: x0,
        y: yG,
        s: sc,
        gap: gapW / sc,
        anchor: 'bl',
        bridge: !o.detached,
      });
      const gx = x0 + (A.skyL.box[2] - A.skyL.box[0]) * sc + gapW / 2;
      const uBase = o.detached ? -Hc - o.uniGap * Hc : yG - z.ground;
      s += D.uniF({ x: gx - uw / 2, y: uBase, h: uh, anchor: 'bl' });
      return frame(
        logo,
        s,
        inkL,
        inkL + W,
        Math.min(yG - z.h, uBase - uh),
        y2,
        0.06 * Hc,
      );
    };
    return logo;
  }
  for (const [id, mode, how] of [
    ['B101', 'centred', 'centred over ROULE, with blank space on each side'],
    [
      'B102',
      'justified',
      'justified to the width of ROULE, the gap around the unicycle taking up the difference',
    ],
  ]) {
    def({
      id,
      parent: 'B96',
      change: `no unicycle in the word, skyline with the unicycle on top, ${mode}`,
      title: `ROULE / TA BILLE under the skyline, ${mode}`,
      idea: `B96 with the unicycle taken out of the word: ROULE with a plain O over TA BILLE, both with their natural letter spacing, TA BILLE sized to the width of ROULE. On top of ROULE, the skyline split in two with the unicycle standing on the ground line between the halves, ${how}. Simplified: M44.`,
      tags: {
        pattern: 'P8',
        shape: 'landscape',
        type: ['condensed', 'geometric'],
        weight: 'black',
        text: ['stacked', 'ends-aligned'],
        unicycle: 'in-skyline',
        skyline: ['split', mode],
        tones: 1,
      },
      main: skyWord(mode),
      mark: mark(),
    });
  }
  def({
    id: 'B103',
    parent: 'B101',
    change: 'skyline halves detached and raised, unicycle lower',
    title: 'ROULE / TA BILLE under the skyline, halves detached',
    idea: 'B101 with the two halves of the skyline detached (no ground line across the gap) and raised slightly (18% of the letter height above ROULE instead of 10%), and the unicycle, standing on its own between them, brought down closer to the U (6% of the letter height above it). Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'ends-aligned'],
      unicycle: 'in-skyline',
      skyline: ['split', 'centred', 'detached'],
      tones: 1,
    },
    main: skyWord('centred', { detached: true, skyGap: 0.18, uniGap: 0.06 }),
    mark: mark(),
  });
  def({
    id: 'B104',
    parent: 'B103',
    change: 'skyline closer to the unicycle and lowered',
    title: 'ROULE / TA BILLE under the skyline, halves close to the unicycle',
    idea: 'B103 with the skyline halves brought in close to the unicycle (5% of its width of space on each side instead of 20%; the halves keep their size) and lowered a little: the gap between ROULE and the ground line is a third smaller (12% of the letter height instead of 18%). The unicycle stays where it was, 6% of the letter height above the U. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'geometric'],
      weight: 'black',
      text: ['stacked', 'ends-aligned'],
      unicycle: 'in-skyline',
      skyline: ['split', 'centred', 'detached'],
      tones: 1,
    },
    main: skyWord('centred', {
      detached: true,
      skyGap: 0.12,
      uniGap: 0.06,
      air: 0.05,
    }),
    mark: mark(),
  });
  def({
    id: 'B105',
    parent: 'B104',
    change: "B71's two lines, TA under the R",
    title: 'ROULE / TA BILLE as in B71 under the skyline',
    idea: 'B104 with the two lines of B71: ROULE in Big Shoulders Display Black as in M44, TA BILLE in Exo 2 Black at a third of the height, now starting under the left edge of the R (there is no wheel to clear) and spaced to end under the final E. Skyline and unicycle as in B104. Simplified: M44.',
    tags: {
      pattern: ['P2', 'P8'],
      shape: 'landscape',
      type: ['condensed', 'squarish'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned', 'justified'],
      unicycle: 'in-skyline',
      skyline: ['split', 'centred', 'detached'],
      'line-2': '33%',
      tones: 1,
    },
    main: skyWord('centred', {
      detached: true,
      skyGap: 0.12,
      uniGap: 0.06,
      air: 0.05,
      lines: b71Lines,
    }),
    mark: mark(),
  });
  /* The original skyline (skyline.originale.svg, its own unicycle in the
   * right half), the halves connected: the right half slides left until its
   * ground line meets the left half's, and a strip of ground line covers the
   * joint. Drawn as it is otherwise, only moved and scaled. Holes are backed
   * with paper: under the buildings, the outline copied downwards (as for
   * the other skyline); inside the wheel, a paper disc stopped at the ground.
   * x: left edge, y: bottom of the ground line, w: total width. */
  function skyOrig(D, x, y, w) {
    const O = window.RTB_ASSETS.skyO;
    const join = 30; // overlap of the two ground lines, in asset units
    const dx = O.leftEnd - O.rightStart + join;
    const k = w / (O.box[2] + dx - O.box[0]);
    const [gt, gb] = O.ground;
    const top = O.box[1];
    const base = O.box[3];
    const P = D.uid('sko');
    const SW = D.uid('skw');
    const CL = D.uid('skl');
    const CR = D.uid('skr');
    const GC = D.uid('skg');
    let copies = '';
    for (let dy = 0; dy <= base - top; dy += 6)
      copies += `<use href="#${P}" y="${dy}"/>`;
    const band = (x0, x1) =>
      `<rect x="${x0}" y="${top - 10}" width="${x1 - x0}" height="${base - top + 20}"/>`;
    let s =
      `<defs><path id="${P}" d="${O.d}"/></defs>` +
      `<clipPath id="${SW}">${copies}</clipPath>` +
      `<clipPath id="${CL}">${band(O.box[0] - 10, O.split)}</clipPath>` +
      `<clipPath id="${CR}">${band(O.split, O.box[2] + 10)}</clipPath>` +
      `<clipPath id="${GC}"><rect x="${O.box[0]}" y="${top}" width="${O.box[2] - O.box[0]}" height="${gb - top}"/></clipPath>`;
    const back = ([a, e]) =>
      `<rect class="p" x="${a}" y="${top}" width="${e - a}" height="${gb - top}" clip-path="url(#${SW})"/>`;
    const ink = `<path class="i" d="${O.d}"/>`;
    s += `<g clip-path="url(#${CL})">${back(O.backs[0])}${ink}</g>`;
    s +=
      `<g transform="translate(${dx} 0)"><g clip-path="url(#${CR})">${back(O.backs[1])}` +
      `<circle class="p" cx="${O.wheel.cx}" cy="${O.wheel.cy}" r="${O.wheel.r}" clip-path="url(#${GC})"/>${ink}</g></g>`;
    s += D.rect(
      O.leftEnd - join,
      gt,
      O.rightStart + dx - O.leftEnd + 2 * join,
      gb - gt,
      'i',
    );
    return {
      svg: `<g transform="translate(${x} ${y}) scale(${k}) translate(${-O.box[0]} ${-base})">${s}</g>`,
      h: (base - top) * k,
    };
  }

  /* B106: B105 with the original skyline, connected, centred over ROULE in
   * place of the fixed skyline and unicycle. */
  function skyOrigWord(share = 0.85, skyGap = 0.12) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const Hc = M44.Hc;
      const lines = b71Lines(D);
      const w = share * lines.W;
      const y = -Hc - skyGap * Hc;
      const sky = skyOrig(D, lines.inkL + (lines.W - w) / 2, y, w);
      return frame(
        logo,
        lines.s + sky.svg,
        lines.inkL,
        lines.inkL + lines.W,
        y - sky.h,
        lines.y2,
        0.06 * Hc,
      );
    };
    return logo;
  }
  def({
    id: 'B106',
    parent: 'B105',
    change:
      'the original skyline, connected, in place of the skyline and unicycle',
    title: 'ROULE / TA BILLE as in B71 under the original skyline',
    idea: 'B105 with the fixed skyline and unicycle replaced by the original skyline (skyline.originale.svg), whose right half carries its own unicycle: the two halves connected (the right half slides left until the ground lines meet) and centred on top of ROULE, 85% of its width. Simplified: M44.',
    tags: {
      pattern: ['P2', 'P8'],
      shape: 'landscape',
      type: ['condensed', 'squarish'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned', 'justified'],
      unicycle: 'in-skyline',
      skyline: ['original', 'connected', 'centred'],
      'line-2': '33%',
      tones: 1,
    },
    main: skyOrigWord(),
    mark: mark(),
  });
  def({
    id: 'B107',
    parent: 'B96',
    change: 'TA BILLE in Exo 2 Black, as in B71',
    title: 'The unicycle is the O, the R over the wheel, TA BILLE in Exo 2',
    idea: 'B96 with TA BILLE in Exo 2 Black, as in B71, instead of Montserrat Black: still a third of the letter height, running from the left of the R to the right of the final E. Simplified: M44.',
    tags: {
      pattern: 'P8',
      shape: 'landscape',
      type: ['condensed', 'squarish'],
      weight: 'black',
      text: ['stacked', 'line-2-small', 'ends-aligned'],
      unicycle: ['in-letter', 'behind-r'],
      skyline: 'none',
      letter: 'wheel-O',
      'line-2': '33%',
      tones: 1,
    },
    main: wheelO({ ...B96, line2: { font: 'exo', weight: 900 } }),
    mark: mark(),
  });
})();
