/* Path B, round 2: the fixed unicycle and skyline (shared/assets.js) in
 * layouts taken from real logos (patterns P1-P11 of SOURCES.md).
 * Nothing is drawn but type and, sparingly, a plain shape. */
(function () {
  const def = (o) => RTB.define({ round: 2, ...o });
  const T = (D, x, y, s, size, font, o = {}) =>
    D.text(x, y, s, { size, font, ...o });

  /* B33. Concept 5 of the plan (P2). */
  def({
    id: 'B33',
    title: 'Unicycle beside ROULE / TA BILLE',
    idea: 'Concept 5 of the plan, with the fixed assets: the unicycle as tall as the whole block on the left; ROULE over TA BILLE on the right, TA in grey; the skyline, both halves joined, crowns the text. Simplified: RTB with the unicycle overlapping the R, cut out by a paper outline.',
    tags: {
      pattern: 'P2',
      shape: 'wide',
      type: 'heavy-grotesque',
      text: ['stacked', 'ta-grey'],
      unicycle: 'left',
      skyline: ['joined', 'above-text'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.uniF({ x: -64, y: 44, h: 88 }) +
        D.skyF({ x: 44, y: -24, w: 104, parts: 'LR', gap: 120, bridge: true }) +
        T(D, 44, 8, 'ROULE', 38, 'archivo', { len: 104 }) +
        T(D, -8, 42, 'TA', 30, 'archivo', {
          anchor: 'start',
          cls: 'g1',
          len: 34,
        }) +
        T(D, 96, 42, 'BILLE', 30, 'archivo', { anchor: 'end', len: 56 }),
    },
    mark: {
      vb: [150, 100],
      draw: (D) =>
        T(D, 33, 22, 'RTB', 52, 'archivo', { len: 80 }) +
        D.uniF({ x: -42, y: 40, h: 80, outline: 4 }),
    },
  });

  /* B34. P4: the unicycle is the O of ROULE. */
  def({
    id: 'B34',
    title: 'The wheel is the O',
    idea: 'P4, symbol replacing a letter: the wheel takes the place of the O in ROULE, seat post and saddle rising above the word. TA BILLE below. The skyline, halves joined, runs under the whole block as its ground line. Simplified: R + unicycle.',
    tags: {
      pattern: 'P4',
      shape: 'wide',
      type: 'heavy-grotesque',
      text: ['stacked', 'letter-swap'],
      unicycle: 'as-letter',
      skyline: ['joined', 'below-text'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) => {
        // ROULE with the wheel as O: R | wheel | ULE.
        const size = 37;
        return (
          T(D, -88, -6, 'R', size, 'archivo', { anchor: 'start' }) +
          D.uniF({ x: -40, y: -5.5, h: 44, anchor: 'base' }) +
          T(D, -18, -6, 'ULE', size, 'archivo', { anchor: 'start', len: 106 }) +
          T(D, 0, 20, 'TA BILLE', 26, 'archivo', { len: 176 }) +
          D.skyF({ x: 0, y: 48, w: 128, parts: 'LR', gap: 40, bridge: true })
        );
      },
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        T(D, -48, 30, 'R', 64, 'archivo', { anchor: 'start' }) +
        D.uniF({ x: 20, y: 31, h: 74 }),
    },
  });

  /* B35. P5 + motion: the unicycle rides on top of the word. */
  def({
    id: 'B35',
    title: 'Riding on the word',
    idea: 'P5, heavy stacked wordmark: a short ROULE TA over a huge BILLE, in a wide, very heavy face. The unicycle rides on the top edge of BILLE, in the space that ROULE TA leaves free: the word is its ground. The skyline, halves joined, stands on ROULE TA. Simplified: the unicycle on a thick bar.',
    tags: {
      pattern: 'P5',
      shape: 'wide',
      type: 'wide-heavy',
      text: 'stacked',
      unicycle: 'rides-text',
      skyline: ['joined', 'above-text'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({
          x: -96,
          y: -24,
          w: 112,
          parts: 'LR',
          gap: 200,
          bridge: true,
          anchor: 'bl',
        }) +
        T(D, -96, 2, 'ROULE TA', 26, 'archivox', {
          anchor: 'start',
          len: 112,
          extra: 'font-stretch="125%"',
        }) +
        T(D, 0, 46, 'BILLE', 46, 'archivox', {
          len: 192,
          extra: 'font-stretch="125%"',
        }) +
        D.uniF({ x: 62, y: 13.5, h: 58, rot: -12 }),
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        D.rect(-46, 34, 92, 12, 'i', 2) +
        D.uniF({ x: -6, y: 34, h: 80, rot: -12 }),
    },
  });

  /* B36. P6: inverted block, the skyline stands on it. */
  def({
    id: 'B36',
    title: 'Skyline on a block',
    idea: 'P6, inverted block: ROULE TA BILLE knocked out of a solid bar, in a condensed face; the skyline stands on the top edge of the bar, the bar is its ground. The unicycle, in paper, rides inside the bar. The block protects itself on any background. Simplified: the bar with RTB.',
    tags: {
      pattern: 'P6',
      shape: 'wide',
      frame: 'block',
      type: 'condensed',
      text: 'one-line',
      unicycle: 'inside-block',
      skyline: ['split', 'on-block'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: -6, w: 196, parts: 'LR', gap: 430 }) +
        D.rect(-98, -8, 196, 46, 'i', 3) +
        T(D, -90, 28, 'ROULE TA BILLE', 40, 'anton', {
          anchor: 'start',
          len: 146,
          cls: 'p',
        }) +
        D.uniF({ x: 76, y: 33, h: 38, cls: 'p', back: 'i' }),
    },
    mark: {
      vb: [140, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: -14, w: 132, parts: 'L' }) +
        D.rect(-66, -16, 132, 56, 'i', 3) +
        T(D, -58, 30, 'RTB', 52, 'anton', {
          anchor: 'start',
          len: 72,
          cls: 'p',
        }) +
        D.uniF({ x: 40, y: 34, h: 44, cls: 'p', back: 'i' }),
    },
  });

  /* B37. P7: roundel monogram + wordmark. */
  def({
    id: 'B37',
    title: 'Roundel and name',
    idea: 'P7, monogram in a roundel, like a metro sign: a solid disc holds the unicycle in paper; beside it ROULE TA BILLE on two lines and the full skyline as a thin ground under the name. The roundel alone is the simplified mark.',
    tags: {
      pattern: 'P7',
      shape: 'wide',
      frame: 'roundel',
      type: 'geometric',
      text: 'stacked',
      unicycle: 'in-roundel',
      skyline: ['split', 'below-text'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.circle(-58, 0, 40, 'i') +
        D.uniF({ x: -58, y: 2, h: 56, anchor: 'c', cls: 'p', back: 'i' }) +
        T(D, -10, -6, 'ROULE TA', 25, 'spartan', {
          anchor: 'start',
          weight: 900,
          len: 106,
        }) +
        T(D, -10, 20, 'BILLE', 25, 'spartan', {
          anchor: 'start',
          weight: 900,
          len: 66,
        }) +
        D.skyF({ x: -10, y: 38, w: 106, parts: 'LR', anchor: 'bl' }),
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        D.circle(0, 0, 48, 'i') +
        D.uniF({ x: 0, y: 2, h: 68, anchor: 'c', cls: 'p', back: 'i' }),
    },
  });

  /* B38. P8: big RTB, the unicycle in front of the B. */
  def({
    id: 'B38',
    title: 'RTB with the unicycle in front',
    idea: "P8, letter fused with a symbol: very wide RTB, the unicycle standing in front of the B and cut out of it by a paper outline that follows its silhouette (the plan's simplified RTB). Main logo: the same mark with the skyline above and the full name below in small capitals.",
    tags: {
      pattern: 'P8',
      shape: 'wide',
      type: 'wide-heavy',
      text: ['initials', 'name-small'],
      unicycle: 'overlaps-text',
      skyline: ['split', 'above-text'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: -30, y: -22, w: 136, parts: 'LR', gap: 430 }) +
        T(D, -30, 18, 'RTB', 44, 'archivox', {
          len: 136,
          extra: 'font-stretch="125%"',
        }) +
        D.uniF({ x: 58, y: 22, h: 58, outline: 3 }) +
        T(D, -30, 40, 'ROULE TA BILLE', 15, 'archivox', {
          len: 136,
          cls: 'g1',
          extra: 'font-stretch="125%"',
        }),
    },
    mark: {
      vb: [160, 100],
      draw: (D) =>
        T(D, -26, 24, 'RTB', 52, 'archivox', {
          len: 100,
          extra: 'font-stretch="125%"',
        }) + D.uniF({ x: 44, y: 28, h: 66, outline: 3.5 }),
    },
  });

  /* B39. P9: script name, the skyline is its underline. */
  def({
    id: 'B39',
    title: 'Script on a skyline underline',
    idea: 'P9, script wordmark with a swash: "Roule ta bille" in a heavy rounded script; instead of a drawn swash, the skyline (halves joined by the ground line) is the underline, and the unicycle rides off its right end. Simplified: "rtb" in the same script with the unicycle.',
    tags: {
      pattern: 'P9',
      shape: 'wide',
      type: 'script',
      text: 'one-line',
      unicycle: 'rides-skyline',
      skyline: ['joined', 'underline'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        T(D, -26, 4, 'Roule ta bille', 32, 'pacifico', { len: 144 }) +
        D.skyF({
          x: -98,
          y: 40,
          w: 136,
          parts: 'LR',
          gap: 120,
          bridge: true,
          anchor: 'bl',
        }) +
        D.uniF({
          x: 70,
          y: 40 - D.skySize({ w: 136, parts: 'LR', gap: 120 }).ground,
          h: 52,
          rot: -10,
        }),
    },
    mark: {
      vb: [120, 100],
      draw: (D) =>
        T(D, -26, 22, 'rtb', 46, 'pacifico', { len: 60 }) +
        D.uniF({ x: 30, y: 30, h: 56, rot: -10 }),
    },
  });

  /* B40. P10: the whole lockup tilted. */
  def({
    id: 'B40',
    title: 'Tilted for speed',
    idea: 'P10, tilted name: ROULE TA BILLE in a condensed heavy face on two lines, the whole block rotated up by 8°, the unicycle leaning forward at the end. Motion with no added graphics. The skyline stays level underneath as the horizon, which makes the tilt read as a climb.',
    tags: {
      pattern: 'P10',
      shape: 'wide',
      type: 'condensed',
      text: ['stacked', 'tilted'],
      unicycle: 'right',
      skyline: ['split', 'below-text'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: 46, w: 196, parts: 'LR', cls: 'g1' }) +
        D.g(
          T(D, -36, -12, 'ROULE TA', 38, 'bebas', { len: 116 }) +
            T(D, -36, 16, 'BILLE', 38, 'bebas', { len: 116 }) +
            D.uniF({ x: 58, y: 16, h: 50, rot: 8 }),
          'transform="rotate(-8)"',
        ),
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        D.g(
          T(D, -22, 20, 'RTB', 48, 'bebas', { len: 54 }) +
            D.uniF({ x: 28, y: 20, h: 52, rot: 8 }),
          'transform="rotate(-8)"',
        ),
    },
  });

  /* B41. P11: grid of initials, one cell is the unicycle. */
  def({
    id: 'B41',
    title: 'Four-cell grid',
    idea: "P11, grid of initials: R, T and B in three cells of a 2×2 grid, the fourth cell holds the unicycle. The grid is the simplified mark; the main logo puts the skyline over the grid's width and the full name to its right.",
    tags: {
      pattern: 'P11',
      shape: ['square', 'wide'],
      frame: 'grid',
      type: 'squarish',
      text: ['initials', 'stacked'],
      unicycle: 'in-grid',
      skyline: ['split', 'beside'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) => {
        const cell = (x, y, c) => D.rect(x, y, 40, 40, c, 3);
        return (
          cell(-96, -44, 'i') +
          cell(-54, -44, 'i') +
          cell(-96, -2, 'i') +
          cell(-54, -2, 'g2') +
          T(D, -76, -10, 'R', 34, 'russo', { cls: 'p' }) +
          T(D, -34, -10, 'T', 34, 'russo', { cls: 'p' }) +
          T(D, -76, 32, 'B', 34, 'russo', { cls: 'p' }) +
          D.uniF({ x: -34, y: 18, h: 32, anchor: 'c', back: 'g2' }) +
          D.skyF({
            x: 2,
            y: -10,
            w: 94,
            parts: 'LR',
            gap: 140,
            bridge: true,
            anchor: 'bl',
          }) +
          T(D, 2, 14, 'ROULE TA', 21, 'russo', { anchor: 'start', len: 94 }) +
          T(D, 2, 37, 'BILLE', 21, 'russo', { anchor: 'start', len: 58 })
        );
      },
    },
    mark: {
      vb: [100, 100],
      draw: (D) => {
        const cell = (x, y, c) => D.rect(x, y, 46, 46, c, 4);
        return (
          cell(-48, -48, 'i') +
          cell(2, -48, 'i') +
          cell(-48, 2, 'i') +
          cell(2, 2, 'g2') +
          T(D, -25, -10, 'R', 40, 'russo', { cls: 'p' }) +
          T(D, 25, -10, 'T', 40, 'russo', { cls: 'p' }) +
          T(D, -25, 40, 'B', 40, 'russo', { cls: 'p' }) +
          D.uniF({ x: 25, y: 25, h: 38, anchor: 'c', back: 'g2' })
        );
      },
    },
  });

  /* B42. Skyline halves as word separators. */
  def({
    id: 'B42',
    title: 'Landmarks between the words',
    idea: "The original logo's middle band, turned into a one-line name: ROULE, then the left half of the skyline, TA, the right half, BILLE, all on one ground line, with the unicycle at the end. Built for a wide header. Simplified: TA between the two halves, the core of the old stamp.",
    tags: {
      pattern: 'P2',
      shape: 'banner',
      type: 'heavy-grotesque',
      text: 'one-line',
      unicycle: 'right',
      skyline: ['split', 'between-words'],
      tones: 1,
    },
    main: {
      vb: [200, 50],
      draw: (D) => {
        const y = 14;
        return (
          T(D, -99, y, 'ROULE', 22, 'archivo', { anchor: 'start', len: 46 }) +
          D.skyF({ x: -51, y, w: 40, parts: 'L', anchor: 'bl' }) +
          T(D, -10, y, 'TA', 22, 'archivo', { anchor: 'start', len: 22 }) +
          D.skyF({ x: 14, y, w: 27, parts: 'R', anchor: 'bl' }) +
          T(D, 43, y, 'BILLE', 22, 'archivo', { anchor: 'start', len: 36 }) +
          D.uniF({ x: 92, y, h: 24 })
        );
      },
    },
    mark: {
      vb: [140, 60],
      draw: (D) =>
        D.skyF({ x: -16, y: 18, w: 52, parts: 'L', anchor: 'br' }) +
        T(D, 0, 18, 'TA', 26, 'archivo', { len: 30 }) +
        D.skyF({ x: 16, y: 18, w: 35, parts: 'R', anchor: 'bl' }) +
        D.uniF({ x: 61, y: 18, h: 30 }),
    },
  });

  /* B43. BILLE leaves room for the unicycle. */
  def({
    id: 'B43',
    title: 'The unicycle fills the gap after BILLE',
    idea: 'ROULE TA on the first line is longer than BILLE on the second: the unicycle stands in the space left after BILLE, so the block is a full rectangle. The skyline, halves joined, sits on top. Simplified: BILLE dropped, RTB with the unicycle in the same slot.',
    tags: {
      pattern: 'P5',
      shape: 'wide',
      type: 'squarish',
      text: 'stacked',
      unicycle: 'fills-gap',
      skyline: ['joined', 'above-text'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({
          x: -95,
          y: -22,
          w: 150,
          parts: 'LR',
          gap: 200,
          bridge: true,
          anchor: 'bl',
        }) +
        T(D, -95, 10, 'ROULE TA', 36, 'russo', { anchor: 'start', len: 190 }) +
        T(D, -95, 46, 'BILLE', 36, 'russo', { anchor: 'start', len: 112 }) +
        D.uniF({ x: 50, y: 46, h: 36, rot: -6 }),
    },
    mark: {
      vb: [140, 100],
      draw: (D) =>
        T(D, -66, 30, 'RTB', 54, 'russo', { anchor: 'start', len: 86 }) +
        D.uniF({ x: 44, y: 30, h: 70, rot: -6 }),
    },
  });

  /* B44. P3: skyline crown over a heavy centred name. */
  def({
    id: 'B44',
    title: 'Crown and stack, centred',
    idea: 'P3, symbol above the name, fully centred and symmetric: the skyline (both halves, original gap) as a crown, the unicycle upright in the gap where TA used to be, ROULE TA BILLE in two centred lines of a heavy slab serif, a complete break from the grotesques. Simplified: the unicycle between the two halves.',
    tags: {
      pattern: 'P3',
      shape: 'square',
      type: 'slab',
      text: 'stacked',
      unicycle: 'centre',
      skyline: ['split', 'above-text'],
      tones: 1,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: -12, w: 150, parts: 'LR' }) +
        D.uniF({ x: -3, y: -12, h: 44, rot: -26 }) +
        T(D, 0, 16, 'ROULE TA', 28, 'alfaslab', { len: 150 }) +
        T(D, 0, 46, 'BILLE', 28, 'alfaslab', { len: 100 }),
    },
    mark: {
      vb: [140, 90],
      draw: (D) =>
        D.skyF({ x: 0, y: 40, w: 136, parts: 'LR', gap: 700 }) +
        D.uniF({ x: -6, y: 40, h: 62, rot: -26 }),
    },
  });

  /* B45. Stencil sign, two tones. */
  def({
    id: 'B45',
    title: 'Grey skyline behind, black unicycle in front',
    idea: 'Tone hierarchy instead of drawing: the skyline, scaled up to the full width, sits behind in the light grey; the unicycle, big and black, stands in front of it at the left; ROULE TA BILLE in one heavy condensed line underneath. The grey stops the skyline from competing with the unicycle. Simplified: unicycle in front of the grey left half.',
    tags: {
      pattern: 'P2',
      shape: 'wide',
      type: 'condensed',
      text: 'one-line',
      unicycle: ['left', 'in-front'],
      skyline: ['split', 'behind'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: 14, w: 198, parts: 'LR', cls: 'g2', back: null }) +
        D.uniF({ x: -64, y: 14, h: 58, rot: -8, outline: 2 }) +
        T(D, 0, 47, 'ROULE TA BILLE', 34, 'barlowc', { weight: 800, len: 196 }),
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: 40, w: 98, parts: 'L', cls: 'g2', back: null }) +
        D.uniF({ x: 4, y: 40, h: 76, rot: -8, outline: 2.5 }),
    },
  });

  /* B46. P2, square stack, rounded type. */
  def({
    id: 'B46',
    title: 'Friendly square',
    idea: 'P2 in a square: a rounded, friendly face (Fredoka) instead of the sport grotesques, ROULE / TA / BILLE on three lines with TA small and grey, the unicycle leaning into the text from the left and the left half of the skyline under it. Tests whether a softer voice suits a club better than a sport brand.',
    tags: {
      pattern: 'P2',
      shape: 'square',
      type: 'rounded',
      text: ['stacked', 'ta-grey'],
      unicycle: 'left',
      skyline: ['half-left', 'below'],
      tones: 2,
    },
    main: {
      vb: [200, 100],
      draw: (D) =>
        D.skyF({ x: -6, y: 46, w: 92, parts: 'L', anchor: 'br' }) +
        D.uniF({ x: -64, y: 36, h: 70, rot: -4 }) +
        T(D, 0, -12, 'ROULE', 36, 'fredoka', {
          anchor: 'start',
          weight: 700,
          len: 96,
        }) +
        T(D, 0, 8, 'TA', 18, 'fredoka', {
          anchor: 'start',
          weight: 700,
          cls: 'g1',
        }) +
        T(D, 0, 42, 'BILLE', 36, 'fredoka', {
          anchor: 'start',
          weight: 700,
          len: 86,
        }),
    },
    mark: {
      vb: [100, 100],
      draw: (D) =>
        D.skyF({ x: 0, y: 44, w: 96, parts: 'L' }) +
        D.uniF({ x: -8, y: 34, h: 78, rot: -4 }),
    },
  });
})();
