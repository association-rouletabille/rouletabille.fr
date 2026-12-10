/* Path B options: new design on a rectangular or square base.
 * Each option has a main logo and a simplified version ("mark"). */
(function () {
  const def = (o) => RTB.define({ round: 1, ...o });

  /* A frame: paper fill, ink stroke. */
  const frame = (D, x, y, w, h, rx, sw, cls = 'ip') =>
    `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" stroke-width="${sw}"/>`;

  /* A drawn letter: unicycle wheel as an O (with seat post and saddle). */
  const wheelO = (D, o = {}) => ({
    w: o.w || 0.74,
    draw: (x, y, size) => {
      const r = size * 0.37;
      const cx = x + size * (o.w || 0.74) * 0.5;
      const cy = y - size * 0.36;
      return D.uni(cx, cy, r, {
        lean: o.lean ?? 14,
        post: o.post || 2.3,
        w: size * 0.13,
        cranks: o.cranks ?? true,
        cls: o.cls,
      });
    },
  });
  /* A drawn letter: the Eiffel Tower as an I. */
  const eiffelI = (D, o = {}) => ({
    w: o.w || 0.42,
    draw: (x, y, size) =>
      D.eiffel(x + size * (o.w || 0.42) * 0.5, y, size * (o.h || 0.95), {
        detail: o.detail,
        cls: o.cls,
      }),
  });

  /* ------------------------------------------------------------------ */

  def({
    id: 'B01',
    title: 'Skyline frame (Pack Hacker model)',
    idea: 'A rounded frame whose top edge is the ground of a Paris skyline; the unicycle rides along it and pokes out of the frame like the zipper pull. Inside, the full name stacked on two lines. Simplified: the same frame and the same unicycle around RTB.',
    tags: {
      shape: 'landscape',
      frame: ['rounded-rect', 'skyline-frame'],
      type: 'geometric',
      weight: 'black',
      text: 'stacked-2',
      unicycle: ['on-frame', 'breaking-out'],
      'unicycle-size': 'medium',
      skyline: 'frame-edge',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 1,
    },
    main: {
      vb: [250, 180],
      draw: (D) =>
        D.skyline(-38, [
          ['sacre', -82, 22],
          ['eiffel', -52, 46],
          ['arc', 22, 20],
          ['louvre', 50, 12],
        ]) +
        D.uni(92, -55, 13, { lean: 15 }) +
        frame(D, -118, -40, 236, 124, 16, 8) +
        D.text(0, 16, 'ROULE TA', { font: 'archivo', size: 44, len: 196 }) +
        D.text(0, 68, 'BILLE', { font: 'archivo', size: 44, len: 196 }),
    },
    mark: {
      vb: [180, 180],
      draw: (D) =>
        D.eiffel(-36, -44, 44) +
        D.uni(42, -60, 13, { lean: 15 }) +
        frame(D, -82, -46, 164, 128, 16, 9) +
        D.text(0, 44, 'RTB', { font: 'archivo', size: 62, len: 130 }),
    },
  });

  def({
    id: 'B02',
    title: 'Text block, unicycle left, skyline crown, grey TA',
    idea: 'ROULE on the first line, TA BILLE on the second, with TA in grey so it separates from BILLE without extra space. The unicycle stands at the left of the block, the skyline sits on top of it like a crown. Simplified: RTB in big block letters, the unicycle overlapping the R with a white outline.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'squarish',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'hero',
      skyline: 'crown',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 2,
      overlap: 'outline-gap',
    },
    main: {
      vb: [300, 190],
      draw: (D) =>
        D.rect(-56, -38, 194, 3) +
        D.skyline(-38, [
          ['sacre', -26, 20],
          ['eiffel', 16, 46],
          ['arc', 66, 19],
          ['louvre', 106, 12],
        ]) +
        D.text(41, 12, 'ROULE', { font: 'bungee', size: 50, len: 194 }) +
        D.text(-56, 66, 'TA', {
          font: 'bungee',
          size: 50,
          len: 62,
          anchor: 'start',
          cls: 'g1',
        }) +
        D.text(138, 66, 'BILLE', {
          font: 'bungee',
          size: 50,
          len: 124,
          anchor: 'end',
        }) +
        D.uni(-104, 34, 32, { lean: 14, solid: true }),
    },
    mark: {
      vb: [200, 140],
      draw: (D) =>
        D.text(18, 38, 'RTB', { font: 'bungee', size: 78, len: 160 }) +
        D.halo(D.uni(-66, 30, 30, { lean: 14, solid: true }), 16),
    },
  });

  def({
    id: 'B03',
    title: 'Text block, unicycle right, spaced TA',
    idea: 'The mirror of B02: the unicycle on the right "rides out" of the text instead of leading it; TA stays black and gets its own space; a lighter, square type (Russo One). Simplified: RTB with the unicycle overlapping the B.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'squarish',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'hero',
      skyline: 'crown',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
      overlap: 'outline-gap',
    },
    main: {
      vb: [300, 190],
      draw: (D) =>
        D.rect(-138, -38, 186, 3) +
        D.skyline(-38, [
          ['sacre', -108, 20],
          ['eiffel', -64, 46],
          ['arc', -12, 19],
        ]) +
        D.text(-45, 12, 'ROULE', { font: 'russo', size: 52, len: 186 }) +
        D.text(-138, 66, 'TA', {
          font: 'russo',
          size: 52,
          len: 54,
          anchor: 'start',
        }) +
        D.text(48, 66, 'BILLE', {
          font: 'russo',
          size: 52,
          len: 112,
          anchor: 'end',
        }) +
        D.uni(96, 34, 32, { lean: -14, solid: true }),
    },
    mark: {
      vb: [200, 140],
      draw: (D) =>
        D.text(-22, 38, 'RTB', { font: 'russo', size: 78, len: 156 }) +
        D.halo(D.uni(62, 30, 30, { lean: -14, solid: true }), 16),
    },
  });

  def({
    id: 'B04',
    title: 'The O is the wheel',
    idea: 'The O of ROULE is the unicycle: seat post and saddle rise above the word. A tall Eiffel Tower closes the first line. Simplified: the O-unicycle with the tower.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'geometric',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'in-letter',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      letter: 'wheel-O',
    },
    main: {
      vb: [280, 170],
      draw: (D) =>
        D.letters(-130, 4, ['R', wheelO(D), 'ULE'], {
          font: 'montserrat',
          weight: 900,
          size: 62,
          adv: 0.7,
        }).svg +
        D.eiffel(116, 4, 66) +
        D.text(0, 72, 'TA BILLE', {
          font: 'montserrat',
          weight: 900,
          size: 62,
          len: 262,
        }),
    },
    mark: {
      vb: [180, 180],
      draw: (D) =>
        D.uni(-24, 36, 40, { lean: 14, post: 1.8, solid: true }) +
        D.eiffel(48, 78, 96) +
        D.rect(-80, 76, 160, 6),
    },
  });

  def({
    id: 'B05',
    title: 'Paris street plaque',
    idea: 'The logo is a Paris street name plaque: the most Parisian object there is, no landmark needed. Dark enamel, a double border, the name in white. The unicycle sits in the top line like the arrondissement number.',
    tags: {
      shape: 'landscape',
      frame: 'plaque',
      type: 'condensed',
      weight: 'bold',
      text: 'stacked-2',
      unicycle: 'small-badge',
      'unicycle-size': 'small',
      skyline: 'none',
      landmarks: [],
      tones: 2,
      paris: 'street-plaque',
    },
    main: {
      vb: [260, 150],
      draw: (D) =>
        D.rect(-130, -75, 260, 150, 'g1', 14) +
        D.rect(-124, -69, 248, 138, 'i', 10) +
        frame(D, -117, -62, 234, 124, 6, 2.5, 'ps') +
        D.text(-60, -36, 'MONOCYCLE', {
          font: 'oswald',
          weight: 700,
          size: 13,
          len: 86,
          cls: 'p',
        }) +
        D.text(60, -36, 'PARIS', {
          font: 'oswald',
          weight: 700,
          size: 13,
          len: 86,
          cls: 'p',
        }) +
        D.uni(0, -38, 9, { cls: 'p', fill: 'i', lean: 14 }) +
        D.line(-100, -26, 100, -26, 1.5, 'p') +
        D.text(0, 14, 'ROULE TA', {
          font: 'oswald',
          weight: 700,
          size: 42,
          len: 200,
          cls: 'p',
        }) +
        D.text(0, 56, 'BILLE', {
          font: 'oswald',
          weight: 700,
          size: 42,
          len: 200,
          cls: 'p',
        }),
    },
    mark: {
      vb: [170, 170],
      draw: (D) =>
        D.rect(-85, -85, 170, 170, 'g1', 16) +
        D.rect(-78, -78, 156, 156, 'i', 12) +
        frame(D, -70, -70, 140, 140, 7, 3, 'ps') +
        D.uni(0, -30, 16, { cls: 'p', fill: 'i', lean: 14 }) +
        D.text(0, 50, 'RTB', {
          font: 'oswald',
          weight: 700,
          size: 56,
          len: 112,
          cls: 'p',
        }),
    },
  });

  def({
    id: 'B06',
    title: 'Metro line: ROULE — TA — BILLE',
    idea: 'The name as three stations on a metro line map. The unicycle rides the line between stations, the Eiffel Tower stands above the line like a map landmark. Simplified: a station roundel on the line.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'mono',
      weight: 'black',
      text: 'stations',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      paris: 'metro-map',
    },
    main: {
      vb: [300, 150],
      draw: (D) =>
        D.rect(-146, 18, 292, 12, 'i', 6) +
        D.eiffel(48, 18, 62) +
        D.uni(-48, 4, 14, { lean: 15 }) +
        [-100, 0, 100]
          .map(
            (x) =>
              `<circle class="ip" cx="${x}" cy="24" r="11" stroke-width="6"/>`,
          )
          .join('') +
        D.text(-100, 68, 'ROULE', {
          font: 'jetbrains',
          weight: 800,
          size: 26,
          len: 86,
        }) +
        D.text(0, 68, 'TA', {
          font: 'jetbrains',
          weight: 800,
          size: 26,
          len: 34,
        }) +
        D.text(100, 68, 'BILLE', {
          font: 'jetbrains',
          weight: 800,
          size: 26,
          len: 86,
        }),
    },
    mark: {
      vb: [200, 140],
      draw: (D) =>
        D.rect(-100, -8, 200, 16, 'i', 8) +
        D.circle(0, 0, 58) +
        D.ring(0, 0, 50, 3, 'p') +
        D.text(0, 15, 'RTB', {
          font: 'jetbrains',
          weight: 800,
          size: 40,
          len: 76,
          cls: 'p',
        }),
    },
  });

  def({
    id: 'B07',
    title: 'One continuous line',
    idea: 'A single unbroken stroke draws the ground, the Eiffel Tower, then loops into the wheel and climbs to the saddle (like the City of Paris single-stroke logo). Name below in a lowercase heavy sans.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'geometric',
      weight: 'black',
      text: 'one-line',
      unicycle: 'separate',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'single-stroke',
    },
    main: {
      vb: [260, 160],
      draw: (D) =>
        D.spath(
          'M -122 26 L -74 26 Q -60 -4 -52 -40 L -48 -66 L -44 -40 Q -36 -4 -22 26 M -63 26 Q -48 4 -33 26 M -22 26 L 34 26 A 22 22 0 1 1 34.1 26 L 34 4 L 50 -40 M 38 -44 L 64 -40',
          7,
        ) +
        D.text(0, 72, 'roule ta bille', {
          font: 'poppins',
          weight: 900,
          size: 40,
          len: 244,
        }),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.spath(
          'M -70 58 L -42 58 Q -32 28 -28 0 L -24 -36 L -20 0 Q -16 28 -6 58 M -6 58 L 30 58 A 30 30 0 1 1 30.1 58 L 30 28 L 48 -30 M 34 -34 L 66 -30',
          10,
        ),
    },
  });

  def({
    id: 'B08',
    title: 'RTB monogram, the B rolls',
    idea: "A monogram where the B's lower bowl is a wheel, with its saddle sticking out of the top of the B: initials and unicycle in one sign. The full name runs underneath, a small Eiffel Tower in front of it.",
    tags: {
      shape: 'square',
      frame: 'none',
      type: 'geometric',
      weight: 'black',
      text: ['initials', 'one-line'],
      unicycle: 'in-letter',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      letter: 'wheel-B',
    },
    main: {
      vb: [240, 200],
      draw: (D) => {
        const B = (x, y, s) =>
          D.rect(x, y - s, s * 0.16, s) +
          D.spath(
            `M${x},${y - s + s * 0.08} L${x + s * 0.22},${y - s + s * 0.08} A${s * 0.2} ${s * 0.2} 0 0 1 ${x + s * 0.22},${y - s * 0.52}`,
            s * 0.16,
          ) +
          D.uni(x + s * 0.32, y - s * 0.3, s * 0.3, {
            lean: 30,
            post: 2.4,
            w: s * 0.13,
            cranks: false,
          });
        return (
          D.text(-60, 24, 'RT', {
            font: 'montserrat',
            weight: 900,
            size: 100,
            len: 130,
          }) +
          B(12, 24, 100) +
          D.eiffel(-92, 82, 38) +
          D.text(14, 80, 'ROULE TA BILLE', {
            font: 'montserrat',
            weight: 900,
            size: 22,
            len: 180,
          })
        );
      },
    },
    mark: {
      vb: [200, 170],
      draw: (D) => {
        const B = (x, y, s) =>
          D.rect(x, y - s, s * 0.16, s) +
          D.spath(
            `M${x},${y - s + s * 0.08} L${x + s * 0.22},${y - s + s * 0.08} A${s * 0.2} ${s * 0.2} 0 0 1 ${x + s * 0.22},${y - s * 0.52}`,
            s * 0.16,
          ) +
          D.uni(x + s * 0.32, y - s * 0.3, s * 0.3, {
            lean: 30,
            post: 2.4,
            w: s * 0.13,
            cranks: false,
          });
        return (
          D.text(-46, 58, 'RT', {
            font: 'montserrat',
            weight: 900,
            size: 116,
            len: 146,
          }) + B(36, 58, 116)
        );
      },
    },
  });

  def({
    id: 'B09',
    title: 'Skyline cut out of a black block',
    idea: 'A black banner with the skyline and the unicycle cut out of it in white (negative space). The name sits underneath in one line. Simplified: the black block alone with the Eiffel Tower and unicycle in white.',
    tags: {
      shape: 'landscape',
      frame: 'block',
      type: 'squarish',
      weight: 'black',
      text: 'one-line',
      unicycle: 'separate',
      'unicycle-size': 'medium',
      skyline: 'full',
      landmarks: ['sacre-coeur', 'eiffel', 'arc', 'louvre'],
      tones: 1,
      negative: 'skyline',
    },
    main: {
      vb: [280, 150],
      draw: (D) =>
        D.rect(-140, -75, 280, 98, 'i', 8) +
        D.skyline(
          23,
          [
            ['sacre', -96, 28],
            ['eiffel', -56, 70],
            ['arc', 2, 26],
            ['louvre', 40, 16],
          ],
          { cls: 'p', hole: 'i' },
        ) +
        D.uni(96, 5, 18, { cls: 'p', fill: 'i', lean: 14 }) +
        D.text(0, 70, 'ROULE TA BILLE', { font: 'krona', size: 26, len: 276 }),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.rect(-80, -80, 160, 160, 'i', 18) +
        D.eiffel(-28, 66, 116, { cls: 'p', hole: 'i' }) +
        D.uni(36, 44, 22, { cls: 'p', fill: 'i', lean: 14 }),
    },
  });

  def({
    id: 'B10',
    title: 'Eiffel A typogram',
    idea: "No icon for Paris: the A of TA is the Eiffel Tower (Graphéine's trick). Tall condensed type (Anton) on two lines, the unicycle riding at the end of ROULE. Simplified: T + tower, in a rounded square.",
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'condensed',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      letter: 'eiffel-A',
    },
    main: {
      vb: [240, 180],
      draw: (D) =>
        D.text(-30, -6, 'ROULE', { font: 'anton', size: 76, len: 170 }) +
        D.uni(88, -30, 22, { lean: 14 }) +
        D.text(-115, 78, 'T', {
          font: 'anton',
          size: 76,
          len: 36,
          anchor: 'start',
        }) +
        D.eiffel(-50, 78, 72, { detail: false }) +
        D.rect(-62, 50, 24, 6) +
        D.text(115, 78, 'BILLE', {
          font: 'anton',
          size: 76,
          len: 138,
          anchor: 'end',
        }),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        frame(D, -76, -76, 152, 152, 24, 8) +
        D.text(-50, 50, 'T', {
          font: 'anton',
          size: 104,
          len: 48,
          anchor: 'start',
        }) +
        D.eiffel(28, 50, 98, { detail: false }) +
        D.rect(12, 10, 32, 8),
    },
  });

  def({
    id: 'B11',
    title: 'A single tyre track',
    idea: 'One wheel leaves one track: a single wavy line runs from the Eiffel Tower, under the name, up to the unicycle at the end. Lowercase rounded type, friendly and light-hearted.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'rounded',
      weight: 'black',
      text: 'one-line',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'track',
    },
    main: {
      vb: [300, 130],
      draw: (D) =>
        D.eiffel(-128, 30, 64) +
        D.spath('M -108 30 C -60 58, 0 58, 40 40 S 104 30, 118 40', 6) +
        D.text(-6, 14, 'roule ta bille', {
          font: 'nunito',
          weight: 900,
          size: 44,
          len: 210,
        }) +
        D.uni(124, 22, 16, { lean: 14 }),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.spath('M -72 64 C -40 78, 0 70, 10 62', 9) +
        D.uni(26, 30, 32, { lean: 14 }) +
        D.eiffel(-46, 60, 70, { detail: false }),
    },
  });

  def({
    id: 'B12',
    title: 'Marble O, Eiffel i',
    idea: 'Lowercase and playful: the o of roule is a marble (the "bille") ridden as a unicycle wheel, the i of bille is the Eiffel Tower. The name tells the whole story by itself.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'rounded',
      weight: 'black',
      text: 'one-line',
      unicycle: 'in-letter',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 2,
      pun: 'marble',
      letter: ['wheel-O', 'eiffel-I'],
    },
    main: {
      vb: [300, 120],
      draw: (D) => {
        const marbleO = {
          w: 0.62,
          draw: (x, y, s) => {
            const r = s * 0.27;
            const cx = x + s * 0.31;
            const cy = y - r;
            return (
              D.uni(cx, cy, r, {
                lean: 14,
                post: 2.6,
                w: s * 0.08,
                cranks: false,
              }) + D.marble(cx, cy, r)
            );
          },
        };
        return D.lettersC(
          0,
          30,
          [
            'r',
            marbleO,
            'ule ta b',
            eiffelI(D, { w: 0.5, h: 0.82, detail: false }),
            'lle',
          ],
          { font: 'baloo', weight: 800, size: 50, adv: 0.58, gap: 3 },
        );
      },
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.uni(-10, 40, 40, { lean: 14, post: 1.9, cranks: false }) +
        D.marble(-10, 40, 40) +
        D.eiffel(56, 80, 70, { detail: false }),
    },
  });

  def({
    id: 'B13',
    title: 'Swiss grid of four tiles',
    idea: 'A square cut into four tiles, two black and two white: unicycle, name, name, Eiffel Tower. Modular, graphic, works as a pattern or a stamp. Simplified: the same grid with R, T, B and the unicycle.',
    tags: {
      shape: 'square',
      frame: 'grid',
      type: 'geometric',
      weight: 'black',
      text: 'stacked-3',
      unicycle: 'tile',
      'unicycle-size': 'hero',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'modular',
    },
    main: {
      vb: [200, 200],
      draw: (D) =>
        D.rect(-100, -100, 200, 200, 'p') +
        D.rect(-100, -100, 98, 98) +
        D.uni(-51, -22, 22, { cls: 'p', fill: 'i', lean: 14 }) +
        D.text(51, -48, 'ROULE', { font: 'archivo', size: 26, len: 88 }) +
        D.text(51, -14, 'TA', { font: 'archivo', size: 26, len: 34 }) +
        D.text(-51, 64, 'BILLE', { font: 'archivo', size: 26, len: 88 }) +
        D.rect(2, 2, 98, 98) +
        D.eiffel(51, 92, 80, { cls: 'p', hole: 'i' }),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.rect(-100, -100, 200, 200, 'p') +
        D.rect(-100, -100, 98, 98) +
        D.uni(-51, -22, 22, { cls: 'p', fill: 'i', lean: 14 }) +
        D.text(51, -22, 'R', { font: 'archivo', size: 80, len: 56 }) +
        D.text(-51, 78, 'T', { font: 'archivo', size: 80, len: 52 }) +
        D.rect(2, 2, 98, 98) +
        D.text(51, 78, 'B', { font: 'archivo', size: 80, len: 56, cls: 'p' }),
    },
  });

  def({
    id: 'B14',
    title: 'Varsity',
    idea: 'College / club jersey style: RTB in a slab type with a grey drop shadow, the name arched above, PARIS and the unicycle below between stars. Sport heritage without the stamp.',
    tags: {
      shape: 'square',
      frame: 'none',
      type: 'slab',
      weight: 'black',
      text: ['initials', 'arc'],
      unicycle: 'small-badge',
      'unicycle-size': 'small',
      skyline: 'none',
      landmarks: [],
      tones: 2,
      effect: 'drop-shadow',
    },
    main: {
      vb: [240, 200],
      draw: (D) =>
        D.arcText(0, 180, 236, 'ROULE TA BILLE', {
          font: 'alfaslab',
          size: 16,
          span: 52,
        }) +
        D.text(5, 51, 'RTB', {
          font: 'alfaslab',
          size: 92,
          len: 196,
          cls: 'g1',
        }) +
        D.text(0, 46, 'RTB', { font: 'alfaslab', size: 92, len: 196 }) +
        D.text(-58, 84, 'PARIS', { font: 'alfaslab', size: 18, len: 70 }) +
        D.uni(30, 76, 9, { lean: 14 }) +
        D.text(78, 84, '★ ★', { font: 'alfaslab', size: 14, len: 44 }),
    },
    mark: {
      vb: [200, 140],
      draw: (D) =>
        D.text(6, 46, 'RTB', {
          font: 'alfaslab',
          size: 92,
          len: 186,
          cls: 'g1',
        }) + D.text(0, 40, 'RTB', { font: 'alfaslab', size: 92, len: 186 }),
    },
  });

  def({
    id: 'B15',
    title: 'Metro ticket',
    idea: 'A small Paris metro ticket with its magnetic stripe and punched hole: Paris and "going somewhere" in one object. The unicycle is printed on it like a pictogram.',
    tags: {
      shape: 'landscape',
      frame: 'ticket',
      type: 'mono',
      weight: 'bold',
      text: 'stacked-2',
      unicycle: 'small-badge',
      'unicycle-size': 'medium',
      skyline: 'none',
      landmarks: [],
      tones: 2,
      paris: 'metro-ticket',
    },
    main: {
      vb: [260, 130],
      draw: (D) =>
        frame(D, -126, -61, 252, 122, 8, 5) +
        D.rect(-124, 30, 248, 14, 'g1') +
        `<circle class="ip" cx="104" cy="-40" r="7" stroke-width="3"/>` +
        D.text(-108, -34, 'PARIS · MONOCYCLE', {
          font: 'spacemono',
          weight: 700,
          size: 11,
          len: 132,
          anchor: 'start',
        }) +
        D.text(-108, -2, 'ROULE TA', {
          font: 'spacemono',
          weight: 700,
          size: 30,
          len: 160,
          anchor: 'start',
        }) +
        D.text(-108, 24, 'BILLE', {
          font: 'spacemono',
          weight: 700,
          size: 30,
          len: 100,
          anchor: 'start',
        }) +
        D.uni(86, 2, 18, { lean: 14 }),
    },
    mark: {
      vb: [180, 130],
      draw: (D) =>
        frame(D, -86, -61, 172, 122, 8, 6) +
        D.rect(-83, 30, 166, 14, 'g1') +
        D.text(-30, 16, 'RTB', {
          font: 'spacemono',
          weight: 700,
          size: 40,
          len: 96,
        }) +
        D.uni(52, 4, 18, { lean: 14 }),
    },
  });

  def({
    id: 'B16',
    title: 'Tilted sticker',
    idea: 'A rounded sticker slapped on at an angle, with a grey offset shadow under it. The name stacked on three lines in a fat rounded type (Titan One), the unicycle popping out of the top corner.',
    tags: {
      shape: 'square',
      frame: 'rounded-rect',
      type: 'rounded',
      weight: 'black',
      text: 'stacked-3',
      unicycle: 'breaking-out',
      'unicycle-size': 'medium',
      skyline: 'none',
      landmarks: [],
      tones: 2,
      effect: 'drop-shadow',
    },
    main: {
      vb: [220, 220],
      draw: (D) =>
        D.g(
          D.rect(-78, -70, 164, 160, 'g1', 22) +
            frame(D, -86, -78, 164, 160, 22, 7) +
            D.text(-4, -24, 'ROULE', { font: 'titan', size: 40, len: 134 }) +
            D.text(-4, 20, 'TA', { font: 'titan', size: 40, len: 56 }) +
            D.text(-4, 64, 'BILLE', { font: 'titan', size: 40, len: 134 }) +
            D.halo(D.uni(70, -86, 18, { lean: 14 }), 10),
          'transform="rotate(-7)"',
        ),
    },
    mark: {
      vb: [200, 200],
      draw: (D) =>
        D.g(
          D.rect(-70, -64, 148, 140, 'g1', 22) +
            frame(D, -78, -72, 148, 140, 22, 8) +
            D.text(-4, 18, 'RTB', { font: 'titan', size: 52, len: 116 }) +
            D.halo(D.uni(60, -78, 18, { lean: 14 }), 10),
          'transform="rotate(-7)"',
        ),
    },
  });

  def({
    id: 'B17',
    title: 'Vertical stack: unicycle over Paris',
    idea: 'A tall lockup: a big unicycle standing on the ground line of a grey skyline, the name below in a narrow heavy type (Big Shoulders). Poster-like; the simplified version is just the top half.',
    tags: {
      shape: 'portrait',
      frame: 'none',
      type: 'condensed',
      weight: 'black',
      text: 'stacked-2',
      unicycle: ['separate', 'centre'],
      'unicycle-size': 'hero',
      skyline: 'reduced',
      landmarks: ['eiffel', 'arc'],
      tones: 2,
    },
    main: {
      vb: [180, 230],
      draw: (D) =>
        D.skyline(
          6,
          [
            ['eiffel', -54, 78],
            ['arc', 56, 30],
          ],
          { cls: 'g2' },
        ) +
        D.rect(-86, 6, 172, 5) +
        D.uni(0, -28, 32, { lean: 14, solid: true }) +
        D.text(0, 62, 'ROULE TA', {
          font: 'bigshoulders',
          weight: 900,
          size: 46,
          len: 172,
        }) +
        D.text(0, 108, 'BILLE', {
          font: 'bigshoulders',
          weight: 900,
          size: 46,
          len: 172,
        }),
    },
    mark: {
      vb: [180, 180],
      draw: (D) =>
        D.skyline(
          66,
          [
            ['eiffel', -54, 100],
            ['arc', 56, 36],
          ],
          { cls: 'g2' },
        ) +
        D.rect(-86, 66, 172, 7) +
        D.uni(0, 24, 40, { lean: 14, solid: true }),
    },
  });

  def({
    id: 'B18',
    title: 'Letters carry it all',
    idea: 'A pure wordmark where letters are replaced by meaning: the O of ROULE is the unicycle, the I of BILLE is the Eiffel Tower. No frame, no extra icon. Simplified: R, the O-unicycle, and the tower-I.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'squarish',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'in-letter',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      letter: ['wheel-O', 'eiffel-I'],
    },
    main: {
      vb: [260, 180],
      draw: (D) =>
        D.lettersC(0, 6, ['R', wheelO(D), 'ULE'], {
          font: 'krona',
          size: 48,
          adv: 0.8,
        }) +
        D.lettersC(0, 74, ['TA B', eiffelI(D, { w: 0.5, h: 1.02 }), 'LLE'], {
          font: 'krona',
          size: 48,
          adv: 0.8,
        }),
    },
    mark: {
      vb: [200, 150],
      draw: (D) =>
        D.lettersC(
          0,
          54,
          ['R', wheelO(D, { post: 2.2 }), eiffelI(D, { w: 0.56, h: 1.02 })],
          { font: 'krona', size: 84, adv: 0.82 },
        ),
    },
  });

  def({
    id: 'B19',
    title: 'Riding over a Paris bridge',
    idea: 'A stone bridge over the Seine: three arches, the river in grey waves, the unicycle crossing on the deck, the Eiffel Tower faint in the distance. The name sits above like a title.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'slab',
      weight: 'black',
      text: 'one-line',
      unicycle: 'on-band',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel', 'bridge'],
      tones: 3,
      paris: 'seine-bridge',
    },
    main: {
      vb: [280, 170],
      draw: (D) =>
        D.text(0, -50, 'ROULE TA BILLE', {
          font: 'robotoslab',
          weight: 900,
          size: 30,
          len: 270,
        }) +
        D.eiffel(100, 22, 56, { cls: 'g2' }) +
        D.rect(-130, 22, 260, 12) +
        D.rect(-130, 34, 260, 30) +
        [-80, 0, 80]
          .map((x) =>
            D.path(
              `M${x - 32},64 L${x - 32},58 A32 24 0 0 1 ${x + 32},58 L${x + 32},64Z`,
              'p',
            ),
          )
          .join('') +
        D.wave(-130, 130, 74, 3, 8, 3, 'g1') +
        D.uni(-30, 6, 16, { lean: 14 }),
    },
    mark: {
      vb: [180, 160],
      draw: (D) =>
        D.rect(-88, 20, 176, 14) +
        D.rect(-88, 34, 176, 28) +
        [-44, 44]
          .map((x) =>
            D.path(
              `M${x - 34},62 L${x - 34},56 A34 24 0 0 1 ${x + 34},56 L${x + 34},62Z`,
              'p',
            ),
          )
          .join('') +
        D.wave(-88, 88, 72, 4, 5, 4, 'g1') +
        D.uni(0, -12, 32, { lean: 14 }),
    },
  });

  def({
    id: 'B20',
    title: 'Monospace grid (matches the site)',
    idea: 'The site already speaks monospace (bold mono for its name and menu). Here the name is set in a grid of cells, one letter per cell, and two cells hold the unicycle and the Eiffel Tower. Simplified: a 2×2 grid, R T B + unicycle.',
    tags: {
      shape: 'landscape',
      frame: 'grid',
      type: 'mono',
      weight: 'black',
      text: 'stacked-3',
      unicycle: 'tile',
      'unicycle-size': 'small',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'modular',
    },
    main: {
      vb: [220, 140],
      draw: (D) => {
        const rows = ['ROULE', 'TA', 'BILLE'];
        const c = 40;
        let s = D.rect(-104, -64, 208, 128, 'p');
        rows.forEach((w, j) => {
          for (let i = 0; i < 5; i++) {
            const x = -100 + i * c;
            const y = -60 + j * c;
            s += frame(D, x + 1, y + 1, c - 2, c - 2, 2, 2.5);
            const ch = w[i];
            if (ch)
              s += D.text(x + c / 2, y + c - 10, ch, {
                font: 'jetbrains',
                weight: 800,
                size: 28,
                len: 20,
              });
          }
        });
        s += D.uni(-100 + 2.5 * c, -60 + c * 1.62, 9, { lean: 14 });
        s += D.eiffel(-100 + 3.5 * c, -60 + c * 2 - 4, 32);
        s += D.rect(-100 + 4 * c + 3, -60 + c + 3, c - 6, c - 6, 'i');
        return s;
      },
    },
    mark: {
      vb: [140, 140],
      draw: (D) => {
        const c = 64;
        let s = D.rect(-68, -68, 136, 136, 'p');
        const cells = [
          ['R', -64, -64],
          ['T', 0, -64],
          ['B', -64, 0],
        ];
        for (const [ch, x, y] of cells)
          s +=
            frame(D, x + 2, y + 2, c - 4, c - 4, 3, 4) +
            D.text(x + c / 2, y + c - 16, ch, {
              font: 'jetbrains',
              weight: 800,
              size: 44,
              len: 30,
            });
        s +=
          D.rect(2, 2, c - 4, c - 4, 'i', 3) +
          D.uni(32, 40, 13, { cls: 'p', fill: 'i', lean: 14 });
        return s;
      },
    },
  });

  def({
    id: 'B21',
    title: 'Wheel in a black square',
    idea: 'A black square tile holds a big white wheel with RTB inside it; the saddle breaks out of the top of the tile, a white skyline runs along its bottom. The full name stands beside it on three lines.',
    tags: {
      shape: 'landscape',
      frame: 'block',
      type: 'squarish',
      weight: 'black',
      text: ['initials', 'stacked-3'],
      unicycle: ['in-letter', 'breaking-out'],
      'unicycle-size': 'hero',
      skyline: 'frame-edge',
      landmarks: ['sacre-coeur', 'eiffel', 'arc'],
      tones: 1,
    },
    main: {
      vb: [290, 160],
      draw: (D) => {
        const tile =
          D.rect(-140, -60, 130, 130, 'i', 10) +
          D.uni(-75, 0, 46, {
            cls: 'p',
            fill: 'i',
            lean: 14,
            post: 1.62,
            cranks: false,
            w: 9,
          }) +
          D.circle(-75, 0, 36.5) +
          D.text(-75, 12, 'RTB', {
            font: 'russo',
            size: 30,
            len: 64,
            cls: 'p',
          }) +
          D.skyline(
            70,
            [
              ['sacre', -118, 12],
              ['eiffel', -34, 22],
              ['arc', -20, 10],
            ],
            { cls: 'p', hole: 'i', detail: false },
          );
        return (
          tile +
          D.text(4, -22, 'ROULE', {
            font: 'russo',
            size: 40,
            len: 136,
            anchor: 'start',
          }) +
          D.text(4, 22, 'TA', {
            font: 'russo',
            size: 40,
            len: 54,
            anchor: 'start',
          }) +
          D.text(4, 66, 'BILLE', {
            font: 'russo',
            size: 40,
            len: 136,
            anchor: 'start',
          })
        );
      },
    },
    mark: {
      vb: [160, 180],
      draw: (D) =>
        D.rect(-70, -60, 140, 140, 'i', 12) +
        D.uni(0, 6, 50, {
          cls: 'p',
          fill: 'i',
          lean: 14,
          post: 1.62,
          cranks: false,
          w: 10,
        }) +
        D.circle(0, 6, 40) +
        D.text(0, 20, 'RTB', { font: 'russo', size: 34, len: 70, cls: 'p' }),
    },
  });

  def({
    id: 'B22',
    title: 'French direction sign',
    idea: 'A French road direction panel: white board with a black border and a pointed end, a unicycle pictogram in its own square, PARIS as the destination. Wayfinding: "this way to ride".',
    tags: {
      shape: 'landscape',
      frame: 'sign',
      type: 'condensed',
      weight: 'bold',
      text: 'stacked-2',
      unicycle: 'tile',
      'unicycle-size': 'medium',
      skyline: 'none',
      landmarks: [],
      tones: 1,
      paris: 'road-sign',
    },
    main: {
      vb: [300, 130],
      draw: (D) =>
        `<path class="ip" stroke-width="6" stroke-linejoin="round" d="M -144 -58 L 106 -58 L 146 0 L 106 58 L -144 58 Z"/>` +
        D.rect(-132, -46, 92, 92, 'i', 6) +
        D.uni(-86, 14, 22, { cls: 'p', fill: 'i', lean: 14 }) +
        D.text(-28, -8, 'ROULE TA BILLE', {
          font: 'oswald',
          weight: 700,
          size: 30,
          len: 140,
          anchor: 'start',
        }) +
        D.text(-28, 34, 'PARIS', {
          font: 'oswald',
          weight: 700,
          size: 30,
          len: 76,
          anchor: 'start',
          cls: 'g1',
        }),
    },
    mark: {
      vb: [150, 150],
      draw: (D) =>
        frame(D, -72, -72, 144, 144, 10, 6) +
        D.rect(-60, -60, 120, 120, 'i', 8) +
        D.uni(0, 18, 32, { cls: 'p', fill: 'i', lean: 14 }),
    },
  });

  def({
    id: 'B23',
    title: 'Haussmann façade',
    idea: 'A Paris apartment building: mansard roof, rows of windows, and the name written on the continuous balcony band. The unicycle rolls by at street level. Paris without a monument.',
    tags: {
      shape: 'square',
      frame: 'building',
      type: 'condensed',
      weight: 'bold',
      text: 'one-line',
      unicycle: 'separate',
      'unicycle-size': 'small',
      skyline: 'none',
      landmarks: ['haussmann'],
      tones: 2,
      paris: 'haussmann',
    },
    main: {
      vb: [200, 210],
      draw: (D) => {
        let s =
          D.poly(
            [
              [-80, -64],
              [-64, -96],
              [64, -96],
              [80, -64],
            ],
            'g1',
          ) +
          D.rect(44, -104, 10, 12, 'g1') +
          D.rect(-80, -64, 160, 140);
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 2; j++)
            s += D.rect(-70 + i * 29, -54 + j * 64, 18, 26, 'p');
        s +=
          D.rect(-90, -20, 180, 34, 'i') +
          D.text(0, 4, 'ROULE TA BILLE', {
            font: 'bebas',
            size: 26,
            len: 168,
            cls: 'p',
          });
        s += D.rect(-100, 76, 200, 5) + D.uni(66, 62, 14, { lean: 14 });
        return s;
      },
    },
    mark: {
      vb: [160, 180],
      draw: (D) => {
        let s =
          D.poly(
            [
              [-60, -50],
              [-46, -80],
              [46, -80],
              [60, -50],
            ],
            'g1',
          ) + D.rect(-60, -50, 120, 120);
        for (let i = 0; i < 3; i++) s += D.rect(-48 + i * 36, -40, 24, 30, 'p');
        s +=
          D.rect(-70, -4, 140, 34) +
          D.text(0, 22, 'RTB', { font: 'bebas', size: 32, len: 76, cls: 'p' });
        return s;
      },
    },
  });

  def({
    id: 'B24',
    title: '3D block letters',
    idea: 'Fat block letters with a grey extruded side, like a shop sign or a toy brick, the unicycle standing in front. Lots of presence at any size.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'squarish',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'none',
      landmarks: [],
      tones: 2,
      effect: 'extrusion',
    },
    main: {
      vb: [280, 170],
      draw: (D) => {
        let s = '';
        const line = (y, str, len, cls) =>
          D.text(-20, y, str, { font: 'bungee', size: 52, len, cls });
        for (let k = 7; k >= 1; k--)
          s += D.g(
            line(-2, 'ROULE', 200, 'g1') + line(60, 'TA BILLE', 200, 'g1'),
            `transform="translate(${k} ${k})"`,
          );
        s += line(-2, 'ROULE', 200, 'i') + line(60, 'TA BILLE', 200, 'i');
        s +=
          D.eiffel(-112, 64, 36) + D.halo(D.uni(116, 40, 20, { lean: 14 }), 10);
        return s;
      },
    },
    mark: {
      vb: [200, 140],
      draw: (D) => {
        let s = '';
        for (let k = 8; k >= 1; k--)
          s += D.g(
            D.text(0, 36, 'RTB', {
              font: 'bungee',
              size: 80,
              len: 170,
              cls: 'g1',
            }),
            `transform="translate(${k} ${k})"`,
          );
        return s + D.text(0, 36, 'RTB', { font: 'bungee', size: 80, len: 170 });
      },
    },
  });

  def({
    id: 'B25',
    title: 'Full speed',
    idea: 'Everything leans forward: heavy italic name, speed lines, a unicycle tilted into the ride, the Eiffel Tower whizzing past at the back. Energy over calm.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'geometric',
      weight: 'black',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 2,
      effect: 'motion',
    },
    main: {
      vb: [290, 150],
      draw: (D) =>
        D.eiffel(-118, 40, 70, { cls: 'g2' }) +
        D.g(
          D.text(-6, 2, 'ROULE TA', {
            font: 'montserrat',
            weight: 900,
            size: 50,
            len: 216,
          }) +
            D.text(-6, 56, 'BILLE', {
              font: 'montserrat',
              weight: 900,
              size: 50,
              len: 216,
            }),
          'transform="skewX(-14)"',
        ) +
        D.line(-140, -30, -100, -30, 6, 'g1') +
        D.line(-146, -12, -96, -12, 6, 'g1') +
        D.uni(118, 30, 18, { lean: 32 }),
    },
    mark: {
      vb: [200, 140],
      draw: (D) =>
        D.line(-96, -20, -50, -20, 9, 'g1') +
        D.line(-100, 6, -44, 6, 9, 'g1') +
        D.line(-96, 32, -50, 32, 9, 'g1') +
        D.uni(14, 26, 34, { lean: 32, solid: true }),
    },
  });

  function spiral(D, cx, cy, r, turns, w) {
    let d = '';
    const n = 120;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const a = t * turns * Math.PI * 2 - Math.PI / 2;
      const rr = r * t;
      d += `${k ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)} `;
    }
    return D.spath(d, w);
  }
  def({
    id: 'B26',
    title: 'Snail wheel (the arrondissements)',
    idea: "Paris's 20 arrondissements spiral out from the centre like a snail shell. Here that spiral is the wheel: a unicycle with a spiral for a wheel, the name beside it in a wide geometric type.",
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'geometric',
      weight: 'black',
      text: 'stacked-3',
      unicycle: 'side',
      'unicycle-size': 'hero',
      skyline: 'none',
      landmarks: [],
      tones: 1,
      paris: 'arrondissement-spiral',
    },
    main: {
      vb: [280, 160],
      draw: (D) =>
        D.uni(-90, 26, 40, { lean: 16, fill: 'p', cranks: false, w: 7 }) +
        D.circle(-90, 26, 34, 'p') +
        spiral(D, -90, 26, 34, 3.2, 5) +
        D.text(-34, -22, 'ROULE', {
          font: 'unbounded',
          weight: 900,
          size: 34,
          len: 160,
          anchor: 'start',
        }) +
        D.text(-34, 20, 'TA', {
          font: 'unbounded',
          weight: 900,
          size: 34,
          len: 64,
          anchor: 'start',
        }) +
        D.text(-34, 62, 'BILLE', {
          font: 'unbounded',
          weight: 900,
          size: 34,
          len: 160,
          anchor: 'start',
        }),
    },
    mark: {
      vb: [160, 180],
      draw: (D) =>
        D.uni(-6, 34, 58, { lean: 16, cranks: false, w: 10 }) +
        D.circle(-6, 34, 49, 'p') +
        spiral(D, -6, 34, 49, 3.2, 7),
    },
  });

  /* Pixel art: rows of '#' (ink) on a grid. */
  const pix = (D, x, y, px, rows, cls = 'i') =>
    rows
      .map((row, j) =>
        [...row]
          .map((c, i) =>
            c === '#'
              ? D.rect(x + i * px, y + j * px, px + 0.2, px + 0.2, cls)
              : '',
          )
          .join(''),
      )
      .join('');
  const UNI_PX = [
    '......######',
    '.......####.',
    '........#...',
    '.......#....',
    '.......#....',
    '......#.....',
    '...#####....',
    '..#..#..#...',
    '.#...#...#..',
    '.#..###..#..',
    '.#...#...#..',
    '..#.....#...',
    '...#####....',
  ];
  const EIFFEL_PX = [
    '...#...',
    '...#...',
    '..###..',
    '..#.#..',
    '.#####.',
    '.#...#.',
    '##...##',
    '#.....#',
  ];
  def({
    id: 'B27',
    title: '8-bit pixel',
    idea: 'Retro video game: a pixel unicycle and a pixel Eiffel Tower, the name in a pixel font (Press Start 2P). Pixels stay crisp at tiny sizes, which makes it a natural favicon.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'pixel',
      weight: 'bold',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'pixel',
    },
    main: {
      vb: [280, 130],
      draw: (D) =>
        pix(D, -138, -48, 7, UNI_PX) +
        D.text(72, -6, 'ROULE TA', { font: 'pressstart', size: 18, len: 132 }) +
        D.text(72, 34, 'BILLE', { font: 'pressstart', size: 18, len: 132 }) +
        pix(D, -50, -6, 7, EIFFEL_PX) +
        D.rect(-138, 52, 276, 6),
    },
    mark: {
      vb: [130, 130],
      draw: (D) => pix(D, -60, -63, 9.7, UNI_PX),
    },
  });

  def({
    id: 'B28',
    title: 'Street stencil',
    idea: 'Spray-paint stencil for the trial / street sessions: stencil type with its bridges (Saira Stencil), a unicycle cut the same way, stacked on three lines with a heavy bar. Urban, raw.',
    tags: {
      shape: 'square',
      frame: 'none',
      type: 'stencil',
      weight: 'black',
      text: 'stacked-3',
      unicycle: 'side',
      'unicycle-size': 'hero',
      skyline: 'none',
      landmarks: [],
      tones: 1,
      style: 'street',
    },
    main: {
      vb: [220, 200],
      draw: (D) => {
        const u = D.uni(-60, 40, 36, { lean: 14, solid: true });
        const bridges = [0, 90, 180, 270]
          .map(
            (a) =>
              `<rect class="p" x="-63" y="${40 - 36 - 2}" width="6" height="14" transform="rotate(${a + 45} -60 40)"/>`,
          )
          .join('');
        return (
          u +
          bridges +
          D.text(46, -38, 'ROULE', { font: 'saira', size: 40, len: 110 }) +
          D.text(46, 10, 'TA', { font: 'saira', size: 40, len: 50 }) +
          D.text(46, 58, 'BILLE', { font: 'saira', size: 40, len: 110 }) +
          D.rect(-104, 84, 208, 10)
        );
      },
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.uni(-6, 30, 46, { lean: 14, solid: true }) +
        [0, 90, 180, 270]
          .map(
            (a) =>
              `<rect class="p" x="-10" y="${30 - 46 - 2}" width="8" height="18" transform="rotate(${a + 45} -6 30)"/>`,
          )
          .join(''),
    },
  });

  def({
    id: 'B29',
    title: 'Neon lines',
    idea: 'Neon-sign lettering (letters drawn as double lines) and a unicycle drawn in double lines, like a neon tube: night rides, the Tuesday evening "balades". Retro and luminous on dark backgrounds.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'inline',
      weight: 'regular',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'neon',
    },
    main: {
      vb: [280, 150],
      draw: (D) => {
        const u = (cls, w) =>
          D.ring(-104, 28, 30, w, cls) +
          D.line(-104, 28, -90, -26, w, cls) +
          D.line(-104, -30, -78, -26, w, cls);
        return (
          u('i', 9) +
          u('p', 3) +
          ['is', 'ps']
            .map(
              (c, k) =>
                D.text(46, 0, 'ROULE TA', {
                  font: 'righteous',
                  size: 44,
                  len: 176,
                  cls: c,
                  extra: `stroke-width="${k ? 1.6 : 6}" stroke-linejoin="round"`,
                }) +
                D.text(46, 56, 'BILLE', {
                  font: 'righteous',
                  size: 44,
                  len: 176,
                  cls: c,
                  extra: `stroke-width="${k ? 1.6 : 6}" stroke-linejoin="round"`,
                }),
            )
            .join('') +
          D.eiffel(-60, 58, 44, { hole: null, detail: false })
        );
      },
    },
    mark: {
      vb: [160, 160],
      draw: (D) => {
        const u = (cls, w) =>
          D.ring(-6, 30, 46, w, cls) +
          D.line(-6, 30, 16, -50, w, cls) +
          D.line(-6, -56, 34, -50, w, cls);
        return u('i', 14) + u('p', 4);
      },
    },
  });

  def({
    id: 'B30',
    title: 'Club crest (shield)',
    idea: 'A football-style crest: a shield with RTB on a top band, a big unicycle in front of a skyline in the middle, "Paris 2005" at the bottom. The emblem tradition, in a shape other than a circle.',
    tags: {
      shape: 'portrait',
      frame: 'shield',
      type: 'squarish',
      weight: 'black',
      text: 'initials',
      unicycle: 'centre',
      'unicycle-size': 'hero',
      skyline: 'reduced',
      landmarks: ['eiffel', 'sacre-coeur'],
      tones: 2,
    },
    main: {
      vb: [180, 210],
      draw: (D) => {
        const shield =
          'M -80 -96 L 80 -96 L 80 10 Q 80 70 0 102 Q -80 70 -80 10 Z';
        return (
          `<path class="ip" stroke-width="8" stroke-linejoin="round" d="${shield}"/>` +
          D.rect(-76, -92, 152, 40) +
          D.text(0, -60, 'RTB', {
            font: 'russo',
            size: 32,
            len: 90,
            cls: 'p',
          }) +
          D.skyline(
            44,
            [
              ['sacre', -44, 22],
              ['eiffel', 40, 64],
            ],
            { cls: 'g2' },
          ) +
          D.rect(-74, 44, 148, 4) +
          D.uni(-4, 14, 26, { lean: 14, solid: true }) +
          D.text(0, 72, 'PARIS · 2005', { font: 'russo', size: 13, len: 96 })
        );
      },
    },
    mark: {
      vb: [180, 210],
      draw: (D) =>
        `<path class="ip" stroke-width="10" stroke-linejoin="round" d="M -80 -96 L 80 -96 L 80 10 Q 80 70 0 102 Q -80 70 -80 10 Z"/>` +
        D.uni(0, 18, 44, { lean: 14, solid: true }),
    },
  });

  def({
    id: 'B31',
    title: 'Parisian elegance (serif)',
    idea: 'The luxury-house route (like Sporting CP\'s rebrand): a high-contrast serif, "Roule ta Bille" in upper and lower case, a hairline rule and a small, refined Eiffel Tower and unicycle. Chic rather than sporty.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'serif',
      weight: 'black',
      text: 'one-line',
      unicycle: 'small-badge',
      'unicycle-size': 'small',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'luxury',
    },
    main: {
      vb: [300, 120],
      draw: (D) =>
        D.text(0, 10, 'Roule ta Bille', {
          font: 'playfair',
          weight: 900,
          size: 52,
          len: 280,
          italic: true,
        }) +
        D.line(-140, 34, -20, 34, 1.5) +
        D.line(20, 34, 140, 34, 1.5) +
        D.eiffel(-4, 48, 26, { detail: false }) +
        D.uni(12, 41, 6, { lean: 14 }) +
        D.text(0, 60, 'MONOCYCLE · PARIS', {
          font: 'playfair',
          weight: 900,
          size: 10,
          len: 130,
        }),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.ring(0, 0, 76, 3) +
        D.text(0, 26, 'Rb', {
          font: 'playfair',
          weight: 900,
          size: 84,
          len: 104,
          italic: true,
        }) +
        D.uni(36, -40, 10, { lean: 14 }),
    },
  });

  def({
    id: 'B32',
    title: 'Hand-drawn marker',
    idea: 'Written by hand with a marker, with an exclamation mark, and a doodled unicycle: the most casual, human, "club of friends" version. Imperfect on purpose.',
    tags: {
      shape: 'landscape',
      frame: 'none',
      type: 'hand',
      weight: 'bold',
      text: 'stacked-2',
      unicycle: 'side',
      'unicycle-size': 'medium',
      skyline: 'single-landmark',
      landmarks: ['eiffel'],
      tones: 1,
      style: 'hand-drawn',
    },
    main: {
      vb: [280, 150],
      draw: (D) =>
        D.g(
          D.text(26, -4, 'Roule ta', { font: 'marker', size: 46, len: 190 }) +
            D.text(26, 52, 'Bille !', { font: 'marker', size: 46, len: 170 }),
          'transform="rotate(-4)"',
        ) +
        D.spath(
          'M -130 56 L -70 52 M -104 30 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0 M -104 30 L -94 -18 M -104 -22 Q -92 -26 -80 -18',
          5,
        ) +
        D.spath('M -58 52 L -50 -20 L -42 52 M -54 16 L -46 16', 4),
    },
    mark: {
      vb: [160, 160],
      draw: (D) =>
        D.spath(
          'M -70 74 L 70 70 M -6 30 m -34 0 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0 M -6 30 L 10 -50 M -8 -56 Q 12 -62 32 -50',
          9,
        ),
    },
  });
})();
