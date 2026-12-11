/* The simplified logo: RTB with the fixed unicycle (and optionally the
 * fixed skyline and the full name). One logo per card: no "mark".
 * Round 1 starts from A58 (path A), the rectangular version that works.
 * Geometry is computed at draw time from measured font metrics. */
(function () {
  const def = (o) => RTB.define({ round: 1, ...o });
  const A = () => window.RTB_ASSETS;

  /* o:
   *   font, weight, stretch        RTB typeface
   *   Hc                           cap height of RTB (logo units)
   *   ls                           space between R, T and B (fraction of Hc; may be negative)
   *   uni: 'front' | 'above'       saddle in front of the R, or above it with the wheel overlapping
   *   overlap                      'front': share of the R under the unicycle
   *   saddleAt                     'above': where the saddle's centre sits across the R (0 = left edge, 1 = right)
   *   uh                           unicycle height (fraction of Hc)
   *   sky: false | true            skyline (halves joined) on top of RTB
   *   below: null | string         name under RTB, as wide as the letters
   *   belowFont, belowWeight, belowStretch
   *   textScale                    letters scaled about the R's top left corner;
   *                                the unicycle keeps the size and place it has
   *                                with full-size letters
   */
  function build(o) {
    const logo = { vb: [200, 100] };
    logo.draw = (D) => {
      const font = o.font || 'anton';
      const weight = o.weight || 400;
      const stretch = o.stretch;
      const extra = stretch ? `font-stretch="${stretch}"` : '';
      const Hc = o.Hc ?? 60;
      const cap = D.measure('R', font, weight, stretch).asc;
      const size = Hc / cap;
      const ls = (o.ls ?? 0.04) * Hc;

      // Letters on the baseline y = 0, R at x = 0.
      let x = 0;
      const L = ['R', 'T', 'B'].map((ch) => {
        const m = D.measure(ch, font, weight, stretch);
        const r = {
          ch,
          x,
          inkL: x + m.left * size,
          inkR: x + (m.left + m.ink) * size,
        };
        x += m.adv * size + ls;
        return r;
      });
      const inkL = L[0].inkL;
      const inkR = L[2].inkR;
      const rW = L[0].inkR - L[0].inkL;

      // Unicycle.
      const U = A().uni.box;
      const mode = o.uni || 'front';
      const uh = (o.uh ?? (mode === 'front' ? 1.12 : 1.42)) * Hc;
      const uw = ((U[2] - U[0]) * uh) / (U[3] - U[1]);
      const saddleC = (736 - U[0]) / (U[2] - U[0]); // saddle centre, share of the box width
      const wheelR = (749.6 - U[0]) / (U[2] - U[0]); // right edge of the wheel, share of the box width
      const uLeft =
        mode === 'above'
          ? inkL + (o.saddleAt ?? 0.06) * rW - saddleC * uw
          : mode === 'wheel'
            ? inkL + (o.wheelOverlap ?? 0.3) * rW - wheelR * uw
            : inkL + (o.overlap ?? 0.3) * rW - uw;
      const uRight = uLeft + uw;
      // o.drop: the unicycle stands lower than the letters (fraction of Hc).
      const uBase = (o.drop ?? 0) * Hc;

      // o.textScale: the letters shrink about the R's top left corner.
      const ts = o.textScale ?? 1;
      let xmin = uLeft;
      let xmax = inkL + (inkR - inkL) * ts;
      let ymin = Math.min(-Hc, uBase - uh);
      let ymax = Math.max(0, uBase);
      let s = '';

      // Skyline on top of the letters, right of the unicycle.
      if (o.sky) {
        const x0 = Math.max(inkL, uRight + 0.04 * Hc);
        const w = inkR - x0;
        const gap = o.skyGap ?? 120;
        const yb = -Hc - 0.08 * Hc;
        const z = D.skySize({ w, gap });
        s += D.skyF({ x: x0, y: yb, w, gap, bridge: true, anchor: 'bl' });
        ymin = Math.min(ymin, yb - z.h);
      }

      // Letters.
      // o.letterOutline: each letter gets a paper outline (drawn under it), so
      // overlapping letters stay separate.
      let letters = '';
      for (const l of L) {
        if (o.letterOutline)
          letters += D.text(l.x, 0, l.ch, {
            size,
            font,
            weight,
            anchor: 'start',
            cls: 'p',
            extra: `${extra} stroke="var(--paper)" stroke-width="${o.letterOutline * Hc * 2}" stroke-linejoin="round"`,
          });
        letters += D.text(l.x, 0, l.ch, {
          size,
          font,
          weight,
          anchor: 'start',
          extra,
        });
      }
      s +=
        ts === 1
          ? letters
          : `<g transform="translate(${inkL} ${-Hc}) scale(${ts}) translate(${-inkL} ${Hc})">${letters}</g>`;

      // Name under RTB. belowAlign: 'letters' (as wide as RTB, default),
      // 'all' (from under the unicycle to the end of the B), 'centre'
      // (natural width, centred on unicycle + RTB).
      if (o.below) {
        const bf = o.belowFont || font;
        const bw = o.belowWeight || weight;
        const bs = o.belowStretch ?? stretch;
        const bc = (o.belowCap ?? 0.2) * Hc;
        const m = D.measure(o.below, bf, bw, bs);
        let bsize = bc / D.measure('R', bf, bw, bs).asc;
        // 'all': the type is scaled (not spaced) to run from the unicycle to the B.
        if (o.belowAlign === 'all') bsize = (inkR - uLeft) / m.ink;
        const by = 0.14 * Hc + D.measure('R', bf, bw, bs).asc * bsize;
        const t = {
          size: bsize,
          font: bf,
          weight: bw,
          anchor: 'start',
          extra: bs ? `font-stretch="${bs}"` : '',
        };
        const align = o.belowAlign || 'letters';
        if (align === 'centre') {
          const cx = (uLeft + inkR) / 2;
          s += D.text(cx - (m.left + m.ink / 2) * bsize, by, o.below, t);
        } else {
          const a = align === 'all' ? uLeft : inkL;
          if (align === 'all') s += D.text(a - m.left * bsize, by, o.below, t);
          else {
            // textLength covers the advance; trim the side bearings so the ink spans a..inkR.
            const len = inkR - a - (m.ink - m.adv) * bsize;
            s += D.text(a - m.left * bsize, by, o.below, {
              ...t,
              len,
              adjust: 'spacing',
            });
          }
        }
        ymax = Math.max(by, uBase);
      }

      // Unicycle last, with its paper outline over the R.
      // o.seeThrough: the wheel is not filled, so the R shows inside it.
      s += D.uniF({
        x: uLeft,
        y: uBase,
        h: uh,
        anchor: 'bl',
        outline: (o.outline ?? 0.05) * Hc,
        ...(o.seeThrough ? { back: null, outlineBack: false } : {}),
      });

      const m = 0.06 * Hc;
      const W = xmax - xmin + 2 * m;
      const H = ymax - ymin + 2 * m;
      logo.vb = [W, H];
      return `<g transform="translate(${-(xmin + xmax) / 2} ${-(ymin + ymax) / 2})">${s}</g>`;
    };
    return logo;
  }

  const BASE = { font: 'anton', ls: 0.04, uni: 'front' };
  const opt = (id, title, idea, o, tags, parent, change) =>
    def({
      id,
      title,
      idea,
      ...(parent ? { parent, change } : {}),
      tags: {
        uni: o.uni || 'front',
        type: o.font || 'anton',
        spacing: (o.ls ?? 0.04) <= 0 ? 'tight' : 'normal',
        skyline: o.sky ? 'on-top' : 'none',
        name: o.below
          ? o.below === o.below.toUpperCase()
            ? 'caps'
            : 'mixed'
          : 'none',
        ...tags,
      },
      main: build({ ...BASE, ...o }),
    });

  opt(
    'M01',
    'A58, the starting point',
    'The rectangular simplified logo from path A (A58): RTB in Anton, the unicycle on the left, its saddle in front of the R, cut out by a paper outline.',
    {},
    {},
  );

  opt(
    'M02',
    'Saddle above the R',
    'M01 with the unicycle taller and moved right: the saddle sits above the R, the wheel only slightly overlaps the bottom left of the R.',
    { uni: 'above' },
    {},
    'M01',
    'saddle above the R',
  );

  opt(
    'M03',
    'Tight letters',
    'M01 with R, T and B set tight (no space between them), so RTB reads as one block.',
    { ls: -0.02 },
    {},
    'M01',
    'tight spacing',
  );

  opt(
    'M04',
    'Saddle above, tight letters',
    'M02 and M03 together: saddle above the R, letters tight.',
    { uni: 'above', ls: -0.02 },
    {},
    'M02',
    'tight spacing',
  );

  // Less round typefaces, tight, saddle above (M04's layout).
  const FACES = [
    [
      'M05',
      'leaguegothic',
      400,
      null,
      'League Gothic',
      'very condensed, flat sides, square counters',
    ],
    [
      'M06',
      'antonio',
      700,
      null,
      'Antonio Bold',
      'condensed, squared curves, close to Anton but stiffer',
    ],
    [
      'M07',
      'sofiaxc',
      900,
      null,
      'Sofia Sans Extra Condensed Black',
      'extra condensed, straight-sided bowls',
    ],
    [
      'M08',
      'sairaxc',
      900,
      null,
      'Saira Extra Condensed Black',
      'squarish, technical, near-rectangular bowls',
    ],
    [
      'M09',
      'bigshoulders',
      900,
      null,
      'Big Shoulders Display Black',
      'industrial, flat-sided, Chicago signage',
    ],
    [
      'M10',
      'barlowc',
      900,
      null,
      'Barlow Condensed Black',
      'rounded-rectangle bowls, road-sign heritage',
    ],
    [
      'M11',
      'archivox',
      900,
      '62.5%',
      'Archivo Black, condensed (62.5%)',
      'the darkest; wider letters at the same height',
    ],
  ];
  for (const [id, font, weight, stretch, name, why] of FACES) {
    opt(
      id,
      `Less round: ${name}`,
      `M04 with RTB in ${name}: ${why}.`,
      {
        uni: 'above',
        ls: -0.02,
        font,
        weight,
        ...(stretch ? { stretch } : {}),
      },
      {},
      'M04',
      `typeface ${name}`,
    );
  }

  opt(
    'M12',
    'Skyline on top',
    'M04 with the skyline (halves joined) standing on top of T and B, right of the saddle.',
    { uni: 'above', ls: -0.02, sky: true },
    {},
    'M04',
    'skyline on top',
  );
  opt(
    'M13',
    'Skyline on top, saddle in front',
    'M03 with the skyline on top of RTB, from the saddle to the end of the B.',
    { ls: -0.02, sky: true },
    {},
    'M03',
    'skyline on top',
  );
  opt(
    'M14',
    '"Roule Ta Bille" below',
    'M04 with the full name in upper and lower case under RTB, as wide as the letters.',
    { uni: 'above', ls: -0.02, below: 'Roule Ta Bille', belowCap: 0.2 },
    {},
    'M04',
    'name below, mixed case',
  );
  opt(
    'M15',
    '"ROULE TA BILLE" below',
    'M04 with the full name in capitals under RTB, as wide as the letters.',
    { uni: 'above', ls: -0.02, below: 'ROULE TA BILLE', belowCap: 0.17 },
    {},
    'M04',
    'name below, capitals',
  );
  opt(
    'M16',
    'Skyline on top, name below',
    'M12 and M15 together: skyline on top, ROULE TA BILLE below. The fullest version; may be too much for 40 px.',
    {
      uni: 'above',
      ls: -0.02,
      sky: true,
      below: 'ROULE TA BILLE',
      belowCap: 0.17,
    },
    {},
    'M12',
    'name below, capitals',
  );

  // ---- Added after the first votes ----
  const M04 = { uni: 'above', ls: -0.02 };
  opt(
    'M17',
    'Name below, full width',
    'M15 with ROULE TA BILLE starting under the unicycle and running to the end of the B, the type scaled up to fill that width: the name underlines the whole logo.',
    { ...M04, below: 'ROULE TA BILLE', belowCap: 0.17, belowAlign: 'all' },
    {},
    'M15',
    'name spans unicycle + RTB',
  );
  opt(
    'M18',
    'Name below, centred',
    'M15 with ROULE TA BILLE at its natural width, centred under the unicycle and RTB together.',
    { ...M04, below: 'ROULE TA BILLE', belowCap: 0.17, belowAlign: 'centre' },
    {},
    'M15',
    'name centred on unicycle + RTB',
  );
  opt(
    'M19',
    'Wheel over the bottom of the R',
    "M04 with the unicycle moved right and slightly down: the wheel sits in front of the bottom of the R (a third of its width) and stands a little below the letters' baseline; the saddle is above the R.",
    { ...M04, uni: 'wheel', wheelOverlap: 0.32, drop: 0.12 },
    {},
    'M04',
    'wheel in front of the bottom of the R, slightly below the baseline',
  );
  opt(
    'M20',
    'Bigger unicycle, wheel over the R',
    'M19 with the unicycle bigger (1.65 times the letter height instead of 1.42).',
    { ...M04, uni: 'wheel', wheelOverlap: 0.32, drop: 0.12, uh: 1.65 },
    {},
    'M19',
    'bigger unicycle',
  );
  opt(
    'M21',
    'Wheel over the R, Big Shoulders',
    'M19 in Big Shoulders Display Black: flat sides and a long, tall counter in the R.',
    {
      ...M04,
      uni: 'wheel',
      wheelOverlap: 0.32,
      drop: 0.12,
      font: 'bigshoulders',
      weight: 900,
    },
    {},
    'M19',
    'typeface Big Shoulders Display',
  );
  opt(
    'M22',
    'Wheel over the R, Saira',
    'M19 in Saira Extra Condensed Black: near-rectangular bowls, a long counter in the R.',
    {
      ...M04,
      uni: 'wheel',
      wheelOverlap: 0.32,
      drop: 0.12,
      font: 'sairaxc',
      weight: 900,
    },
    {},
    'M19',
    'typeface Saira Extra Condensed',
  );

  // Close to the hand-lettered "BAR" of the Joe Bar Team comic: very tall,
  // very heavy condensed capitals, squared bowls, letters touching.
  opt(
    'M23',
    'Joe Bar Team feel: Big Shoulders, letters overlapping',
    'M04 in Big Shoulders Display Black with the letters pushed into each other and cut apart by paper outlines: tall, heavy, squared bowls, close to the hand-lettered "BAR" of Joe Bar Team.',
    {
      ...M04,
      font: 'bigshoulders',
      weight: 900,
      ls: -0.08,
      letterOutline: 0.05,
    },
    { inspiration: 'joe-bar-team' },
    'M04',
    'Big Shoulders, letters overlapping',
  );
  opt(
    'M24',
    'Joe Bar Team feel: Alumni Sans',
    'M04 in Alumni Sans Black: tall, heavy, squared bowls, letters touching.',
    { ...M04, font: 'alumni', weight: 900, ls: -0.03 },
    { inspiration: 'joe-bar-team' },
    'M04',
    'typeface Alumni Sans',
  );
  opt(
    'M25',
    'Joe Bar Team feel: Anton, letters overlapping',
    'M04 with the letters pushed into each other, each one cut out of the next by a paper outline, as in the "BAR" lettering.',
    { ...M04, ls: -0.09, letterOutline: 0.05 },
    { inspiration: 'joe-bar-team' },
    'M04',
    'letters overlapping',
  );

  // ---- R must stay readable: the wheel only eats the bottom left of the R,
  // the saddle stays above it. (M26-M28, with the wheel lower, were dropped:
  // the R could not be read.) ----
  const EAT = { ...M04, uni: 'wheel', wheelOverlap: 0.15, drop: 0.06, uh: 1.5 };
  opt(
    'M29',
    'Wheel nibbles the R',
    'The wheel only eats the bottom-left corner of the R (15% of its width), a touch below the baseline; the unicycle is a little taller (1.5×) so the saddle still stands above the R.',
    EAT,
    {},
    'M19',
    'less overlap, taller unicycle',
  );
  opt(
    'M30',
    'Thinner cut',
    'M29 with a thinner paper outline around the unicycle, so the cut takes less of the R.',
    { ...EAT, outline: 0.03 },
    {},
    'M29',
    'thinner outline',
  );
  opt(
    'M31',
    'See-through wheel',
    'M29 with the wheel left open: the R shows inside the wheel, only the tyre and the cranks cut into it. Keeps the whole R legible. (The wheel is see-through here, an exception to the opaque rule.)',
    { ...EAT, seeThrough: true },
    { opaque: 'no' },
    'M29',
    'wheel open',
  );
  opt(
    'M32',
    'See-through wheel, more overlap',
    'M31 with the wheel overlapping more of the R (25%): with the wheel open, the R can take more overlap.',
    { ...EAT, seeThrough: true, wheelOverlap: 0.25 },
    { opaque: 'no' },
    'M31',
    'more overlap',
  );
  opt(
    'M33',
    'Wheel nibbles the R, Big Shoulders',
    'M29 in Big Shoulders Display Black (long counter in the R).',
    { ...EAT, font: 'bigshoulders', weight: 900 },
    {},
    'M29',
    'typeface Big Shoulders Display',
  );
  opt(
    'M34',
    'Wheel nibbles the R, Saira',
    'M29 in Saira Extra Condensed Black.',
    { ...EAT, font: 'sairaxc', weight: 900 },
    {},
    'M29',
    'typeface Saira Extra Condensed',
  );
  opt(
    'M35',
    'See-through wheel, Big Shoulders',
    'M31 in Big Shoulders Display Black.',
    { ...EAT, seeThrough: true, font: 'bigshoulders', weight: 900 },
    { opaque: 'no' },
    'M31',
    'typeface Big Shoulders Display',
  );
  opt(
    'M36',
    'Taller unicycle, saddle high above',
    'M29 with the unicycle taller still (1.7×) and the overlap kept at 12%: the saddle floats well above the R, the R untouched but for its corner.',
    { ...EAT, uh: 1.7, wheelOverlap: 0.12 },
    {},
    'M29',
    'taller unicycle, less overlap',
  );

  // ---- Unicycle lower, saddle still above the R (from M30, thin cut, opaque
  // wheel). The bottom of the saddle sits at 0.77 of the unicycle's height:
  // for a drop d, the unicycle must be (1 + d + margin) / 0.77 tall. ----
  const THIN = { ...EAT, outline: 0.03 };
  const lower = (d, extra = {}) => ({
    ...THIN,
    drop: d,
    uh: (1 + d + 0.05) / 0.77,
    ...extra,
  });
  opt(
    'M37',
    'Lower: 15%',
    'M30 with the unicycle standing 15% of the letter height below the baseline, grown just enough to keep the saddle above the R.',
    lower(0.15),
    {},
    'M30',
    'unicycle 15% below the baseline',
  );
  opt(
    'M38',
    'Lower: 25%',
    'M30 with the unicycle 25% below the baseline, grown to keep the saddle above the R.',
    lower(0.25),
    {},
    'M30',
    'unicycle 25% below the baseline',
  );
  opt(
    'M39',
    'Lower: 35%',
    'M30 with the unicycle 35% below the baseline, grown to keep the saddle above the R.',
    lower(0.35),
    {},
    'M30',
    'unicycle 35% below the baseline',
  );
  opt(
    'M40',
    'Lower: 45%',
    'M30 with the unicycle 45% below the baseline: the wheel hangs well under the letters, the unicycle is now twice their height.',
    lower(0.45),
    {},
    'M30',
    'unicycle 45% below the baseline',
  );
  opt(
    'M41',
    'Lower: 25%, less overlap',
    'M38 with the overlap reduced to 10%: the bigger wheel takes as much of the R as before.',
    lower(0.25, { wheelOverlap: 0.1 }),
    {},
    'M38',
    'less overlap',
  );
  opt(
    'M42',
    'Lower: 25%, Big Shoulders',
    'M38 in Big Shoulders Display Black.',
    lower(0.25, { font: 'bigshoulders', weight: 900 }),
    {},
    'M38',
    'typeface Big Shoulders Display',
  );
  opt(
    'M43',
    'Lower: 25%, Saira',
    'M38 in Saira Extra Condensed Black.',
    lower(0.25, { font: 'sairaxc', weight: 900 }),
    {},
    'M38',
    'typeface Saira Extra Condensed',
  );
  opt(
    'M44',
    'Lower: 15%, Big Shoulders',
    'M37 in Big Shoulders Display Black.',
    lower(0.15, { font: 'bigshoulders', weight: 900 }),
    {},
    'M37',
    'typeface Big Shoulders Display',
  );
  opt(
    'M45',
    'Lower: 15%, Saira',
    'M37 in Saira Extra Condensed Black.',
    lower(0.15, { font: 'sairaxc', weight: 900 }),
    {},
    'M37',
    'typeface Saira Extra Condensed',
  );
  // ---- Text scaled down, unicycle unchanged (as in Path B's B78). ----
  opt(
    'M46',
    'M44 with smaller letters',
    "M44 with RTB scaled down (to 1/1.41, as ROULE in Path B's B78), its top kept at the top of the R and its left edge in place; the unicycle keeps its size and place, so it stands taller than the letters and the wheel meets the R as it meets ROULE in B78.",
    lower(0.15, {
      font: 'bigshoulders',
      weight: 900,
      textScale: 1 / (1 + 0.08 + 1 / 3),
    }),
    {},
    'M44',
    'letters scaled down, unicycle unchanged',
  );
})();
