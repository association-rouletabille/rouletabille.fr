/* Shortlist: the selected options, copied here to be fine-tuned. Each copy
 * starts identical to its original (same drawing, title and tags) and
 * refines it. Tuned variants are versions of it: S01.2, S01.3… (S01 is
 * version 1); the page shows the latest on top, the others folded.
 * The shortlisted logos share one simplified logo, S00 (a copy of M44, on
 * its own card), so their cards show the main logo only.
 * Loaded after the Path B scripts and simplified.js, whose options it
 * copies. */
(function () {
  const copy = (id, from, o2 = {}) => {
    const o = RTB.options.find((x) => x.id === from);
    if (!o) throw new Error(`shortlist: no option ${from}`);
    RTB.define({
      ...o,
      id,
      round: 1,
      parent: from,
      change: 'shortlisted',
      // The simplified logo is S00 now.
      idea: `${from}, shortlisted: ${o.idea.replace(/\s*Simplified: M44\.$/, '')}`,
      mark: null,
      ...o2,
    });
  };

  copy('S00', 'M44', {
    title: 'The simplified logo',
    idea: 'M44, shortlisted as the simplified logo shared by the shortlisted main logos: RTB in Big Shoulders Display Black, the unicycle over the R.',
  });
  copy('S01', 'B71');
  copy('S02', 'B106');
  copy('S03', 'B107');

  /* Versions from .2 on are standalone SVG files (shortlist/svg/<id>.svg),
   * each built from scratch by shortlist/build.mjs and inlined from
   * shortlist/svgs.js. The page recolours them: the ink follows the
   * variant, the halo shows only on the protected tryouts. */
  const file = (id) => {
    const f = window.RTB_SVGS && window.RTB_SVGS[id];
    if (!f) throw new Error(`shortlist: no svg for ${id} (npm run build:svg)`);
    // The page draws logos centred on (0, 0): the file's viewBox centre
    // goes there (already the case from the .3 versions on).
    const [x, y, w, h] = f.vb;
    return {
      vb: [w, h],
      file: true,
      draw: () =>
        `<g transform="translate(${-(x + w / 2)} ${-(y + h / 2)})"><path class="halo" fill-rule="evenodd" d="${f.halo}"/><path class="i" fill-rule="evenodd" d="${f.ink}"/></g>`,
    };
  };
  const version = (id, parent, change, idea, o2 = {}) => {
    const p = RTB.options.find((x) => x.id === parent);
    RTB.define({
      ...p,
      id,
      parent,
      change,
      idea,
      main: file(id),
      ...o2,
    });
  };
  const FILE =
    'Now a standalone SVG file, built from scratch: letters outlined from the font files, the paper cuts and the halo computed as real shapes (no filter).';
  version('S00.2', 'S00', 'standalone SVG', `S00 as a file. ${FILE}`);
  version('S01.2', 'S01', 'standalone SVG', `S01 as a file. ${FILE}`);
  version('S02.2', 'S02', 'standalone SVG', `S02 as a file. ${FILE}`);
  version('S03.2', 'S03', 'standalone SVG', `S03 as a file. ${FILE}`);
  const CENTRED =
    'Centred on (0, 0): the viewBox runs from minus half the width and height to plus half.';
  for (const n of ['00', '01', '02', '03'])
    version(
      `S${n}.3`,
      `S${n}.2`,
      'centred on (0, 0)',
      `S${n}.2 centred on (0, 0), otherwise unchanged. ${CENTRED}`,
    );
  for (const n of ['00', '01', '02', '03'])
    version(
      `S${n}.4`,
      `S${n}.3`,
      'fits a 1000 × 1000 box',
      `S${n}.3 scaled to fit a 1000 × 1000 box: its longer side (the halo included) is 1000, still centred on (0, 0). Otherwise unchanged.`,
    );
  version(
    'S00.5',
    'S00.4',
    'blocky halo',
    'S00.4 with a blocky halo: no holes between R, T and B, and its dents filled: between the saddle and the T, between the bottom of the wheel and the R, between the legs of the R, between the bottoms of R and T and of T and B (a straight line along the baseline), and between the two bowls of the B (a straight line on the right).',
  );
  version(
    'S00.6',
    'S00.4',
    'blocky halo, angles kept',
    "S00.4 with the dents of its halo filled, its angles kept (S00.5 rounded everything): the halo has sharp corners; it covers the letters' block, so there are no holes between R, T and B, the legs of the R are filled, the bottoms of R, T and B run in one straight line and the B's right side is straight from bowl to bowl; the dents between the saddle and the T and between the bottom of the wheel and the R are filled with a straight bevel (6 units, a tenth of the letter height).",
  );
  version(
    'S00.7',
    'S00.6',
    'no bevels: the edges run straight on',
    "S00.6 without the slanted bevels: the halo's top edge runs straight from the B to the left until it meets the saddle's halo, and its bottom edge runs straight along the baseline until it meets the wheel's halo, filling the dents between the saddle and the T and between the wheel and the R. Angles kept, nothing rounded.",
  );
  version(
    'S00.8',
    'S00.7',
    'unicycle slightly to the left',
    "S00.7 with the unicycle moved 2 units to the left (a thirtieth of the letter height), so its paper cut no longer chips the R's top left corner. The wheel still nibbles the bottom left of the R, a little less.",
  );
  version(
    'S01.5',
    'S01.4',
    'unicycle slightly to the left',
    "S01.4 with the unicycle moved 2 units to the left (a thirtieth of the letter height), as in S00.8, so its paper cut no longer chips the R's top left corner. TA BILLE stays where it was; the wheel still nibbles the bottom left of the R, a little less.",
  );
  version(
    'S00.9',
    'S00.8',
    'the dent on the right of the B back',
    "S00.8 with the dent on the right of the B, between its two bowls, back in the halo: the letters' block stops at the deepest point of the dent, so the halo follows the B there. Everything else as in S00.8.",
  );
  version(
    'S01.6',
    'S01.5',
    'on a plate',
    "S01.5 on a plate, as S02: ROULE and TA BILLE sit on one white rectangle, from the top of ROULE's halo to under TA BILLE, flush on the left with the halo of the T (which starts left of the R) and on the right with the E's; sharp corners top right, bottom right and bottom left. The unicycle keeps its own halo.",
  );
  version(
    'S02.5',
    'S02.4',
    'line 2 on a plate, E notches filled',
    "S02.4 with TA BILLE on a plate, as S03.7: its halo is one rectangle, flush on the left with the R's halo and on the right with the E's, with one straight edge underneath; and the notches of the E of ROULE filled, so the halo's right side runs straight from top to bottom. The rest of the halo (the skyline, the top of ROULE) as before.",
  );
  version(
    'S02.6',
    'S02.5',
    'square top corners',
    "S02.5 with the halo's top left corner (at the R) and top right corner (at the E) square instead of round.",
  );
  version(
    'S02.7',
    'S02.6',
    'skyline halo drops straight down',
    "S02.6 with the notches at both ends of the skyline's halo filled: from the far left and far right of the skyline's halo, a straight vertical edge down to the top of ROULE's halo.",
  );
  version(
    'S03.5',
    'S03.4',
    'blocky halo, angles kept',
    "S03.4 with the dents and holes of its halo filled, angles kept (sharp corners): the dents between the tops of U and L and of L and E (U, L and E as one block, the U's opening and the E's notches kept), between the R's bottom left and the T's top left and between the two E's on the right (straight edges); the holes between T and A and between the A's legs (T and A as one block, from the T's stem), and between the bottoms of B, I, L, L and E (one straight line along the baseline).",
  );
  version(
    'S03.6',
    'S03.5',
    'line 2 on a plate',
    "S03.5 with TA BILLE on a plate: its halo is one rectangle, flush on the left with the R's halo and on the right with the halo of the E of ROULE, with one straight edge under TA and BILLE and the gap between them filled; a piece is taken out under the T's left arm, as before.",
  );
  version(
    'S03.7',
    'S03.6',
    'plate whole, E notches filled',
    "S03.6 with the plate whole (the space under the T's left arm filled) and the notches of the E of ROULE filled: the halo's right side runs straight from top to bottom.",
  );
})();
