/* Path A options: refresh the stamp.
 * All main logos are round stamps in a viewBox centred on (0, 0).
 * "mark" is each option's reduced version (for 40 px and below). */
(function () {
  const def = (o) => RTB.define({ round: 1, ...o });

  /* The middle band of the current logo: ground line, skyline, TA and the
   * unicycle. o: y (ground), x0/x1, sky (items), ta {x, size, font, cls},
   * uni {x, r, ...}, cls (skyline class), ground (thickness). */
  function band(D, o) {
    let s = '';
    if (o.ground !== 0)
      s += D.rect(o.x0, o.y, o.x1 - o.x0, o.ground || 4, o.groundCls || 'i');
    if (o.sky)
      s += D.skyline(o.y, o.sky, {
        cls: o.cls || 'i',
        hole: o.hole,
        detail: o.detail,
      });
    if (o.ta)
      s += D.text(o.ta.x || 0, o.y - (o.ta.lift ?? 1.5), 'TA', {
        size: o.ta.size || 28,
        font: o.ta.font,
        weight: o.ta.weight || 400,
        cls: o.ta.cls || 'i',
      });
    if (o.uni)
      s += D.uni(o.uni.x, o.y - o.uni.r - (o.uni.lift ?? 0), o.uni.r, o.uni);
    return s;
  }

  /* Reduced version shared by most options: ring + content. */
  function reduced(D, inner, o = {}) {
    return D.circle(0, 0, 98, 'p') + D.ring(0, 0, 98, o.ring || 12) + inner;
  }

  const RTB_TEXT = (D, font, o = {}) =>
    D.text(0, o.y ?? 20, 'RTB', {
      size: o.size || 58,
      font,
      weight: o.weight || 400,
      len: o.len || 140,
    });

  /* ------------------------------------------------------------------ */

  def({
    id: 'A01',
    title: 'Clean refresh',
    idea: 'The current layout, redrawn: thicker ring, heavy square type (Russo One), solid landmarks, no filler blocks, a unicycle twice as big. The baseline every other option is compared with.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'black',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 7) +
        D.ringText(0, 0, 58, 86, 'ROULE', 'BILLE', {
          font: 'russo',
          spanTop: 118,
          spanBottom: 118,
        }) +
        band(D, {
          y: 10,
          x0: -91,
          x1: 91,
          sky: [
            ['sacre', -62, 22],
            ['eiffel', -35, 46],
            ['arc', 37, 20],
            ['louvre', 58, 12],
          ],
          ta: { font: 'russo', size: 24 },
          uni: { x: 78, r: 11, lean: 15 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.uni(0, 18, 36, { lean: 15, post: 1.7, solid: true }) +
            D.rect(-70, 53, 140, 8),
        ),
    },
  });

  def({
    id: 'A02',
    title: 'The text is the ring',
    idea: 'No drawn circle: ROULE and BILLE move out to the edge and draw the round outline themselves (gestalt closure). The band runs edge to edge and closes the circle at left and right. The inside gets room for a much bigger skyline.',
    tags: {
      shape: 'round',
      frame: 'text-ring',
      type: 'squarish',
      weight: 'black',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ringText(0, 0, 72, 99, 'ROULE', 'BILLE', {
          font: 'rubikmono',
          spanTop: 138,
          spanBottom: 138,
        }) +
        band(D, {
          y: 12,
          x0: -99,
          x1: 99,
          ground: 6,
          sky: [
            ['sacre', -64, 28],
            ['eiffel', -33, 62],
            ['arc', 38, 28],
          ],
          ta: { font: 'rubikmono', size: 26, x: 4 },
          uni: { x: 70, r: 14, lean: 14 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ringText(0, 0, 66, 99, 'RTB', 'PARIS', {
          font: 'rubikmono',
          spanTop: 100,
          spanBottom: 120,
        }) +
        D.eiffel(-20, 40, 70, { detail: false }) +
        D.uni(26, 22, 18, { lean: 12 }) +
        D.rect(-60, 40, 120, 6),
    },
  });

  def({
    id: 'A03',
    title: 'Unicycle in front, rides on TA',
    idea: 'The unicycle leaves the skyline and becomes the hero, standing in the centre. The skyline steps back as a light grey row. TA moves onto a solid band, under the wheel: the unicycle rides on "TA".',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'black',
      text: 'arc',
      unicycle: ['separate', 'centre'],
      'unicycle-size': 'hero',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 2,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 8) +
        D.ringText(0, 0, 62, 88, 'ROULE', 'BILLE', {
          font: 'bungee',
          spanTop: 120,
          spanBottom: 120,
        }) +
        D.skyline(
          20,
          [
            ['sacre', -58, 22],
            ['eiffel', -30, 40],
            ['arc', 32, 22],
            ['louvre', 58, 14],
          ],
          { cls: 'g2', hole: 'p' },
        ) +
        D.rect(-88, 20, 176, 15) +
        D.text(0, 32, 'TA', { size: 14, font: 'bungee', cls: 'p' }) +
        D.uni(0, 1, 19, { lean: 12, post: 2.0, solid: true }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.uni(0, 10, 34, { lean: 12, post: 1.7, solid: true }) +
            D.rect(-78, 44, 156, 22) +
            D.text(0, 62, 'RTB', {
              font: 'bungee',
              size: 22,
              cls: 'p',
              len: 70,
            }),
        ),
    },
  });

  def({
    id: 'A04',
    title: 'The ring is the wheel',
    idea: "The stamp's ring becomes the unicycle's tyre: the seat post and saddle rise out of it at the top right, the one deliberate break of the outline. ROULE / BILLE run inside the wheel, a small Eiffel Tower and TA sit at the hub.",
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: ['in-letter', 'breaking-out'],
      'unicycle-size': 'hero',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.uni(-4, 16, 78, { lean: 24, post: 1.42, cranks: false, w: 13 }) +
        D.circle(-4, 16, 65, 'p') +
        D.ringText(-4, 16, 38, 60, 'ROULE', 'BILLE', {
          font: 'goldman',
          weight: 700,
          spanTop: 150,
          spanBottom: 150,
        }) +
        D.rect(-38, 26, 68, 3) +
        D.eiffel(-20, 26, 34) +
        D.text(10, 25, 'TA', { font: 'goldman', weight: 700, size: 18 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.uni(-6, 18, 76, { lean: 24, post: 1.42, cranks: false, w: 18 }) +
        D.circle(-6, 18, 58, 'p') +
        D.text(-6, 36, 'RTB', {
          font: 'goldman',
          weight: 700,
          size: 44,
          len: 92,
        }),
    },
  });

  def({
    id: 'A05',
    title: 'Solid seal, reversed',
    idea: 'A filled black disc with everything reversed out in white, like a wax seal or an embossed badge. Reads as one strong shape from far away; the details live inside it.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99) +
        D.ring(0, 0, 91, 2.5, 'p') +
        D.ringText(0, 0, 56, 82, 'ROULE', 'BILLE', {
          font: 'krona',
          spanTop: 112,
          spanBottom: 112,
          cls: 'p',
        }) +
        band(D, {
          y: 12,
          x0: -86,
          x1: 86,
          groundCls: 'p',
          cls: 'p',
          hole: 'i',
          sky: [
            ['sacre', -58, 22],
            ['eiffel', -32, 44],
            ['arc', 35, 19],
            ['louvre', 55, 11],
          ],
          ta: { font: 'krona', size: 17, cls: 'p' },
          uni: { x: 72, r: 11, cls: 'p', fill: 'i', lean: 15 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99) +
        D.ring(0, 0, 88, 4, 'p') +
        D.uni(0, 14, 34, {
          cls: 'p',
          fill: 'i',
          lean: 14,
          post: 1.7,
          solid: true,
        }) +
        D.rect(-60, 48, 120, 7, 'p'),
    },
  });

  def({
    id: 'A06',
    title: 'Black band, white letters',
    idea: 'The ring becomes a thick black band carrying ROULE / BILLE in white, in a tall condensed type (Anton). The white centre is a clean window for the skyline: the classic sports-badge structure.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'condensed',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.ring(0, 0, 99, 34, 'i', 'p') +
        D.ringText(0, 0, 71, 93, 'ROULE', 'BILLE', {
          font: 'anton',
          spanTop: 112,
          spanBottom: 112,
          cls: 'p',
          cap: 0.78,
        }) +
        D.circle(-82, 0, 4, 'p') +
        D.circle(82, 0, 4, 'p') +
        band(D, {
          y: 18,
          x0: -62,
          x1: 62,
          sky: [
            ['sacre', -42, 22],
            ['eiffel', -16, 52],
            ['arc', 18, 22],
          ],
          uni: { x: 44, r: 11, lean: 15 },
        }) +
        D.text(0, 44, 'TA', { font: 'anton', size: 20 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.ring(0, 0, 99, 34, 'i', 'p') +
        D.ringText(0, 0, 71, 93, 'RTB', 'PARIS', {
          font: 'anton',
          span: 70,
          cls: 'p',
          cap: 0.78,
        }) +
        D.uni(0, 18, 26, { lean: 14, post: 1.6, solid: true }),
    },
  });

  def({
    id: 'A07',
    title: 'Postmark with cancellation waves',
    idea: 'A postmark instead of a rubber stamp: the circle shifts left and wavy cancellation lines run out to the right. The waves double as the road (or the Seine) the unicycle rides on. Landscape, so it suits a header better than a circle.',
    tags: {
      shape: 'landscape',
      frame: 'ring',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: ['separate', 'side'],
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
    },
    main: {
      vb: [260, 160],
      draw: (D) =>
        D.wave(-10, 128, -16, 4, 3, 4) +
        D.wave(-10, 128, 0, 4, 3, 4) +
        D.wave(-10, 128, 16, 4, 3, 4) +
        D.wave(-10, 128, 32, 4, 3, 4) +
        D.circle(-58, 0, 76, 'p') +
        D.ring(-58, 0, 76, 6) +
        D.ringText(-58, 0, 44, 66, 'ROULE', 'BILLE', {
          font: 'chakra',
          weight: 700,
          spanTop: 128,
          spanBottom: 128,
        }) +
        D.eiffel(-74, 26, 44) +
        D.rect(-98, 26, 80, 3) +
        D.text(-38, 24, 'TA', { font: 'chakra', weight: 700, size: 22 }) +
        D.uni(84, -38, 16, { lean: 16 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.wave(-40, 98, 10, 5, 2, 6) +
        D.wave(-40, 98, 34, 5, 2, 6) +
        D.circle(-28, 0, 70, 'p') +
        D.ring(-28, 0, 70, 12) +
        D.text(-28, 18, 'RTB', {
          font: 'chakra',
          weight: 700,
          size: 44,
          len: 92,
        }),
    },
  });

  function scallop(D, r1, r2, n, cls = 'i') {
    let d = '';
    for (let k = 0; k <= n; k++) {
      const a = (Math.PI * 2 * k) / n;
      const am = (Math.PI * 2 * (k - 0.5)) / n;
      const x = Math.cos(a) * r1;
      const y = Math.sin(a) * r1;
      if (k === 0) d += `M${x.toFixed(2)},${y.toFixed(2)}`;
      else
        d += ` Q${(Math.cos(am) * r2).toFixed(2)},${(Math.sin(am) * r2).toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`;
    }
    return D.path(d + 'Z', cls);
  }

  def({
    id: 'A08',
    title: 'Scalloped seal / sticker',
    idea: 'The outline becomes a scalloped seal (bottle cap, quality seal, sticker). Friendly and playful, made for stickers and merch, with a rounded heavy type (Lilita One).',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'rounded',
      weight: 'black',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'reduced',
      landmarks: ['eiffel'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        scallop(D, 92, 104, 28) +
        D.circle(0, 0, 86, 'p') +
        D.ring(0, 0, 81, 3) +
        D.ringText(0, 0, 50, 74, 'ROULE', 'BILLE', {
          font: 'lilita',
          spanTop: 125,
          spanBottom: 125,
        }) +
        band(D, {
          y: 22,
          x0: -48,
          x1: 48,
          sky: [['eiffel', -24, 52]],
          ta: { font: 'lilita', size: 26, x: 8 },
          uni: { x: 32, r: 10, lean: 15 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        scallop(D, 90, 102, 22) +
        D.circle(0, 0, 82, 'p') +
        D.text(0, 22, 'RTB', { font: 'lilita', size: 62, len: 130 }),
    },
  });

  def({
    id: 'A09',
    title: 'Full-circle text loop, unicycle hero',
    idea: 'One continuous line of text loops all the way round, "ROULE TA BILLE · MONOCYCLE · PARIS ·", between two rings, like a coin or a passport stamp. The whole centre goes to a big unicycle over a grey skyline.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: ['separate', 'centre'],
      'unicycle-size': 'hero',
      skyline: 'reduced',
      landmarks: ['eiffel', 'arc'],
      tones: 2,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 4) +
        D.ring(0, 0, 74, 4) +
        D.arcText(0, 0, 79, 'ROULE TA BILLE · MONOCYCLE · PARIS ·', {
          font: 'oxanium',
          weight: 800,
          size: 14.5,
          span: 348,
        }) +
        D.skyline(
          46,
          [
            ['eiffel', -38, 44],
            ['arc', 38, 20],
          ],
          { cls: 'g2' },
        ) +
        D.rect(-54, 46, 108, 3) +
        D.uni(0, 20, 26, { lean: 15, post: 1.75, solid: true }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 6) +
        D.arcText(0, 0, 76, 'RTB · RTB · RTB ·', {
          font: 'oxanium',
          weight: 800,
          size: 20,
          span: 345,
        }) +
        D.uni(0, 18, 30, { lean: 15, post: 1.65, solid: true }),
    },
  });

  def({
    id: 'A10',
    title: 'Sunset horizon',
    idea: 'A half sun in grey rises behind the skyline: the band becomes a horizon, which gives depth and a mood (evening rides, the Tuesday night "balades"). Two tones, one ink.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'geometric',
      weight: 'black',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 2,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.ringText(0, 0, 62, 88, 'ROULE', 'BILLE', {
          font: 'unbounded',
          weight: 900,
          spanTop: 114,
          spanBottom: 114,
        }) +
        D.path('M -46 10 A 46 46 0 0 1 46 10 Z', 'g2') +
        band(D, {
          y: 10,
          x0: -61,
          x1: 61,
          sky: [
            ['sacre', -42, 20],
            ['eiffel', -16, 46],
            ['arc', 18, 18],
            ['louvre', 38, 11],
          ],
          uni: { x: 52, r: 9, lean: 15 },
        }) +
        D.text(0, 42, 'TA', { font: 'unbounded', weight: 900, size: 22 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.path('M -66 24 A 66 66 0 0 1 66 24 Z', 'g2') +
            D.eiffel(-22, 24, 72, { detail: false }) +
            D.uni(30, 4, 20, { lean: 14 }) +
            D.rect(-90, 24, 180, 7),
        ),
    },
  });

  def({
    id: 'A11',
    title: 'Skyline cut out of a black band',
    idea: 'The band becomes a thick black bar right across the stamp; the landmarks are cut out of it in white (negative space, like the Paris Region logo). The unicycle stands on top of the bar.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'stencil',
      weight: 'black',
      text: 'arc',
      unicycle: ['separate', 'on-band'],
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 1,
      negative: 'skyline',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.ringText(0, 0, 58, 84, 'ROULE', 'BILLE', {
          font: 'blackops',
          spanTop: 118,
          spanBottom: 118,
        }) +
        D.rect(-92, -6, 184, 34) +
        D.skyline(
          28,
          [
            ['sacre', -64, 16],
            ['eiffel', -36, 30],
            ['arc', 38, 15],
            ['louvre', 62, 10],
          ],
          { cls: 'p', hole: 'i' },
        ) +
        D.text(0, 22, 'TA', { font: 'blackops', size: 24, cls: 'p' }) +
        D.uni(0, -24, 12, { lean: 15 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.rect(-92, 10, 184, 50) +
            D.eiffel(0, 60, 46, { cls: 'p', hole: 'i' }) +
            D.uni(0, -14, 22, { lean: 14, post: 1.6 }),
        ),
    },
  });

  def({
    id: 'A12',
    title: 'Tone hierarchy',
    idea: 'Same structure as A01, but tones set the hierarchy: name in black, ring and TA in dark grey, skyline in light grey, unicycle in black and bigger. The eye goes name → unicycle → Paris.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'hero',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 3,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 7, 'g1') +
        D.ringText(0, 0, 58, 86, 'ROULE', 'BILLE', {
          font: 'michroma',
          spanTop: 122,
          spanBottom: 122,
        }) +
        band(D, {
          y: 14,
          x0: -91,
          x1: 91,
          groundCls: 'g1',
          cls: 'g2',
          sky: [
            ['sacre', -62, 22],
            ['eiffel', -36, 46],
            ['arc', 24, 20],
            ['louvre', 44, 12],
          ],
          ta: { font: 'michroma', size: 20, cls: 'g1', x: -4 },
        }) +
        D.uni(70, -4, 18, { lean: 14 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 12, 'g1') +
        D.eiffel(-30, 50, 80, { cls: 'g2' }) +
        D.rect(-80, 50, 160, 6, 'g1') +
        D.uni(18, 22, 28, { lean: 14 }),
    },
  });

  def({
    id: 'A13',
    title: 'The wheel is a marble',
    idea: '"Roule ta bille" literally: the unicycle\'s wheel is a marble (bille), with its swirl. A pun on the name, in a rounded friendly type (Fredoka).',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'rounded',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'reduced',
      landmarks: ['sacre-coeur', 'eiffel'],
      tones: 2,
      pun: 'marble',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 7) +
        D.ringText(0, 0, 58, 86, 'ROULE', 'BILLE', {
          font: 'fredoka',
          weight: 700,
          spanTop: 118,
          spanBottom: 118,
        }) +
        band(D, {
          y: 14,
          x0: -91,
          x1: 91,
          sky: [
            ['sacre', -60, 22],
            ['eiffel', -32, 46],
          ],
          ta: { font: 'fredoka', weight: 700, size: 28, x: 8 },
        }) +
        D.uni(56, -2, 16, { lean: 14, cranks: false }) +
        D.marble(56, -2, 16),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.uni(0, 18, 36, { lean: 14, cranks: false, post: 1.6 }) +
            D.marble(0, 18, 36),
        ),
    },
  });

  def({
    id: 'A14',
    title: 'The ring is the périphérique',
    idea: 'The ring is drawn as a road with a dashed centre line: the Paris ring road. A unicycle rides on top of it, outside the circle, the one element that breaks the outline.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'condensed',
      weight: 'black',
      text: 'arc',
      unicycle: 'breaking-out',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      pun: 'peripherique',
    },
    main: {
      vb: [240, 240],
      draw: (D) =>
        D.ring(0, 0, 92, 18, 'i', 'p') +
        `<circle class="ps" cx="0" cy="0" r="83" stroke-width="2" stroke-dasharray="7 6"/>` +
        D.ringText(0, 0, 46, 70, 'ROULE', 'BILLE', {
          font: 'bigshoulders',
          weight: 900,
          spanTop: 125,
          spanBottom: 125,
        }) +
        D.rect(-42, 30, 84, 3) +
        D.eiffel(-14, 30, 44) +
        D.text(16, 29, 'TA', { font: 'bigshoulders', weight: 900, size: 24 }) +
        D.g(D.uni(0, -106, 14, { lean: 14 }), 'transform="rotate(38)"'),
    },
    mark: {
      vb: [240, 240],
      draw: (D) =>
        D.ring(0, 0, 92, 26, 'i', 'p') +
        `<circle class="ps" cx="0" cy="0" r="79" stroke-width="3" stroke-dasharray="10 8"/>` +
        D.text(0, 22, 'RTB', {
          font: 'bigshoulders',
          weight: 900,
          size: 64,
          len: 100,
        }) +
        D.g(D.uni(0, -112, 18, { lean: 14 }), 'transform="rotate(38)"'),
    },
  });

  def({
    id: 'A15',
    title: 'The Eiffel Tower is the unicycle',
    idea: "Wild one: the Eiffel Tower IS the unicycle's frame, its legs straddling the wheel, a saddle on top. Paris and the sport in a single symbol.",
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'geometric',
      weight: 'bold',
      text: 'arc',
      unicycle: ['in-letter', 'centre'],
      'unicycle-size': 'hero',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      pun: 'tower-unicycle',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.ringText(0, 0, 64, 90, 'ROULE', 'BILLE', {
          font: 'syne',
          weight: 800,
          spanTop: 118,
          spanBottom: 118,
        }) +
        D.eiffel(0, 36, 84, { hole: null }) +
        D.ring(0, 36, 20, 5.5, 'i', 'p') +
        D.circle(0, 36, 3.5) +
        `<path class="i" transform="translate(0 -48)" d="M-14,1 Q-15,-5 -8,-5 L10,-3.5 Q15,-2 13,2 Q0,5 -14,1Z"/>` +
        D.text(-50, 24, 'TA', { font: 'syne', weight: 800, size: 22 }) +
        D.rect(-62, 56, 124, 3),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.eiffel(0, 40, 120, { hole: null }) +
            D.ring(0, 40, 30, 8, 'i', 'p') +
            D.circle(0, 40, 5) +
            `<path class="i" transform="translate(0 -82) scale(1.7)" d="M-14,1 Q-15,-5 -8,-5 L10,-3.5 Q15,-2 13,2 Q0,5 -14,1Z"/>`,
        ),
    },
  });

  def({
    id: 'A16',
    title: 'The A of TA is the Eiffel Tower',
    idea: "Paris built into the lettering instead of drawn next to it (Graphéine's Paris tourism logo): the A of TA is the Eiffel Tower. No other landmark; the band only holds TA and the unicycle.",
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'geometric',
      weight: 'black',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      letter: 'eiffel-A',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 7) +
        D.ringText(0, 0, 60, 88, 'ROULE', 'BILLE', {
          font: 'archivo',
          spanTop: 116,
          spanBottom: 116,
        }) +
        D.text(-16, 26, 'T', { font: 'archivo', size: 56 }) +
        D.eiffel(20, 26, 58, { detail: false }) +
        D.rect(10, 4, 20, 5) +
        D.rect(-88, 26, 176, 4) +
        D.uni(62, 13, 13, { lean: 15 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(
          D,
          D.text(-26, 40, 'T', { font: 'archivo', size: 110 }) +
            D.eiffel(30, 40, 110, { detail: false }) +
            D.rect(12, -3, 36, 9),
        ),
    },
  });

  function a17Body(D, cls) {
    return (
      D.ring(0, 0, 94, 7, cls) +
      D.ringText(0, 0, 56, 84, 'ROULE', 'BILLE', {
        font: 'righteous',
        spanTop: 118,
        spanBottom: 118,
        cls,
      }) +
      D.rect(-87, 12, 174, 4, cls) +
      D.skyline(
        12,
        [
          ['sacre', -58, 22],
          ['eiffel', -32, 44],
          ['arc', 36, 19],
        ],
        { cls, hole: null },
      ) +
      D.text(0, 10, 'TA', { font: 'righteous', size: 24, cls }) +
      D.uni(62, -1, 13, { lean: 15, cls, fill: null })
    );
  }
  def({
    id: 'A17',
    title: 'Riso misprint',
    idea: 'The stamp printed twice, the grey layer slightly offset from the black one, like a risograph or a real rubber stamp pressed twice. Brings back the hand-made side of a stamp in a contemporary way.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'rounded',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'reduced',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 2,
      effect: 'misregistration',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.g(a17Body(D, 'g2'), 'transform="translate(4 3)"') +
        a17Body(D, 'i'),
    },
    mark: {
      vb: [200, 200],
      draw: (D) => {
        const m = (cls) =>
          D.ring(0, 0, 92, 12, cls) +
          D.text(0, 22, 'RTB', { font: 'righteous', size: 62, len: 130, cls });
        return (
          D.circle(0, 0, 99, 'p') +
          D.g(m('g2'), 'transform="translate(6 5)"') +
          m('i')
        );
      },
    },
  });

  def({
    id: 'A18',
    title: 'RTB at the centre of the stamp',
    idea: 'The stamp keeps its ring, but the full name moves to a small line along the top, and the centre is taken by the initials RTB, big and bold. PARIS along the bottom. Bridges path A and the RTB monogram.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'squarish',
      weight: 'black',
      text: ['arc', 'initials'],
      unicycle: 'on-band',
      'unicycle-size': 'small',
      skyline: 'none',
      landmarks: [],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 98, 'p') +
        D.ring(0, 0, 98, 6) +
        D.arcText(0, 0, 74, 'ROULE TA BILLE', {
          font: 'russo',
          size: 18,
          span: 160,
        }) +
        D.arcText(0, 0, 88, 'PARIS', {
          font: 'russo',
          size: 18,
          span: 60,
          side: 'bottom',
        }) +
        D.circle(-80, 18, 3) +
        D.circle(80, 18, 3) +
        D.text(0, 30, 'RTB', { font: 'russo', size: 62, len: 140 }) +
        D.rect(-70, 38, 140, 4) +
        D.uni(0, -32, 10, { lean: 15 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        reduced(D, D.text(0, 24, 'RTB', { font: 'russo', size: 68, len: 150 })),
    },
  });

  def({
    id: 'A19',
    title: 'Sport bar across the stamp',
    idea: 'A thick bar crosses the stamp and sticks out on both sides, like a football club badge or a race number. TA is reversed out of it; the skyline and unicycle stand on top. Comic-sport type (Bangers).',
    tags: {
      shape: 'free',
      frame: 'ring',
      type: 'hand',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [240, 200],
      draw: (D) =>
        D.circle(0, 0, 96, 'p') +
        D.ring(0, 0, 96, 8) +
        D.ringText(0, 0, 58, 86, 'ROULE', 'BILLE', {
          font: 'bangers',
          spanTop: 118,
          spanBottom: 118,
          ls: 1,
        }) +
        D.poly([
          [-118, -2],
          [116, -2],
          [110, 24],
          [-112, 24],
        ]) +
        D.text(0, 19, 'TA', { font: 'bangers', size: 24, cls: 'p', ls: 2 }) +
        D.skyline(-2, [
          ['sacre', -56, 20],
          ['eiffel', -30, 44],
          ['arc', 32, 18],
        ]) +
        D.uni(60, -14, 12, { lean: 15 }),
    },
    mark: {
      vb: [240, 200],
      draw: (D) =>
        D.circle(0, 0, 96, 'p') +
        D.ring(0, 0, 96, 12) +
        D.poly([
          [-118, -16],
          [116, -16],
          [110, 30],
          [-112, 30],
        ]) +
        D.text(0, 22, 'RTB', { font: 'bangers', size: 48, cls: 'p', len: 120 }),
    },
  });

  def({
    id: 'A20',
    title: 'Running track',
    idea: "The ring is an athletics track with three lanes: unicycle athletics is one of the club's disciplines. A big unicycle in the centre, the landmarks in grey behind it.",
    tags: {
      shape: 'round',
      frame: 'track',
      type: 'squarish',
      weight: 'bold',
      text: 'arc',
      unicycle: ['separate', 'centre'],
      'unicycle-size': 'hero',
      skyline: 'reduced',
      landmarks: ['eiffel', 'arc'],
      tones: 2,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 3) +
        D.ring(0, 0, 93, 3) +
        D.ring(0, 0, 87, 3) +
        D.ringText(0, 0, 52, 78, 'ROULE', 'BILLE', {
          font: 'oxanium',
          weight: 800,
          spanTop: 122,
          spanBottom: 122,
        }) +
        D.skyline(
          36,
          [
            ['eiffel', -34, 40],
            ['arc', 36, 17],
          ],
          { cls: 'g2' },
        ) +
        D.rect(-48, 36, 96, 3) +
        D.uni(0, 15, 21, { lean: 15, post: 1.8, solid: true }) +
        D.text(0, 50, 'TA', { font: 'oxanium', weight: 800, size: 13 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 6) +
        D.ring(0, 0, 87, 6) +
        D.uni(0, 18, 34, { lean: 15, post: 1.65, solid: true }),
    },
  });

  function ticks(D, r1, r2, n, w) {
    let s = '';
    for (let k = 0; k < n; k++) {
      const a = (Math.PI * 2 * k) / n;
      s += D.line(
        Math.cos(a) * r1,
        Math.sin(a) * r1,
        Math.cos(a) * r2,
        Math.sin(a) * r2,
        w,
        'i',
        'butt',
      );
    }
    return s;
  }
  def({
    id: 'A21',
    title: 'Spoked rim',
    idea: 'The ring is made of short radial ticks: a wheel rim with spokes, a sunburst or a clock face, depending on how you read it. Movement around the outside instead of a static line.',
    tags: {
      shape: 'round',
      frame: 'ticks',
      type: 'techy',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        ticks(D, 88, 99, 48, 3.2) +
        D.ringText(0, 0, 56, 82, 'ROULE', 'BILLE', {
          font: 'audiowide',
          spanTop: 118,
          spanBottom: 118,
        }) +
        band(D, {
          y: 12,
          x0: -84,
          x1: 84,
          sky: [
            ['sacre', -56, 20],
            ['eiffel', -31, 42],
            ['arc', 35, 18],
          ],
          ta: { font: 'audiowide', size: 20 },
          uni: { x: 62, r: 11, lean: 15 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        ticks(D, 80, 99, 32, 6) +
        D.uni(0, 16, 32, { lean: 15, post: 1.6, solid: true }),
    },
  });

  def({
    id: 'A22',
    title: 'Giant skyline, condensed name',
    idea: 'Flip the proportions: the name becomes a thin ring of tall condensed letters (Bebas Neue), and Paris takes over the whole centre with a skyline three times taller than today.',
    tags: {
      shape: 'round',
      frame: 'ring',
      type: 'condensed',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 4) +
        D.ringText(0, 0, 76, 94, 'ROULE', 'BILLE', {
          font: 'bebas',
          spanTop: 100,
          spanBottom: 100,
          cap: 0.7,
        }) +
        band(D, {
          y: 34,
          x0: -66,
          x1: 66,
          ground: 5,
          sky: [
            ['sacre', -50, 30],
            ['eiffel', -18, 90],
            ['arc', 22, 30],
          ],
          uni: { x: 52, r: 13, lean: 14 },
        }) +
        D.text(0, 60, 'TA', { font: 'bebas', size: 24 }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.circle(0, 0, 99, 'p') +
        D.ring(0, 0, 99, 8) +
        D.eiffel(-12, 60, 140) +
        D.rect(-74, 60, 148, 7) +
        D.uni(42, 36, 22, { lean: 14 }),
    },
  });

  def({
    id: 'A23',
    title: 'Tyre tread ring',
    idea: 'The ring is a tyre with tread blocks, in a stencil type (Saira Stencil): workshop, mountain unicycling (Muni, the "Roule Ton Caillou" weekend), a sturdier, more rugged feel.',
    tags: {
      shape: 'round',
      frame: 'tread',
      type: 'stencil',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'reduced',
      landmarks: ['eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.ring(0, 0, 99, 16, 'i', 'p') +
        `<circle class="ps" cx="0" cy="0" r="92" stroke-width="9" stroke-dasharray="4 5"/>` +
        D.ringText(0, 0, 54, 78, 'ROULE', 'BILLE', {
          font: 'saira',
          spanTop: 118,
          spanBottom: 118,
        }) +
        band(D, {
          y: 14,
          x0: -80,
          x1: 80,
          sky: [
            ['eiffel', -34, 46],
            ['arc', 34, 19],
          ],
          ta: { font: 'saira', size: 22, x: -2 },
          uni: { x: 58, r: 11, lean: 15 },
        }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.ring(0, 0, 99, 24, 'i', 'p') +
        `<circle class="ps" cx="0" cy="0" r="89" stroke-width="13" stroke-dasharray="6 7"/>` +
        D.text(0, 22, 'RTB', { font: 'saira', size: 58, len: 120 }),
    },
  });

  def({
    id: 'A24',
    title: 'Stamp in motion',
    idea: 'The whole stamp leans forward (skewed) with speed lines trailing behind it on the left: the stamp is moving, rolling. A dated static seal turned into something dynamic.',
    tags: {
      shape: 'free',
      frame: 'ring',
      type: 'condensed',
      weight: 'bold',
      text: 'arc',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 2,
      effect: 'motion',
    },
    main: {
      vb: [240, 200],
      draw: (D) =>
        D.line(-118, -30, -80, -30, 6, 'g1') +
        D.line(-124, -6, -88, -6, 6, 'g1') +
        D.line(-118, 18, -84, 18, 6, 'g1') +
        D.g(
          D.circle(0, 0, 96, 'p') +
            D.ring(0, 0, 96, 7) +
            D.ringText(0, 0, 58, 86, 'ROULE', 'BILLE', {
              font: 'oswald',
              weight: 700,
              spanTop: 118,
              spanBottom: 118,
            }) +
            band(D, {
              y: 12,
              x0: -89,
              x1: 89,
              sky: [
                ['sacre', -58, 22],
                ['eiffel', -32, 44],
                ['arc', 34, 19],
              ],
              ta: { font: 'oswald', weight: 700, size: 26 },
              uni: { x: 62, r: 12, lean: 22 },
            }),
          'transform="skewX(-12)"',
        ),
    },
    mark: {
      vb: [240, 200],
      draw: (D) =>
        D.line(-118, -24, -84, -24, 9, 'g1') +
        D.line(-122, 4, -90, 4, 9, 'g1') +
        D.g(
          D.circle(0, 0, 92, 'p') +
            D.ring(0, 0, 92, 12) +
            D.uni(0, 18, 32, { lean: 22, post: 1.6, solid: true }),
          'transform="skewX(-12)"',
        ),
    },
  });
})();
