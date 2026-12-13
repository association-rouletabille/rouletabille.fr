# Design ledger

A running log of the logo exploration: what was tried and why, what
worked, what didn't, and where to go next. Newest entries at the bottom of
each section. Votes themselves are in
[`explorations/votes.md`](explorations/votes.md); rules in
[`explorations/README.md`](explorations/README.md).

## Separate threads

Work items that run alongside the option rounds.

### T1. Skyline redesign

- **Status**: done for now (2026-12-10): the isolated skyline is in
  [`skyline.svg`](skyline.svg) as two paths, "left" (building, Sacré-Cœur,
  Eiffel Tower) and "right" (Arc de Triomphe, Louvre pyramid). It is a
  fixed asset from round 2 on.
- **Why**: the current skyline needs work (see `PLAN.md`, issues: noisy,
  landmarks hard to recognise, filler blocks). Many options in both paths
  use a skyline, so it deserves its own exploration, independent of any
  single logo.
- **Scope**:
  - Each landmark drawn as a bold, recognisable silhouette that holds at
    72 / 40 px: Eiffel Tower, Sacré-Cœur, Arc de Triomphe, Louvre pyramid;
    candidates to add: Notre-Dame, Haussmann buildings, Montmartre, the
    Seine, the Pont Neuf, the Panthéon, the Centre Pompidou, the
    Grand Palais.
  - Skyline compositions: which landmarks, order, spacing, relative
    heights (true scale vs. stylised), with or without a ground line,
    filled vs. outline vs. negative space, number of tones (a back row in
    grey for depth).
  - How many landmarks survive at each size (full logo, 72 px, 40 px).
- **Output**: a skyline set (shared drawings in `explorations/shared/`)
  that every option can reuse, and possibly its own exploration page with
  its own votes (identifiers to decide, for example `S01`).
- **Current state**: the first-round options use placeholder landmark
  drawings from `shared/lib.js` (`eiffel`, `arcDeTriomphe`, `louvre`,
  `sacreCoeur`, `notreDame`, `haussmann`). Judge options on their idea,
  not on the landmark drawings: those will improve in this thread.
- **2026-12-10**: the skyline is being isolated from the current logo by
  hand (outside this ledger). Once delivered it becomes a **fixed asset**
  (see "Fixed assets" below); redrawing it is out of scope for the option
  rounds.

### T2. Inspiration dataset

- **Status**: first pass done (2026-12-10): 213 logos, 11 layout patterns
  (P1–P11) written to SOURCES.md. More can be harvested from subcategories
  (sports logos by country, logos by subject) if a pattern needs examples.
- **Why**: options should build on proven logo patterns rather than on
  invention from scratch.
- **How**: SVG logos harvested from Wikimedia Commons (sports clubs,
  football, basketball, rugby, athletics, text logos, simplified logos,
  round logos, products, cultural institutions…), stored as thumbnails
  with metadata in `logo-redesign/inspiration/` (**git-ignored, temporary**,
  inspiration only), viewed as numbered contact sheets and classified by
  layout pattern.
- **Output**: a catalogue of layout patterns (how a symbol and a name are
  combined), with example references, in [`SOURCES.md`](SOURCES.md). The
  patterns become the layout templates of the next round.

## Fixed assets (rule since 2026-12-10)

The unicycle and the skyline are **fixed**: they may be **rotated** and
**scaled proportionally**, nothing else (no redrawing, no stretching, no
cropping, no restyling).

- Unicycle: [`src/assets/unicycle.svg`](../src/assets/unicycle.svg).
- Skyline: [`skyline.svg`](skyline.svg), halves "left" and "right". The
  halves may be used alone, swapped, spaced apart or **joined**: their ground
  lines can be bridged so they read as one line (for layouts where TA is not
  in the gap).

Both are copied, unchanged, into `explorations/shared/assets.js` by
`explorations/shared/build-assets.mjs` (rerun it after changing either
file). In the pages they are drawn with `D.uniF()` and `D.skyF()`. Two
additions keep the logo opaque, without changing the drawings: a paper
fill inside the wheel and under the skyline outline, and an optional paper
outline around the unicycle where it overlaps something.

Everything else is open: typefaces, weights, case, line breaks, shades,
positions, orientation, scale ratios, frames. Graphic additions (frames,
lines, effects, extra icons) are kept to a **bare minimum**.

## Rounds

### Round 1 (2026-12-10): broad exploration

**Goal**: cover as much of the design space as possible, for both paths.
Each option brings a distinct idea; no refinements yet. Volume over
polish: the point is to find which directions deserve work.

**Sources that shaped it** (details in [`SOURCES.md`](SOURCES.md)):

- Responsive logo systems: full / primary / compact / icon levels; drop
  elements as space shrinks; the compact mark must not rely on small
  text.
- Graphéine's Paris tourism logo: Paris built **into a letter** (the A as
  the Eiffel Tower) instead of added as an icon.
- City of Paris logo: a **single stroke**.
- Paris Region: the tower **in negative space**.
- Gestalt closure: two arcs of text can read as a full circle (path A
  "text is the ring").
- Sports club guidance: a sport element identifiable by strangers, a local
  landmark, the name readable, merchandise-friendly.
- Pack Hacker: same frame and same signature detail in both versions.

**Shared building blocks**: unicycle (`uni`), landmarks, text on arcs
(`ringText`), marble, wave, all in `explorations/shared/lib.js`. Fonts from
Google Fonts, used as live text (not outlined) for quick comparison.

**What was tried** (full descriptions on the cards):

Path A, 24 options, the stamp kept and fixed along different axes:

- _Baseline_: A01 clean refresh.
- _The outline_: A02 text is the ring (no circle; idea from the plan), A08
  scalloped seal, A14 ring as the périphérique, A20 running track, A21
  spoked rim, A23 tyre tread.
- _The unicycle's place_: A03 separate hero riding on TA (idea from the plan),
  A04 the ring is the wheel, A09 full-circle text with a hero unicycle,
  A15 the Eiffel Tower is the unicycle.
- _Contrast and tones_: A05 solid reversed seal, A06 black band with white
  letters, A11 skyline cut out of a bar, A12 tone hierarchy, A17 riso
  misprint.
- _Paris treatment_: A10 sunset horizon, A16 A of TA as the Eiffel Tower,
  A22 giant skyline with a condensed name.
- _Name treatment_: A18 RTB at the centre.
- _Energy_: A07 postmark with waves (landscape), A19 sport bar, A24
  stamp in motion.
- _Pun_: A13 the wheel is a marble.

Path B, 32 options, each a different concept:

- _Pack Hacker model_: B01 skyline frame.
- _Concept 5 of the plan_: B02 (unicycle left, grey TA) and B03 (unicycle right).
- _Letters as symbols_: B04 O is the wheel, B08 B rolls, B10 Eiffel A,
  B12 marble o + Eiffel i, B18 O and I together.
- _Paris objects instead of landmarks_: B05 street plaque, B06 metro
  line, B15 metro ticket, B19 bridge over the Seine, B22 road sign, B23
  Haussmann façade, B26 arrondissement spiral.
- _Graphic structures_: B09 negative block, B13 four-tile grid, B20
  monospace grid (matches the site), B21 wheel in a square, B30 club
  crest.
- _Styles_: B07 single line, B11 tyre track, B14 varsity, B16 sticker,
  B17 vertical poster, B24 3D letters, B25 speed, B27 pixel, B28 stencil,
  B29 neon, B31 luxury serif, B32 hand-drawn.

**Fixes made while building** (for the record): colours did not reach
shapes drawn through SVG `<use>` (Chrome resolves the CSS variables where
the shape is defined), so each logo is inlined in every instance. Monoton
(neon) turned out to be a multicoloured font, which breaks the one-ink
rule: replaced by outlined Righteous.

**Known limits of this round**:

- Landmark drawings are placeholders (see T1).
- Protected variants use an SVG filter (a dilated silhouette in the paper
  colour). Counters wider than the halo (inside an O, a wheel) are not
  filled by it; the real files will need a drawn outline shape.
- Text is live and fitted with `textLength`, so letter spacing is
  approximate; some fonts get stretched or squeezed.
- The "photo" background is a busy gradient standing in for a photo.

**Results** (2026-12-10, overall verdict before any vote): the drawing
quality is too poor. Inventing a new unicycle and new landmarks for every
option does not help; neither do the many graphic additions.

**Next directions**: keep the unicycle and the skyline fixed (see "Fixed
assets"), vary only typography, tones, placement, orientation and scale,
and base layouts on patterns found in real logos (T2).

### Round 2 (2026-12-10): fixed assets in proven layouts

- **Goal**: stop judging drawings. The unicycle and skyline are fixed
  (rotate and scale only); options differ by layout, type, tones and
  placement, and each layout comes from a pattern of SOURCES.md (P1-P11).
- **Path A (A25-A32)**, the stamp:
  - A25 is the current layout rebuilt with the fixes only.
  - A26 drops the circle (the words make the ring).
  - A27 swaps TA and the unicycle.
  - A28 is the solid reversed disc.
  - A29 puts the unicycle on top of a thick text band.
  - A30 has the name on one arc, the skyline as horizon and the unicycle below.
  - A31 is the half stamp sitting on the skyline.
  - A32 is A25 with the middle band tilted.
- **Path B (B33-B46)**, one per pattern:
  - P2: B33 (Concept 5 of the plan), B42 (landmarks between the words) and B45 (grey skyline, black unicycle).
  - P4: B34, where the wheel is the O of ROULE.
  - P5: B35, where the unicycle rides on BILLE, and B43, where the unicycle fills the gap after BILLE.
  - P6: B36, skyline on a black block.
  - P7: B37, roundel.
  - P8: B38, RTB with the unicycle overlapping the B.
  - P9: B39, script on a skyline underline.
  - P10: B40, tilted.
  - P11: B41, 2×2 grid.
  - P3: B44, centred crown.
  - B46: P2 with rounded type.
- **Type**: bolder faces, one per option, to tell type voices apart
  (Archivo Black, Anton, Russo One, League Spartan, Unbounded, Fredoka,
  Archivo wide, Bebas Neue, Barlow Condensed, Alfa Slab One, Pacifico).
- **Pages**: the latest round is open and older rounds are folded; the header
  mock now keeps the logo's proportions at 72 / 40 px height.
- **Results**: (to fill in from the votes)

### Round 3 (2026-12-10): Path A, no circle, wide type

- **Request**: drop the circle and let wide fonts recreate it: ROULE over a
  large angle of the top half, TA BILLE over the bottom half.
- **Layout (A33-A40, one typeface each)**:
  - ROULE spans 150° at the top and TA BILLE 128° at the bottom.
  - The type is scaled to fill each angle, so the two words may differ in size.
  - The gaps left at 3 and 9 o'clock let the skyline run through, as in the original stamp.
  - With TA gone from the middle, the two halves are joined and the unicycle stands in the gap.
  - The simplified version is RTB on the top arc over the unicycle.
- **Typefaces**: Archivo expanded, Krona One, Unbounded, Rubik Mono One,
  Lexend Zetta, Syncopate, Dela Gothic One, Michroma.
- **Refinements of A33**: A41 has TA in grey; A42 has a bigger unicycle in front of a grey skyline.
- **Fix made while building**: Chrome ignores `textLength` on a text path,
  so arched text did not fill its angle and centred wrongly. Arched text is
  now measured after the fonts load and fitted by letter spacing (or by
  font size, `fit: 'size'`). This also changes the arched text of rounds 1
  and 2 slightly: their angles are now applied as written.
- **Results**: (to fill in from the votes)

### Round 4 (2026-12-10): Path A, unicycle in the centre, skyline split

- **Request**: the unicycle in the centre with the skyline broken down on its
  left and right; and keep the unicycle's own lean (it had been rotated
  upright in Path A).
- **Lean**: every Path A option of rounds 2 to 4 now draws the unicycle at
  its own angle (rotation 0). A29 and A32 were changed too: in A32 the lean is
  kept relative to the page, inside the tilted band.
- **Options**: A43 to A48 share A33's wide ring (Archivo expanded) and change one
  thing each.
  - A43 has the halves pulled apart around the unicycle, with no ground line under it.
  - A44 swaps the halves.
  - A45 has a bigger unicycle and a smaller skyline.
  - A46 tilts the halves down by 12°, like a hill.
  - A47 drops the halves below the unicycle.
  - A48 has the skyline in grey.
- **Results**: (to fill in from the votes)

### Round 5 (2026-12-10): Path A, centred unicycle, skyline to the edge

- **Feedback on round 4**:
  - The unicycle sat too high.
  - The split skyline works better with the Eiffel Tower on the right (as in A44).
  - Each half should be centred vertically in the gap between the words on its side (R / T on the left).
  - Each half should touch the circle around the logo.
  - The simplified version did not work.
- **Main logo (A49-A52)**:
  - The unicycle's box is centred on the circle.
  - Each half is centred on its side gap: halfway between the end of ROULE (150° arc) and the start of TA BILLE (128° arc), on the middle of the text band.
  - Each half's outer end touches a circle of radius 98.5.
  - A49 keeps both halves at the same scale, so the gaps next to the unicycle differ.
  - A50 scales the halves separately, so each one fills its side.
  - A51 has a bigger unicycle.
  - A52 has the skyline in grey.
- **Simplified (A53-A57, same main as A49)**:
  - R, T, B are stacked in Archivo expanded, with the unicycle beside them.
  - The variants: unicycle on the right (A49) or left (A53), as tall as the stack, or 60% of it and centred (A54, A56) or standing on the baseline of the B (A55, A57).
- **Simplified, rectangular (A58-A62, same main as A49)**:
  - RTB is set on one line in a very heavy condensed face, letters taller than wide: Anton, Big Shoulders Display Black, Oswald Bold, Barlow Condensed ExtraBold, Archivo Black at 62.5% width.
  - The unicycle is 1.12× the cap height and stands on the baseline at the left, covering the left 30% of the R with a paper outline.
  - At 50% overlap the saddle hid the bowl of the R.
- **Measured**: Archivo expanded 900 has a cap height of 0.69 em and letters about 0.86 em wide.
- **Results**: (to fill in from the votes)

### Simplified logo, round 1 (2026-12-10): its own page

- **Decision**: the rectangular simplified version of path A (A58: RTB, the
  unicycle on the left with its saddle in front of the R) works. It becomes
  the simplified logo **whatever path is chosen**, explored on its own page,
  `explorations/simplified.html`, identifiers `M01`...
- **Options (M01-M16)**:
  - M01 is A58.
  - M02 puts the saddle above the R; the unicycle is 1.42× the cap height and the wheel only grazes the R.
  - M03 sets R, T, B tight.
  - M04 combines M02 and M03.
  - M05-M11 are M04 in less round faces: League Gothic, Antonio, Sofia Sans Extra Condensed, Saira Extra Condensed, Big Shoulders Display, Barlow Condensed Black, Archivo Black at 62.5%.
  - M12 and M13 add the skyline on top of RTB.
  - M14 adds "Roule Ta Bille" below and M15 "ROULE TA BILLE" below.
  - M16 adds both.
- **First feedback**: Barlow Condensed Black (M10) is too heavy for the
  density of the unicycle. Big Shoulders (M09) and Saira (M08) are
  interesting: the R has a long, tall counter.
- **Added (M17-M25)**:
  - M17: ROULE TA BILLE from under the unicycle to the end of the B, the type scaled to fill the width. Spreading the letters instead left large gaps.
  - M18: the name at its natural width, centred on unicycle + RTB.
  - M19: the wheel overlaps the bottom of the R, by a third of its width.
  - M20: the same with a bigger unicycle (1.65×).
  - M21 and M22: M19 in Big Shoulders and in Saira.
  - M23-M25: close to the hand-lettered "BAR" of the Joe Bar Team comic (tall, heavy, squared bowls, letters touching). M23 is Big Shoulders with the letters overlapping and cut apart by paper outlines, M24 is Alumni Sans Black, M25 is Anton overlapping. Six Caps was tried and dropped: far too light.
- **Clarified**: "wheel in front of the bottom of the R" also means that the
  unicycle does not share the letters' baseline: it stands slightly below.
  M19 to M22 now drop it by 0.12× the letter height. M26 to M28 drop it by
  0.3× (M26 from M19, M27 from M20, M28 in Big Shoulders).
- **Dropped**: M26-M28 (wheel lower): the R can no longer be read. Lowering
  the wheel also moves it further into the R. The identifiers are not
  reused.
- **Readable R (M29-M36)**: the wheel only nibbles the bottom left of the
  R and the saddle stays above it.
  - M29: 15% overlap, 0.06× drop, unicycle 1.5× the letter height.
  - M30: a thinner outline.
  - M31 and M32: the wheel left open, so the R shows inside it (an exception to the opaque rule). M32 also has 25% overlap.
  - M33 and M34: Big Shoulders and Saira.
  - M35: Big Shoulders with the open wheel.
  - M36: the unicycle at 1.7× with 12% overlap.
  - What hides the R: the amount of overlap, the outline width and the paper fill inside the wheel.
- **Feedback**: all of M29-M36 are better. The thinner cut (M30) is liked.
  The see-through wheel (M31, M32, M35) brings nothing: **the wheel stays
  opaque**.
- **Lower unicycle, saddle above (M37-M43, from M30)**:
  - The bottom of the saddle sits at 0.77 of the unicycle's height, so a drop d needs a unicycle (1 + d + 0.05) / 0.77 times the letter height.
  - M37-M40: drops of 15%, 25%, 35% and 45%.
  - M41: M38 with 10% overlap. The bigger wheel eats more of the R as it goes down, so the overlap has to shrink.
  - M42 and M43: M38 in Big Shoulders and in Saira.
  - M44 and M45: M37 in Big Shoulders and in Saira.
- **Tooling**: `RTB.measure()` / `D.measure()` read font metrics from a
  canvas (fonts are loaded before drawing), so layouts are computed from
  the real cap heights and letter widths instead of guesses. A logo's
  viewBox can be computed in its `draw`.
- **Results**: M44 +2 (Big Shoulders Display Black, the unicycle 15% below
  the baseline, thin paper cut). It is the base of Path B round 3.
  Comment: on protected variants the mask should be blockier (no holes
  between R, T and B, no cutout on the right of the B: a straight line
  from its top curve to its bottom curve) and thinner around the unicycle.
  M45 +1: same mask comments, and a less heavy typeface. On both M44 and
  M45, the bowl of the R taller than half the letter height is liked.
- **M46**: M44 with RTB scaled down (to 1/1.41) as ROULE is in Path B's B78,
  its top kept at the top of the R and its left edge in place; the
  unicycle keeps its size and place, so it stands taller than the letters.
  It is B78's simplified version. `build()` gained a `textScale` option.
  M46 +2: same comments as M44, and move the R right to show a little more
  of its left leg.

### Path B, round 3 (2026-12-11): grown from the simplified logo

- **Idea**: start from M44 (simplified page). Keep its unicycle and R, add
  OULE to spell ROULE, and put TA BILLE on a second line. The simplified
  version is M44 itself, so main logo and simplified share the same drawing.
- **Options (B47-B50)**, by where TA BILLE starts:
  - B47: under the left edge of the unicycle.
  - B48: from the middle of the unicycle.
  - B49: under the R.
  - B50: centred under ROULE and the unicycle.
  - B47 and B50 look alike: TA BILLE is about as wide as the unicycle and ROULE together.
- **Feedback**: less space between the lines; the wheel may eat a bit of TA.
  The gap between the lines is now 14% of the letter height, and the
  unicycle's paper cut separates the wheel from TA where they meet.
- **B51**: one line. M44's unicycle and R, then OULETABILLE with no spaces,
  so the name reads as one word, ROULETABILLE, with TA in grey to split it
  back. Built for a wide header; it fits on one line at 72 px.
- **B52**: B51 with TA in black, one solid word.
- **B53, dropped**: TA as a black outline filled with paper, but the stroke was
  centred on the letter edge, so TA grew. Replaced by **B54**: an inner
  border (a stroke twice as wide, clipped to the letter). TA keeps the exact
  size and shape of the other letters, only hollowed.
- **B55-B58, dropped**: B47 with ROULE unchanged and TA BILLE smaller (half
  and a third of the height, Black and Bold) in Big Shoulders. Feedback: use
  another typeface, squarer than rectangular, at half the height, and end
  BILLE's final E under ROULE's final E.
- **B59-B62**: replacements. TA BILLE at half the height in a squarer face,
  set close under ROULE (cap top 8% of the letter height below its
  baseline). TA starts where the wheel's outer edge crosses the top of the
  line, pulled left by a quarter of its letter height, so the wheel nibbles
  the top left of the T; the letter spacing is computed so the final Es line
  up. B59: Oxanium ExtraBold. B60: Chakra Petch Bold. B61: Russo One.
  B62: Exo 2 Black. All four fit with close to natural spacing.
- **B63-B65**: B47 with ROULE unchanged and "ta bille" handwritten in
  lower case, rising 8° to the top right from under the R and overlapping
  the bottom of ROULE. A paper halo (5% of the letter height) around the
  script keeps it from reading as a block on black. B63: Kaushan Script.
  B64: Pacifico. B65: Caveat Brush. A first try, bigger and higher, hid too
  much of U and L; the script is now 85% of ROULE's width, its baseline
  starting 72% of the letter height below ROULE's.
- **B66-B67**: M44 with ROULE squished vertically, its top kept in place,
  and TA BILLE in the freed space below, in the same squished Big Shoulders
  Display Black (two equal lines, gap 8% of the letter height). T lines up
  with R and the final Es line up; TA BILLE, longer, is also narrowed
  (horizontal scale) to fit. The unicycle is unchanged, so the wheel now
  eats the T rather than the R. B66: the block ends on the baseline, as in
  M44. B67: the block runs down to the unicycle's floor, so both lines are a
  little taller.
- **B68-B69**: B60 (Chakra Petch Bold) with TA BILLE smaller, the ends
  still aligned so the letters spread out. B68: a quarter of the height.
  B69: a third. With B60's bite, the wheel's rim hid the left half of the
  small T's bar (it read "I A"), so here TA starts right at the wheel's edge
  and only the paper cut nicks the T.
- **B70-B73**: B68 and B69 in a heavier face (Chakra Petch stops at Bold),
  with TA starting a fifth of its letter height right of the wheel's edge so
  the T stays whole. B70: Exo 2 Black, a quarter. B71: Exo 2 Black, a third.
  B72: Russo One, a quarter. B73: Russo One, a third.
- **B74-B77**: B70-B73 with TA BILLE starting on the R's left edge: both
  lines justified, T under R and E under E. B74: Exo 2 Black, a quarter.
  B75: Exo 2 Black, a third. B76: Russo One, a quarter. B77: Russo One, a
  third.
- **B78**: B71 with both lines scaled down together (sizes and gap, by
  1/1.41) so the block fits in the height the R had in M44: ROULE's top at
  the top of the R, TA BILLE on the baseline. The unicycle keeps its size
  and place and now stands taller than the text. The second line is now at
  the wheel's widest point, so TA starts just right of the wheel (a fifth of
  its letter height clear); the final Es line up.
  Its simplified version is M46 (below).
- **B79**: B71 with the R and the unicycle kept exactly as in M44, and OULE
  and TA BILLE scaled down together (as in B78) so the two lines stack in
  the R's height: OULE's top level with the R's top, TA BILLE on its
  baseline, starting under the O and ending under the final E. From a
  sketch: the effect of B78 with the R kept big. Simplified: M44.
- **B80-B81**: B79, where the shrunk OULE looked lighter than the full-size
  R (scaling thins the stems by the same factor). TA BILLE is refitted so
  the Es still line up. B80: OULE keeps its proportions with an ink outline
  that brings its stems back to the R's stem width (measured on an I),
  drawn a little smaller to keep the height and spaced by the outline.
  B81: OULE squished vertically only, so its upright stems keep the R's
  width; the line gets wider.
- **B82-B83**: B51 in small caps: R, T and B full capitals, OULE, A and
  ILLE small caps (capitals at 72% of the height, same baseline), all
  black. Big Shoulders has no small caps, so they are smaller capitals.
  B82: plain, so a little lighter. B83: with the B80 ink outline, at the
  capitals' weight.
- **B84**: B82 on two lines. Roule stays as it is; TaBille, at the same
  heights, goes on a second line just under the unicycle (a gap of 10% of
  the letter height under the wheel), spanning under the unicycle and
  Roule, its final E under the final E of Roule.
- **B85**: back to B04 (round 1), with the real unicycle and no Eiffel
  Tower. The wheel is the O of ROULE (Montserrat Black), a touch taller
  than the letters, and overlaps the U by 8% of its diameter; at its native
  lean, the saddle then hangs just over the top of the U. TA BILLE is
  underneath at half the height, spaced to run from the left of the R to
  the right of the final E. Simplified: M44 for now.
- **B86**: B85 with the R brought against the unicycle, the wheel
  overlapping the bowl of the R by 6% of its diameter, and TA BILLE at two
  thirds of its B85 size (a third of the letter height), ends still aligned.
- **B87**: B86 with the R closer still (the wheel overlaps its bowl by 12%
  of its diameter) and ROULE about 8% taller against the unicycle, so the
  bottom of the saddle sits 5% of the letter height above the U, as it
  clears the R in M44.
- **B88**: B87 with TA BILLE back to its B85 size, half the letter height.
- **B89**: B87 with R ULE in Big Shoulders Display Black, the narrow face
  of M44, so the main logo matches the simplified version. The wheel still
  nibbles the R and the U and the saddle still clears the U by 5%; TA BILLE
  stays in Montserrat Black at a third of the height, ends aligned with
  ROULE.
- **B90**: B89 with the wheel eased off the R (overlapping its bowl by 6%
  of its diameter instead of 12%), unchanged against the U, and TA BILLE
  closer to ROULE (a gap of 12% of the letter height instead of 22%), still
  at a third of the height as in B87.
- **B91-B92**: B90 with TA BILLE closer still (half the gap: 6% of the
  letter height) and smaller: a third smaller (B91, 22% of ROULE's height)
  or a quarter smaller (B92, 25%).
- **B93**: B90 with TA BILLE a third closer to ROULE (a gap of 8% of the
  letter height instead of 12%), still at a third of the height.
- **B94**: B93 with ULE eased off the wheel, which still overlaps the U, by
  4% of its diameter instead of 8%.
- **B95**: B94 with the R in front of the wheel, moved slightly right (it
  covers 14% of the wheel's diameter instead of 6%), with a thin paper cut
  around it. Its counter is filled with paper, so the unicycle never shows
  through the R: the counter is found by drawing the R on a canvas and
  flood-filling from the outside, and a paper rectangle on its bounds goes
  under the R (in a heavy letter the rectangle's corners fall inside the
  ink).
- **B96**: B95 with the R further over the wheel, covering 20% of its
  diameter instead of 14%.
- **B97-B100**: B71 and B96 in italics, ROULE only (B97 from B71, B99
  from B96) or both lines (B98, B100). Neither Big Shoulders nor Exo 2 is
  loaded with an italic, so the letters are slanted 10° to the right about
  their baseline (an oblique); the unicycle is not slanted. Lines keep
  their baselines, so the ends stay aligned at the baseline.
- **B101-B102**: B96 with the unicycle taken out of the word. ROULE (Big
  Shoulders Display Black, plain O) over TA BILLE (Montserrat Black), both
  in their natural letter spacing, TA BILLE sized to the width of ROULE.
  On top of ROULE, the skyline split in two, the unicycle (70% of the
  letter height) standing on the ground line between the halves. B101: the
  skyline centred, 85% of the width of ROULE. B102: the same skyline
  justified to the full width, the gap around the unicycle taking up the
  difference.
- **B103**: B101 with the skyline halves detached (no ground line across
  the gap) and raised (18% of the letter height above ROULE instead of
  10%), and the unicycle, standing on its own between them, brought down
  closer to the U (6% of the letter height above it).
- **B104**: B103 with the skyline halves in close to the unicycle (5% of
  its width on each side instead of 20%, the halves keeping their size) and
  lowered by a third (12% of the letter height above ROULE instead of
  18%); the unicycle stays where it was.
- **B105**: B104 with the two lines of B71: ROULE as in M44, TA BILLE in
  Exo 2 Black at a third of the height, now starting under the left edge
  of the R (there is no wheel to clear) and spaced to end under the final
  E. Skyline and unicycle as in B104.
- **B106**: B105 with the fixed skyline and unicycle replaced by the
  original skyline (`skyline.originale.svg`, added to `shared/assets.js` as
  `skyO`), whose right half carries its own unicycle. The halves are
  connected: the right half slides left until the ground lines meet, a
  strip of ground line covering the joint. Centred on top of ROULE, 85% of
  its width. Holes are backed with paper (the outline copied downwards
  under the buildings, a paper disc inside the wheel).
- **B107**: B96 with TA BILLE in Exo 2 Black, as in B71, instead of
  Montserrat Black: still a third of the letter height, from the left of
  the R to the right of the final E.
- **Results**: B70-B73 +2 (heavy square line 2, a quarter or a third of the
  height, starting just right of the wheel). B74-B77 -1: the T aligned with
  the R is visually less interesting than the T tucked against the wheel.
  B71 and B73 raised to +5 (line 2 at a third of the height, in Exo 2 Black
  and Russo One): a third works better than a quarter.
  B78 +5: same comments as B73, and move the R right to show a little more
  of its left leg.
  B51 +1: the one-word line is a bit wide for a logo, and the grey TA
  isn't really working.
  B54 +1: also a bit wide; the inner border on TA isn't really working
  (maybe too thick) and doesn't render well at small sizes.
  B63-B65 +1: the handwriting brings something, but an arc may render
  better than a straight rising line, these script faces don't work well,
  and the paper mask around line 2 is too large on the protected variants.
  B70-B73 comment: try other typefaces for line 2; on protected variants
  the mask should be squarer and blocky, with no holes between T and A, nor
  between B, I, L, L and E.
  Comment on all voted B options: on protected variants the mask should be
  squarer and blocky on line 1 too (no hole between L and E, none inside
  the final E), and thinner around the unicycle.
  B82-B84 comment: the small caps resolve the grey TA; B84's two lines
  also resolve the width.
  B87 +2: the simplified version should match the main logo's typeface,
  either a Montserrat mark, or the narrow typeface tried on R ULE.
  B88 +2: TA BILLE at half the height works as well as B87's third.
  B94 +2, raised to +5: R ULE in Big Shoulders against the unicycle-O, the wheel easing
  off the R and U, TA BILLE at a third close underneath.
  B96 +5: the R in front of the wheel, over a fifth of it, with an opaque
  counter.
  B73, B78 and B94 lowered from +5 to +2 (comments kept).
  B71 lowered from +5 to +2, then back to +5 (comments kept).
  B96 lowered from +5 to +2.
  Votes on B70, B72 and B73 withdrawn (their comments kept).
  2026-12-13: all other votes withdrawn (comments kept) except B71, B106
  and B107, which stay at +5. Withdrawn: B51, B54, B63-B65, B74-B78, B87,
  B88, B94, B96, B102, and on the simplified page M44-M46.
  B89 comment: resolves B87's remark on matching the typefaces of the
  main and simplified versions (R ULE in Big Shoulders).
  B73 comment: use B96's typeface for TA BILLE (Montserrat Black).
  B102 -1: justifying the skyline leaves too much space around the
  unicycle.
  B107 +5: B96 with TA BILLE in Exo 2 Black, as in B71.
  B106 +5: B71's two lines under the original skyline, its halves
  connected and centred over ROULE.

## Shortlist

Three options selected for fine-tuning, on a page of their own
(`explorations/shortlist.html`), copied as they are:

- **S00**: M44, the simplified logo the three share, on a card of its own;
  the other cards show the main logo only.
- **S01**: B71 (ROULE with the unicycle over the R, TA BILLE in Exo 2 Black
  at a third of the height, starting right of the wheel).
- **S02**: B106 (B71's two lines under the original skyline, connected and
  centred).
- **S03**: B107 (the unicycle as the O, the R in front of the wheel, TA
  BILLE in Exo 2 Black).

Fine-tuning happens in versions: S01.2, S01.3… (S01 is version 1). The
page shows each option's latest version, the earlier ones folded
underneath. Its tryouts come in two rows: dark, pink ink and blue ink (Caribbean sea)
on white, then light, light yellow ink and light green ink on black; then
protected dark on the zebra and on neon red, protected light on the zebra
and on neon green.

From version 2, the shortlisted logos are standalone SVG files
(`explorations/shortlist/svg/<version>.svg`), each built from scratch by
`shortlist/build.mjs`: letters outlined from the font files, the paper cuts
and the halo computed as real shapes, a halo path and an ink path the page
(or a website) recolours. S00.2, S01.2, S02.2 and S03.2 are S00 to S03 as
files, otherwise unchanged.
S00.3 to S03.3 are the same logos centred on (0, 0): their viewBox runs
from minus half the width and height to plus half.
S00.4 to S03.4 are the same logos scaled to fit a 1000 × 1000 box: the
longer side, halo included, is 1000, still centred on (0, 0).

- **S00.5**: S00.4 with a blocky halo. The halo also covers the letters'
  convex hull (no holes between R, T and B, the legs of the R filled,
  straight along the baseline and on the right of the B), and dents narrower
  than about 16 units are filled (between the saddle and the T, between the
  bottom of the wheel and the R).
- **S00.6**: S00.4 with the dents filled and the angles kept (S00.5 was
  found blobby: rounding everything is out). Sharp (mitred) halo corners,
  the letters' convex hull, and a straight bevel (6 units) where the
  unicycle's halo meets the block's top edge (saddle and T) and bottom edge
  (wheel and R).
- **S00.7**: S00.6 without the bevels (slanted lines are out): the dents
  between the saddle and the T and between the wheel and the R are filled
  by the block's top and bottom edges running straight on, right to left,
  until they meet the unicycle's halo.
- **S00.8**: S00.7 with the unicycle 2 units to the left, so its cut no
  longer chips the R's top left corner (cleared from 1.5 units).
- **S01.5**: S01.4 with the same change as S00.8: the unicycle 2 units to
  the left, the R's top left corner no longer chipped. TA BILLE stays put.
- **S00.9**: S00.8 with the dent on the right of the B (between its
  bowls) back: the letters' block stops at the deepest point of the dent.
- **S01.6**: S01.5 on a plate, as S02: one rectangle around ROULE and TA
  BILLE (sharp corners top right, bottom right, bottom left), flush with the
  halo of the T on the left (TA starts left of the R: flush with the R, the
  T's arm stuck out) and of the E on the right. The unicycle keeps its halo.
- **S02.5**: S02.4 with line 2 on a plate, as S03.7 (one rectangle flush
  with the halo of the R and of the E), and the notches of the E of ROULE
  filled. The rest of the halo is unchanged (round corners).
- **S02.6**: S02.5 with square corners at the top left of the R and the
  top right of the E.
- **S02.7**: S02.6 with the notches under the round ends of the skyline's
  halo filled: a straight vertical edge from its far left and far right
  down to the top of ROULE's halo.
- **S03.5**: S03.4 with a blocky halo, angles kept, as for S00: sharp
  corners; U, L and E as one block (the U's opening and the E's notches
  kept); T and A as one block from the T's stem (the left of the T kept);
  a strip along the bottoms of B, I, L, L and E. The ink and the blocks are
  grown apart then joined (growing them together shaved slivers off the
  ink's halo), and notches under 1 unit wide are closed.
- **S03.6**: S03.5 with line 2 on a plate (its halo was found ugly: bottoms
  of TA and BILLE not aligned, the bottom E sticking out past the top E).
  The halo of line 2 is one rectangle, flush with the R's halo on the left
  and the halo of the E of ROULE on the right, the gap between TA and BILLE
  filled, a piece taken out under the T's left arm.
- **S03.7**: S03.6 with the plate whole (the space under the T's left arm
  filled) and the notches of the E of ROULE filled.

## What works / what doesn't

Cumulative lessons, updated after each round.

- **Works**: (none yet)
- **Doesn't work**:
  - Hand-drawing the symbols option by option (round 1): unconvincing
    unicycles and landmarks, inconsistent from one option to the next.
  - Piling graphic additions (frames, waves, tracks, effects) on top of
    the name and symbols.
- **Open questions**: (none yet)
