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
    const [w, h] = f.vb;
    return {
      vb: f.vb,
      file: true,
      draw: () =>
        `<g transform="translate(${-w / 2} ${-h / 2})"><path class="halo" fill-rule="evenodd" d="${f.halo}"/><path class="i" fill-rule="evenodd" d="${f.ink}"/></g>`,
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
})();
