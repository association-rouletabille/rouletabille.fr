/* Path A, round 2: the stamp rebuilt with the fixed unicycle and skyline
 * (shared/assets.js), bold type, and a bigger unicycle. Nothing else is
 * drawn but the circle and the type. */
(function () {
  const def = (o) => RTB.define({ round: 2, ...o });
  const T = (D, x, y, s, size, font, o = {}) =>
    D.text(x, y, s, { size, font, ...o });

  /* Skyline with TA centred in the gap between the halves.
   * w: total width, y: ground line (bottom edge). */
  function band(D, w, y, ta, o = {}) {
    const z = D.skySize({ w });
    const A = window.RTB_ASSETS;
    const gapMid =
      (A.skyL.box[2] - A.skyL.box[0] + (A.skyR.box[0] - A.skyL.box[2]) / 2) *
        z.s -
      w / 2;
    let s = D.skyF({
      x: -gapMid + (o.dx || 0),
      y,
      w,
      cls: o.cls,
      back: o.back,
    });
    if (ta)
      s += T(D, o.dx || 0, y, 'TA', ta.size, ta.font, {
        len: ta.len,
        weight: ta.weight,
        cls: ta.cls,
      });
    return s;
  }

  /* Reduced version: the unicycle alone in the ring. */
  const ringUni = (D, o = {}) =>
    D.circle(0, 0, 98, o.fill || 'p') +
    D.ring(0, 0, 98, o.ring || 10) +
    D.uniF({
      x: o.x ?? -4,
      y: o.y ?? 62,
      h: o.h || 118,
      rot: o.rot ?? 0,
      cls: o.cls,
    });

  def({
    id: 'A25',
    title: 'The stamp, rebuilt',
    idea: 'The current layout kept, with the fixes and nothing else: thicker ring, ROULE and BILLE in a black grotesque (Archivo Black) three times heavier, the fixed skyline with TA centred in its gap, and the unicycle twice as big, standing on the ring at the right where it used to end the skyline. The reference for every other option.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'ring',
      type: 'heavy-grotesque',
      text: 'arc',
      unicycle: 'right',
      skyline: 'split',
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.ringText(0, 0, 62, 87, 'ROULE', 'BILLE', {
          font: 'archivo',
          cap: 0.8,
          spanTop: 100,
          spanBottom: 104,
        }) +
        band(D, 158, 14, { size: 30, font: 'archivo', len: 34 }, { dx: -10 }) +
        D.uniF({ x: 72, y: 14, h: 50, rot: 0 }),
    },
    mark: { vb: [200, 200], draw: (D) => ringUni(D) },
  });

  def({
    id: 'A26',
    title: 'No circle: the words are the ring',
    idea: 'Your idea from the plan: the drawn circle is gone and ROULE / BILLE move out to the edge, in a tall condensed face (Anton) so the letters are big; their arcs draw the round outline. The skyline gets the full width of the stamp, TA in its gap, and the unicycle rides on top of TA.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'text-ring',
      type: 'condensed',
      text: 'arc',
      unicycle: 'on-ta',
      skyline: 'split',
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ringText(0, 0, 66, 99, 'ROULE', 'BILLE', {
          font: 'anton',
          cap: 0.9,
          spanTop: 80,
          spanBottom: 86,
        }) +
        band(D, 196, 22, { size: 36, font: 'anton', len: 34 }) +
        D.uniF({ x: 0, y: -11, h: 50, rot: 0 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ringText(0, 0, 66, 99, 'RTB', 'PARIS', {
          font: 'anton',
          spanTop: 80,
          spanBottom: 100,
        }) +
        D.uniF({ x: -2, y: 50, h: 100, rot: 0 }),
    },
  });

  def({
    id: 'A27',
    title: "The unicycle takes TA's place",
    idea: 'The unicycle moves into the gap between the two halves of the skyline, which is widened for it, and stands on the ground line now running across. TA drops under the line, under the wheel. The unicycle becomes the centre of the stamp, as big as the landmarks. Squarish type (Russo One).',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      text: 'arc',
      unicycle: 'centre',
      skyline: ['joined', 'wide-gap'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 7) +
        D.ringText(0, 0, 64, 88, 'ROULE', 'BILLE', {
          font: 'russo',
          cap: 0.8,
          spanTop: 106,
          spanBottom: 106,
        }) +
        D.skyF({ x: 0, y: 12, w: 178, gap: 760, bridge: true }) +
        D.uniF({
          x: -4,
          y: 12 - D.skySize({ w: 178, gap: 760 }).ground,
          h: 60,
          rot: 0,
        }) +
        T(D, 0, 40, 'TA', 24, 'russo', { len: 30 }),
    },
    mark: { vb: [200, 200], draw: (D) => ringUni(D, { rot: 0 }) },
  });

  def({
    id: 'A28',
    title: 'Solid stamp, reversed',
    idea: 'The same stamp printed reversed: a solid ink disc, everything inside it in paper, like a wax seal or a badge. Reads from much further away than the outline version, and protects itself on any background with no extra outline. Wide geometric type (League Spartan).',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'disc',
      type: 'geometric',
      text: 'arc',
      unicycle: 'right',
      skyline: 'split',
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'i') +
        D.ringText(0, 0, 60, 88, 'ROULE', 'BILLE', {
          font: 'spartan',
          weight: 900,
          cls: 'p',
          cap: 0.8,
          spanTop: 100,
          spanBottom: 108,
        }) +
        band(
          D,
          156,
          14,
          { size: 30, font: 'spartan', weight: 900, len: 34, cls: 'p' },
          { dx: -10, cls: 'p', back: 'i' },
        ) +
        D.uniF({ x: 70, y: 14, h: 48, rot: 0, cls: 'p', back: 'i' }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'i') +
        D.uniF({ x: -4, y: 62, h: 118, rot: 0, cls: 'p', back: 'i' }),
    },
  });

  def({
    id: 'A29',
    title: 'Riding on top of the badge',
    idea: 'A thick ink band with ROULE / BILLE knocked out in paper, the classic club badge. Inside: the skyline and TA, nothing else. The unicycle has left the inside and rides on top of the badge, cut out by a paper outline, as if the stamp were a ball it balances on. The badge stays clean and the rider is twice as big.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'band',
      type: 'heavy-grotesque',
      text: 'arc',
      unicycle: 'outside',
      skyline: 'split',
      tones: 1,
    },
    main: {
      vb: [200, 280],
      draw: (D) =>
        D.g(
          D.circle(0, 0, 92, 'i') +
            D.circle(0, 0, 62, 'p') +
            D.ringText(0, 0, 67, 87, 'ROULE', 'BILLE', {
              font: 'archivo',
              cls: 'p',
              cap: 0.8,
              spanTop: 92,
              spanBottom: 100,
            }) +
            band(
              D,
              116,
              12,
              { size: 24, font: 'archivo', len: 28 },
              { dx: -2 },
            ) +
            D.uniF({ x: 0, y: -91, h: 76, rot: 0, outline: 3 }),
          'transform="translate(0 40)"',
        ),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'i') +
        D.circle(0, 0, 76, 'p') +
        D.uniF({ x: -4, y: 50, h: 100, rot: 0 }),
    },
  });

  def({
    id: 'A30',
    title: 'Name on top, Paris across, unicycle below',
    idea: 'The whole name on one arc over the top, ROULE TA BILLE, in a wide black face (Unbounded); the skyline, halves joined, crosses the stamp edge to edge as its horizon; under the horizon, in the lower half that used to hold BILLE, a big unicycle. Three clear layers: name, city, rider.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'ring',
      type: 'wide-heavy',
      text: 'arc-one',
      unicycle: 'below',
      skyline: 'joined',
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.arcText(0, 0, 70, 'ROULE TA BILLE', {
          font: 'unbounded',
          weight: 900,
          size: 18,
          span: 164,
        }) +
        D.skyF({ x: 0, y: 8, w: 186, gap: 180, bridge: true }) +
        D.uniF({ x: -6, y: 90, h: 76, rot: 0 }),
    },
    mark: { vb: [200, 200], draw: (D) => ringUni(D, { ring: 8 }) },
  });

  def({
    id: 'A31',
    title: 'Half stamp standing on Paris',
    idea: 'The stamp cut in half: the arc of ROULE TA BILLE over the top, and the skyline as the flat bottom edge, its ground line closing the shape. A dome, or a rising sun, sitting on the city. The unicycle stands in the middle on the ground line. The shape is wider than tall, so it fits a header better than a disc.',
    tags: {
      pattern: 'P1',
      shape: 'half-round',
      frame: 'arch',
      type: 'heavy-grotesque',
      text: 'arc-one',
      unicycle: 'centre',
      skyline: ['joined', 'base'],
      tones: 1,
    },
    main: {
      vb: [200, 112],
      draw: (D) => {
        const y = 52;
        return (
          D.path(`M -98 ${y} A 98 98 0 0 1 98 ${y} Z`, 'p') +
          D.path(
            `M -98 ${y} A 98 98 0 0 1 98 ${y}`,
            'is',
            'stroke-width="6" fill="none"',
          ) +
          D.arcText(0, y, 68, 'ROULE TA BILLE', {
            font: 'archivo',
            size: 21,
            span: 150,
          }) +
          D.skyF({ x: 0, y: y + 3, w: 200, gap: 560, bridge: true }) +
          D.uniF({
            x: -2,
            y: y + 3 - D.skySize({ w: 200, gap: 560 }).ground,
            h: 50,
            rot: 0,
          })
        );
      },
    },
    mark: {
      vb: [200, 112],
      draw: (D) =>
        D.path('M -98 52 A 98 98 0 0 1 98 52 Z', 'p') +
        D.path('M -98 52 A 98 98 0 0 1 98 52 Z', 'is', 'stroke-width="8"') +
        D.uniF({ x: -2, y: 48, h: 84, rot: 0 }),
    },
  });

  def({
    id: 'A32',
    title: 'Tilted middle band',
    idea: 'A25 with one change: the middle band (skyline, TA and unicycle) rotated up by 10° inside a level ring, as if the city were a slope the rider climbs. Motion without adding anything. Rounded type (Fredoka) for a lighter, friendlier voice.',
    tags: {
      pattern: ['P1', 'P10'],
      shape: 'round',
      frame: 'ring',
      type: 'rounded',
      text: 'arc',
      unicycle: 'right',
      skyline: ['split', 'tilted'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.ringText(0, 0, 64, 90, 'ROULE', 'BILLE', {
          font: 'fredoka',
          weight: 700,
          cap: 0.75,
          spanTop: 100,
          spanBottom: 104,
        }) +
        D.g(
          band(
            D,
            150,
            14,
            { size: 30, font: 'fredoka', weight: 700, len: 36 },
            { dx: -10 },
          ) + D.uniF({ x: 70, y: 14, h: 46, rot: 10 }),
          'transform="rotate(-10)"',
        ),
    },
    mark: { vb: [200, 200], draw: (D) => ringUni(D, { rot: 0 }) },
  });

  /* ---------- Round 3: no circle, wide type draws the round shape ----------
   * ROULE spreads over the top half, TA BILLE over the bottom half; TA
   * has left the middle, so the skyline halves are joined there and the
   * unicycle stands in the gap. Each option changes one thing. */
  const def3 = (o) => RTB.define({ round: 3, ...o });

  // f: { font, weight, stretch, cap, top, bottom (spans), rIn, rOut }
  function wideRing(D, f, o = {}) {
    const extra = f.stretch ? `font-stretch="${f.stretch}"` : '';
    const rIn = f.rIn ?? 66;
    const rOut = f.rOut ?? 99;
    const size = (rOut - rIn) / (f.cap || 0.74);
    const t = { font: f.font, weight: f.weight, size, ls: f.ls, fit: 'size' };
    let s = D.circle(0, 0, 99, 'p');
    s += D.arcText(0, 0, rIn, 'ROULE', {
      ...t,
      side: 'top',
      span: f.top ?? 150,
      extra,
    });
    // o.taGrey: TA in grey, BILLE in ink, one fitted run.
    s += D.arcText(0, 0, rOut, 'TA\u2002BILLE', {
      ...t,
      side: 'bottom',
      span: f.bottom ?? 128,
      extra,
      parts: o.taGrey
        ? [
            ['TA', 'g1'],
            ['\u2002BILLE', null],
          ]
        : null,
    });
    s += middle(D, o);
    return s;
  }

  // The middle: skyline halves joined, unicycle standing in the gap.
  function middle(D, o = {}) {
    const w = o.w ?? 196;
    const gap = o.gap ?? 760;
    const y = o.y ?? 7;
    const z = D.skySize({ w, gap });
    return (
      D.skyF({ x: 0, y, w, gap, bridge: true, cls: o.skyCls }) +
      D.uniF({ x: o.ux ?? -3, y: y - z.ground, h: o.uh ?? 52, rot: o.rot ?? 0 })
    );
  }

  // Simplified: RTB over the top in the same face, the unicycle under it.
  const wideMark = (f) => ({
    vb: [200, 200],
    draw: (D) => {
      const extra = f.stretch ? `font-stretch="${f.stretch}"` : '';
      const size = 35 / (f.cap || 0.74);
      return (
        D.circle(0, 0, 99, 'p') +
        D.arcText(0, 0, 66, 'RTB', {
          font: f.font,
          weight: f.weight,
          size,
          side: 'top',
          span: 110,
          extra,
          fit: 'size',
        }) +
        D.uniF({ x: -4, y: 88, h: 128, rot: 0 })
      );
    },
  });

  const WIDE = [
    [
      'A33',
      'Archivo, expanded',
      'Archivo Black at its widest (125%): the reference of the series.',
      { font: 'archivox', weight: 900, stretch: '125%', cap: 0.74 },
      'wide-grotesque',
    ],
    [
      'A34',
      'Krona One',
      'Krona One: wide and geometric, flat terminals, a calm and modern voice.',
      { font: 'krona', cap: 0.74 },
      'wide-geometric',
    ],
    [
      'A35',
      'Unbounded',
      'Unbounded Black: wide, rounded corners, heavy; playful but still sporty.',
      { font: 'unbounded', weight: 900, cap: 0.74 },
      'wide-rounded',
    ],
    [
      'A36',
      'Rubik Mono One',
      'Rubik Mono One: monospaced, every letter the same width, so ROULE and TA BILLE share one rhythm.',
      { font: 'rubikmono', cap: 0.74 },
      'wide-mono',
    ],
    [
      'A37',
      'Lexend Zetta',
      'Lexend Zetta Black: extremely wide, almost square letters; the arcs read as a solid ring.',
      { font: 'zetta', weight: 900, cap: 0.74 },
      'extra-wide',
    ],
    [
      'A38',
      'Syncopate',
      'Syncopate Bold: wide, capitals only, a lighter stroke; tests whether a less heavy ring lets the middle breathe.',
      { font: 'syncopate', weight: 700, cap: 0.74 },
      'wide-light',
    ],
    [
      'A39',
      'Dela Gothic One',
      'Dela Gothic One: very heavy, square-ish and slightly condensed counters; the darkest ring of the series.',
      { font: 'dela', cap: 0.74 },
      'wide-black',
    ],
    [
      'A40',
      'Michroma',
      'Michroma: wide, squared, technical (the family of the logo3.svg trials), regular weight.',
      { font: 'michroma', cap: 0.74 },
      'wide-squared',
    ],
  ];
  for (const [id, title, idea, f, type] of WIDE) {
    def3({
      id,
      title: `Wide ring: ${title}`,
      idea: `No circle: ROULE spreads over the top half and TA BILLE over the bottom half, their arcs draw the round shape. TA has left the middle, so the two skyline halves are joined and the unicycle stands between them. ${idea}`,
      tags: {
        pattern: 'P1',
        shape: 'round',
        frame: 'text-ring',
        type,
        text: 'arc-wide',
        unicycle: 'centre',
        skyline: 'joined',
        tones: 1,
      },
      main: { vb: [200, 200], draw: (D) => wideRing(D, f) },
      mark: wideMark(f),
    });
  }

  const ARCH = WIDE[0][3];
  def3({
    id: 'A41',
    parent: 'A33',
    change: 'TA in grey',
    title: 'Wide ring, TA in grey',
    idea: 'A33 with one change: TA in grey, so the eye reads ROULE … BILLE first and TA joins them.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'text-ring',
      type: 'wide-grotesque',
      text: ['arc-wide', 'ta-grey'],
      unicycle: 'centre',
      skyline: 'joined',
      tones: 2,
    },
    main: { vb: [200, 200], draw: (D) => wideRing(D, ARCH, { taGrey: true }) },
    mark: wideMark(ARCH),
  });

  def3({
    id: 'A42',
    parent: 'A33',
    change: 'bigger unicycle, grey skyline',
    title: 'Wide ring, unicycle first',
    idea: 'A33 with one change: the unicycle half again as big, standing in front of the skyline, which goes grey behind it. The rider is the subject, Paris the backdrop.',
    tags: {
      pattern: 'P1',
      shape: 'round',
      frame: 'text-ring',
      type: 'wide-grotesque',
      text: 'arc-wide',
      unicycle: ['centre', 'in-front'],
      'unicycle-size': 'hero',
      skyline: ['joined', 'behind'],
      tones: 2,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        wideRing(D, ARCH, { skyCls: 'g2', gap: 300, uh: 62, y: 7, w: 196 }),
    },
    mark: wideMark(ARCH),
  });

  /* ---------- Round 4: unicycle in the centre, skyline split around it ----------
   * Same wide ring as A33 (Archivo expanded). The two halves of the
   * skyline sit left and right of the unicycle, with no ground line under
   * it. The unicycle keeps its own lean. */
  const def4 = (o) => RTB.define({ round: 4, ...o });

  /* o: uh (unicycle height), y (ground line), s (skyline scale), parts
   * ('LR' | 'RL'), pad (space each side of the unicycle), tilt (degrees: the
   * halves slope down away from the centre), drop (halves lower than the
   * unicycle's base), skyCls. */
  function split(D, o = {}) {
    const A = window.RTB_ASSETS;
    const U = A.uni.box;
    const uh = o.uh ?? 60;
    const us = uh / (U[3] - U[1]);
    const uw = (U[2] - U[0]) * us;
    const hubOff = (A.uni.hub[0] - (U[0] + U[2]) / 2) * us; // hub left of the box centre
    const y = o.y ?? 22;
    const pad = o.pad ?? 3;
    const s = o.s ?? 0.1;
    const parts = o.parts || 'LR';
    const drop = o.drop ?? 0;
    const half = (k, side) =>
      D.skyF({
        parts: k,
        s,
        x: side * (uw / 2 + pad),
        y: y + drop,
        anchor: side < 0 ? 'br' : 'bl',
        rot: side * (o.tilt || 0),
        cls: o.skyCls,
      });
    const z = D.skySize({ s, parts: 'L' });
    return (
      half(parts[0], -1) +
      half(parts[1], 1) +
      D.uniF({ x: hubOff, y: y - (o.lift ?? z.ground), h: uh, cls: o.uniCls })
    );
  }

  const ring4 = (D, o) => {
    const f = ARCH;
    const extra = `font-stretch="${f.stretch}"`;
    const size = 33 / f.cap;
    const t = { font: f.font, weight: f.weight, size, fit: 'size', extra };
    return (
      D.circle(0, 0, 99, 'p') +
      D.arcText(0, 0, 66, 'ROULE', { ...t, side: 'top', span: o.top ?? 150 }) +
      D.arcText(0, 0, 99, 'TA\u2002BILLE', {
        ...t,
        side: 'bottom',
        span: o.bottom ?? 128,
      }) +
      split(D, o)
    );
  };

  const SPLIT = [
    [
      'A43',
      'Split skyline, unicycle between',
      'The two halves of the skyline pulled apart, the unicycle standing alone in the centre between them, at the same ground level. No ground line under the unicycle: it is not part of the city, it is in front of it.',
      { uh: 60, s: 0.1 },
      {},
    ],
    [
      'A44',
      'Halves swapped',
      'A43 with the halves swapped: Arc de Triomphe and pyramid on the left, Sacré-Cœur and the Eiffel Tower on the right. The Eiffel Tower now stands next to the unicycle, the two tallest shapes side by side.',
      { uh: 60, s: 0.1, parts: 'RL' },
      { change: 'halves swapped' },
    ],
    [
      'A45',
      'Bigger unicycle, smaller city',
      'A43 with the unicycle a third bigger and the skyline smaller, so the rider clearly leads and the landmarks frame it.',
      { uh: 72, s: 0.078, y: 28 },
      { change: 'bigger unicycle, smaller skyline' },
    ],
    [
      'A46',
      'City on a hill',
      'A43 with the two halves tilted down by 12°, away from the centre: the city follows the curve of a hill, or of the globe, and the unicycle rides over the top.',
      { uh: 60, s: 0.1, tilt: 12, y: 18 },
      { change: 'halves tilted' },
    ],
    [
      'A47',
      'Unicycle raised above the city',
      'A43 with the halves dropped: the unicycle stands higher than the skyline, which reads as a horizon behind and below it.',
      { uh: 60, s: 0.092, drop: 12, y: 16, lift: 0 },
      { change: 'halves lower' },
    ],
    [
      'A48',
      'Grey city, black rider',
      'A43 with the skyline in light grey and the unicycle in ink: the tone, not the size, makes the rider the subject.',
      { uh: 60, s: 0.1, skyCls: 'g2' },
      { change: 'skyline grey' },
    ],
  ];
  for (const [id, title, idea, o, meta] of SPLIT) {
    def4({
      id,
      title,
      idea,
      ...(meta.change ? { parent: 'A43', change: meta.change } : {}),
      tags: {
        pattern: 'P1',
        shape: 'round',
        frame: 'text-ring',
        type: 'wide-grotesque',
        text: 'arc-wide',
        unicycle: 'centre',
        skyline: [
          'split-around',
          ...(o.parts === 'RL' ? ['swapped'] : []),
          ...(o.tilt ? ['tilted'] : []),
        ],
        tones: o.skyCls ? 2 : 1,
      },
      main: { vb: [200, 200], draw: (D) => ring4(D, o) },
      mark: wideMark(ARCH),
    });
  }

  /* ---------- Round 5: unicycle centred, skyline halves in the side gaps ----------
   * From A44 (halves swapped: Arc and pyramid on the left, Sacré-Cœur and the
   * Eiffel Tower on the right). The unicycle's box is centred on the circle.
   * Each half is centred vertically in the gap between the two words on its
   * side (R / T on the left, E / E on the right) and its outer end touches
   * the circle around the logo. */
  const def5 = (o) => RTB.define({ round: 5, ...o });
  const TOP = 150;
  const BOTTOM = 128;
  const RAD = 98.5; // circle the outer ends touch (the type reaches 99)

  function centred(D, o = {}) {
    const A = window.RTB_ASSETS;
    const U = A.uni.box;
    const uh = o.uh ?? 64;
    const uw = ((U[2] - U[0]) * uh) / (U[3] - U[1]);
    const pad = o.pad ?? 4;
    // Centre of the side gaps: halfway between the elevation where ROULE ends
    // and the one where TA BILLE starts, on the middle of the text band.
    const ec = (90 - TOP / 2 - (90 - BOTTOM / 2)) / 2;
    const yGap = -82 * Math.sin((ec * Math.PI) / 180);
    const [gt, gb] = A.ground;
    const dims = (k) => {
      const P = k === 'L' ? A.skyL : A.skyR;
      return { w: P.box[2] - P.box[0], h: gb - P.box[1] };
    };
    // For a scale s: ground bottom (half centred on yGap) and outer end x.
    const place = (k, s) => {
      const d = dims(k);
      const yb = yGap + (d.h * s) / 2;
      const yMid = yb - ((gb - gt) * s) / 2;
      return { yb, X: Math.sqrt(RAD * RAD - yMid * yMid) };
    };
    const fit = (k) => {
      let s = 0.1;
      for (let n = 0; n < 6; n++)
        s = (place(k, s).X - uw / 2 - pad) / dims(k).w;
      return s;
    };
    const left = 'R';
    const right = 'L';
    let sl = fit(left);
    let sr = fit(right);
    if (!o.fill) sl = sr = Math.min(sl, sr);
    const pl = place(left, sl);
    const pr = place(right, sr);
    return (
      D.skyF({
        parts: left,
        s: sl,
        x: -pl.X,
        y: pl.yb,
        anchor: 'bl',
        cls: o.skyCls,
      }) +
      D.skyF({
        parts: right,
        s: sr,
        x: pr.X,
        y: pr.yb,
        anchor: 'br',
        cls: o.skyCls,
      }) +
      D.uniF({ x: 0, y: o.uy ?? 0, h: uh, anchor: 'c' })
    );
  }

  const ring5 = (D, o) => {
    const f = ARCH;
    const t = {
      font: f.font,
      weight: f.weight,
      size: 33 / f.cap,
      fit: 'size',
      extra: `font-stretch="${f.stretch}"`,
    };
    return (
      D.circle(0, 0, 99, 'p') +
      D.arcText(0, 0, 66, 'ROULE', { ...t, side: 'top', span: TOP }) +
      D.arcText(0, 0, 99, 'TA\u2002BILLE', {
        ...t,
        side: 'bottom',
        span: BOTTOM,
      }) +
      centred(D, o)
    );
  };

  /* Simplified: R, T, B stacked, the unicycle beside them.
   * side: 'right' | 'left'; size: 'full' (as tall as the stack) | 'small';
   * align: 'centre' | 'floor' (standing on the baseline of the B). */
  function stackMark(o = {}) {
    const side = o.side || 'right';
    const H = 92; // stack height
    const g = 0.18; // line gap, as a fraction of the cap height
    const c = H / (3 + 2 * g);
    const size = c / 0.69; // Archivo expanded: cap height 0.69 em
    const lw = 0.92 * size; // letter ink width, with a margin
    const A = window.RTB_ASSETS.uni.box;
    const uh = o.size === 'small' ? H * 0.6 : H;
    const uw = ((A[2] - A[0]) * uh) / (A[3] - A[1]);
    const gap = 8;
    const W = lw + gap + uw;
    const vb = [Math.ceil(W + 8), 100];
    return {
      vb,
      draw: (D) => {
        const x0 = -W / 2;
        const colX = side === 'right' ? x0 + lw / 2 : x0 + uw + gap + lw / 2;
        const uX = side === 'right' ? x0 + lw + gap : x0;
        let s = D.rect(-vb[0] / 2, -50, vb[0], 100, 'p');
        ['R', 'T', 'B'].forEach((ch, i) => {
          s += D.text(colX, -H / 2 + c * (i + 1) + g * c * i, ch, {
            size,
            font: 'archivox',
            weight: 900,
            extra: 'font-stretch="125%"',
          });
        });
        if (o.size === 'small' && o.align === 'centre')
          s += D.uniF({ x: uX + uw / 2, y: 0, h: uh, anchor: 'c' });
        else s += D.uniF({ x: uX, y: H / 2, h: uh, anchor: 'bl' });
        return s;
      },
    };
  }

  const MAIN5 = [
    [
      'A49',
      'Centred unicycle, city in the side gaps',
      'From A44: the unicycle centred in the circle; each half of the skyline centred in the gap between the words on its side and reaching the edge of the circle; both halves at the same scale, so the gaps next to the unicycle differ. Simplified: R, T, B stacked, the unicycle as tall as the stack on the right.',
      {},
      null,
    ],
    [
      'A50',
      'Both halves fill their side',
      'A49 with the halves scaled separately so that each one runs from the unicycle to the edge: the Arc and the pyramid get bigger than the Eiffel Tower side.',
      { fill: true },
      'halves scaled separately',
    ],
    [
      'A51',
      'Bigger unicycle',
      'A49 with the unicycle a quarter bigger; the halves shrink to keep touching the edge.',
      { uh: 80 },
      'bigger unicycle',
    ],
    [
      'A52',
      'Grey city',
      'A49 with the skyline in light grey and the unicycle in ink.',
      { skyCls: 'g2' },
      'skyline grey',
    ],
  ];
  for (const [id, title, idea, o, change] of MAIN5) {
    def5({
      id,
      title,
      idea,
      ...(change
        ? { parent: 'A49', change }
        : {
            parent: 'A44',
            change:
              'unicycle centred, halves in the side gaps, simplified version',
          }),
      tags: {
        pattern: 'P1',
        shape: 'round',
        frame: 'text-ring',
        type: 'wide-grotesque',
        text: 'arc-wide',
        unicycle: 'centre',
        skyline: ['split-around', 'swapped', 'to-edge'],
        mark: 'rtb-stack',
        tones: o.skyCls ? 2 : 1,
      },
      main: { vb: [200, 200], draw: (D) => ring5(D, o) },
      mark: stackMark({ side: 'right' }),
    });
  }

  const MARKS = [
    ['A53', 'unicycle on the left', { side: 'left' }],
    [
      'A54',
      'smaller unicycle on the right, centred',
      { side: 'right', size: 'small', align: 'centre' },
    ],
    [
      'A55',
      'smaller unicycle on the right, on the floor of the B',
      { side: 'right', size: 'small', align: 'floor' },
    ],
    [
      'A56',
      'smaller unicycle on the left, centred',
      { side: 'left', size: 'small', align: 'centre' },
    ],
    [
      'A57',
      'smaller unicycle on the left, on the floor of the B',
      { side: 'left', size: 'small', align: 'floor' },
    ],
  ];
  for (const [id, what, m] of MARKS) {
    def5({
      id,
      parent: 'A49',
      change: `simplified only: ${what}`,
      title: `Simplified: RTB stacked, ${what}`,
      idea: `Same main logo as A49; only the simplified version changes: R, T, B stacked vertically, ${what}.`,
      tags: {
        pattern: 'P1',
        shape: 'round',
        frame: 'text-ring',
        type: 'wide-grotesque',
        mark: [
          'rtb-stack',
          `uni-${m.side}`,
          m.size === 'small' ? `uni-small-${m.align}` : 'uni-full',
        ],
      },
      main: { vb: [200, 200], draw: (D) => ring5(D, {}) },
      mark: stackMark(m),
    });
  }

  /* Simplified, rectangular: RTB on one line in a very heavy condensed face
   * (letters taller than wide), the unicycle on the left overlapping the R,
   * cut out of it by a paper outline. Metrics measured per 100 px of font
   * size: cap height, and for R, T, B the advance, ink left offset, ink width. */
  const CONDENSED = {
    anton: {
      name: 'Anton',
      cap: 86,
      R: [48, 3, 44],
      T: [40, 0, 39],
      B: [48, 3, 44],
    },
    bigshoulders: {
      name: 'Big Shoulders Display',
      weight: 900,
      cap: 80,
      R: [48, 3, 44],
      T: [42, 0, 42],
      B: [47, 3, 42],
    },
    oswald: {
      name: 'Oswald',
      weight: 700,
      cap: 81,
      R: [60, 5, 52],
      T: [45, 0, 44],
      B: [59, 5, 51],
    },
    barlowc: {
      name: 'Barlow Condensed',
      weight: 800,
      cap: 71,
      R: [48, 3, 44],
      T: [49, 1, 46],
      B: [48, 3, 44],
    },
    archivox: {
      name: 'Archivo condensed',
      weight: 900,
      stretch: '62.5%',
      cap: 69,
      R: [51, 3, 48],
      T: [48, 1, 46],
      B: [50, 3, 47],
    },
  };
  function rowMark(font, o = {}) {
    const m = CONDENSED[font];
    const Hc = o.cap ?? 72; // cap height of RTB
    const k = Hc / m.cap; // logo units per font unit (font size = 100 k)
    const ls = o.ls ?? 3; // space between letters
    const A = window.RTB_ASSETS.uni.box;
    const uh = o.uh ?? Hc * 1.12;
    const uw = ((A[2] - A[0]) * uh) / (A[3] - A[1]);
    const overlap = o.overlap ?? 0.3; // share of the R's width under the unicycle
    // Letter origins, from x = 0.
    const xs = [0, m.R[0] * k + ls, (m.R[0] + m.T[0]) * k + 2 * ls];
    const inkL = m.R[1] * k;
    const inkR = xs[2] + (m.B[1] + m.B[2]) * k;
    const uRight = inkL + overlap * m.R[2] * k;
    const left = uRight - uw;
    const W = inkR - left;
    const dx = -left - W / 2;
    const vb = [Math.ceil(W + 10), 100];
    return {
      vb,
      draw: (D) => {
        const y = Hc / 2;
        const t = {
          size: 100 * k,
          font,
          weight: m.weight || 400,
          anchor: 'start',
          extra: m.stretch ? `font-stretch="${m.stretch}"` : '',
        };
        let s = D.rect(-vb[0] / 2, -50, vb[0], 100, 'p');
        ['R', 'T', 'B'].forEach((ch, i) => (s += D.text(xs[i] + dx, y, ch, t)));
        s += D.uniF({
          x: left + dx,
          y,
          h: uh,
          anchor: 'bl',
          outline: o.outline ?? 3,
        });
        return s;
      },
    };
  }

  const ROWS = [
    ['A58', 'anton', 'Anton'],
    ['A59', 'bigshoulders', 'Big Shoulders Display Black'],
    ['A60', 'oswald', 'Oswald Bold'],
    ['A61', 'barlowc', 'Barlow Condensed ExtraBold'],
    ['A62', 'archivox', 'Archivo Black condensed (62%)'],
  ];
  for (const [id, font, name] of ROWS) {
    def5({
      id,
      parent: 'A49',
      change: `simplified only: RTB in a row, ${name}`,
      title: `Simplified: unicycle over the R, ${name}`,
      idea: `Same main logo as A49; only the simplified version changes: a rectangle, RTB on one line in ${name}, letters taller than wide; the unicycle on the left, a little taller than the letters, standing on their baseline and covering the left third of the R, cut out by a paper outline that follows its silhouette.`,
      tags: {
        pattern: ['P1', 'P8'],
        shape: 'round',
        frame: 'text-ring',
        type: 'wide-grotesque',
        mark: ['rtb-row', 'uni-left', 'overlaps-r', `mark-type:${font}`],
      },
      main: { vb: [200, 200], draw: (D) => ring5(D, {}) },
      mark: rowMark(font),
    });
  }
})();
