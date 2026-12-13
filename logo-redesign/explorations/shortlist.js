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
})();
