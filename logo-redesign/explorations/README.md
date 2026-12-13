# Logo explorations: rules of the game

This folder holds the visual explorations for the logo redesign described
in [`../PLAN.md`](../PLAN.md). There is one page per path, plus one for the
simplified logo:

- **Path A**, refresh the current stamp: `path-a.html`
- **Path B**, new design (rectangle or square): `path-b.html`
- **Simplified logo**, RTB with the unicycle, used whichever path wins:
  `simplified.html` (one logo per card)

Open a page directly in a browser (no server needed). The pages load fonts
from Google Fonts, so they need an internet connection.

## How it works

1. **Options** are added to a page in **rounds**, at the bottom of their round.
   The latest round is shown first and open; older rounds are folded.
   A round is started by a request in the chat ("let's try …", "show me
   more like B04", "a version of A07 with a heavier font").
2. Everyone involved **votes** on the options in the chat. Each vote is
   recorded with the voter's name, the score and an optional comment.
3. Once there are enough votes, the scores are grouped by the options'
   **tags** to find **clusters**: approaches that work and approaches that
   do not.
4. The favoured clusters are **refined**: new options that change one
   thing at a time from a well-scored option, to see whether the change
   makes it better or worse.
5. Repeat until one option clearly wins, then finish it as described in
   the plan (sections 6 and 8).

## Files

| File                                                              | Content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path-a.html`, `path-b.html`, `simplified.html`, `shortlist.html` | The pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `shortlist.js`                                                    | The shortlist: the selected options copied as S options (main logo only), their shared simplified logo S00, and their fine-tuned variants. Its cards leave out the headers, avatars and favicons, lay their tryouts out in two rows (dark, pink and blue ink on white, then light, light yellow and light green ink on black; then protected dark on the zebra and neon red, protected light on the zebra and neon green), and are grouped by option: the latest version on top, the earlier ones folded underneath |
| `shortlist/build.mjs`                                             | Builds the shortlist versions as standalone SVG files (`shortlist/svg/<version>.svg`, from version 2), each from scratch, and bundles them in `shortlist/svgs.js` for the page: `npm run build:svg`                                                                                                                                                                                                                                                                                                                 |
| `simplified.js`                                                   | Options of the simplified logo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `path-a.js`, `path-b.js`                                          | The options of each path (one `def({...})` per option)                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `path-a-r2.js`, `path-b-r2.js`                                    | Round 2 options, built from the fixed assets                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `shared/assets.js`                                                | The fixed unicycle and skyline (generated by `shared/build-assets.mjs` from `skyline.svg`, `skyline.originale.svg` and `src/assets/unicycle.svg`; do not edit)                                                                                                                                                                                                                                                                                                                                                      |
| `shared/lib.js`                                                   | Shared drawings (fixed assets via `uniF` / `skyF`, round-1 drawings, text on arcs…) and the page renderer                                                                                                                                                                                                                                                                                                                                                                                                           |
| `shared/style.css`                                                | Page styles and the logo colour scheme (ink, paper, shades)                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `votes.md`, `votes.js`                                            | The votes (see below)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

Page options in the address bar:

- `?compact` (or the "compact view" button): logos only, many per row,
  for browsing a large number of options quickly.
- `?only=A01,A07`: show only those options.
- `?all`: open the older rounds too.

## Option identifiers

| Form                  | Meaning                                | Example          |
| --------------------- | -------------------------------------- | ---------------- |
| `A` + 2 digits        | An option for path A                   | `A01`, `A12`     |
| `B` + 2 digits        | An option for path B                   | `B03`            |
| `M` + 2 digits        | An option for the simplified logo      | `M01`, `M12`     |
| `S` + 2 digits        | A shortlisted option, being fine-tuned | `S01`            |
| `S` + 2 digits + `.n` | A version of a shortlisted option      | `S01.2`, `S01.3` |
| Parent + `.` + number | A refinement of that option            | `B07.1`, `B07.2` |
| Deeper levels         | A refinement of a refinement           | `B07.2.1`        |

- Numbers are never reused, even if an option is dropped.
- A refinement says what it changes from its parent (one change at a time
  where possible), so its score can be compared with its parent's.
- Identifiers are case-insensitive in the chat: `b07.2` = `B07.2`.

## What each option shows

Each option is a card on the page with:

- its **identifier** and a short **title**;
- its **round**, its **parent** (for refinements), and **what is different**
  (from its parent, or what idea it explores);
- its **tags** (see below);
- the **logo at full size**;
- a **test strip**, generated from the same SVG:
  - the real site header at **72 px** and **40 px** (dark green on light
    green, next to "Monocycle / Paris / Île de France");
  - the **round avatar crop**;
  - the **variants**: dark, light, protected dark and protected light, on
    white, black, a mid-tone colour and a photo;
  - a **tinted** version (pink, for instance);
- its **simplified version**, when the option has one (path B, and path A's
  reduced version);
- its **votes**: current score per voter, with comments.

First rounds aim for options that are **as different as possible** from
each other, to cover the space. Later rounds narrow down.

Shared elements (the unicycle, each landmark, frames) are drawn once and
reused by every option, so options differ by their ideas (layout, type,
composition), not by how carefully one element was drawn in each.

## Voting

**Scale**: `-5`, `-2`, `-1`, `+1`, `+2`, `+5`.

| Score | Meaning                                   |
| ----- | ----------------------------------------- |
| `+5`  | Love it. This is the direction.           |
| `+2`  | Good. Worth pursuing.                     |
| `+1`  | Slightly positive. Something in it works. |
| `-1`  | Slightly negative. Not convinced.         |
| `-2`  | Bad. Should not be pursued.               |
| `-5`  | Hate it. Rule this direction out.         |

There is no zero: every vote leans one way.

**How to vote**: in the chat, one line per option, with an optional
comment after a colon:

```text
A03 +2: the bigger unicycle works, the skyline is still too busy
A05 -1
B07.2 +5: the grey TA solves the spacing
```

Votes from someone other than the person typing must say who they are
from:

```text
Camille: B04 -2: looks like a tech company
```

**The voter's name** is recorded with each vote, so agreement and
disagreement between people can be seen (options everyone likes, options
that split the group). Use the same name every time.

**Changing a vote**: vote again on the same option. All votes are kept in
the record; only each voter's **latest** vote on an option counts in the
scores.

**Comments** are the most useful part: say what you like or dislike
("too busy", "the font feels childish", "the unicycle reads well at 40 px").
Recurring comments become tags or new refinement ideas.

A comment carries over to the options refined from it: each card also
shows the comments on its voted ancestors (its parent, the parent's
parent, and so on), so a comment on a refinement only needs what is new.

**Commenting without voting**: a line with no score is a comment. It
never counts in the scores, and every comment is kept (not only the
latest). A remark written 'Resolves "<inherited remark>"' strikes that
inherited remark out on that option and hides it on the options refined
from it:

```text
B84: Resolves "A bit wide for a logo"
```

## Where votes are kept

- [`votes.md`](votes.md) is **the record**: one line per vote, in the order
  they were cast, never edited or deleted (a changed vote is a new line).
- [`votes.js`](votes.js) holds the same votes as data, for the pages to
  show. Both files are updated together each time votes are recorded, and
  committed to git, so the history is kept.

Columns of the record: date, voter, option, score (`—` for a comment
without a vote, `none` to withdraw the voter's vote on the option, its
comment kept as a comment), comment.

## Tags

Each option is tagged with what it is made of, one value per dimension
(several where it makes sense). The dimensions:

| Dimension       | Example values                                            |
| --------------- | --------------------------------------------------------- |
| `shape`         | round, landscape, square, free                            |
| `frame`         | ring, text-ring, none, rounded-rect, skyline-frame, tread |
| `type`          | squarish, geometric, rounded, condensed, slab, mono, hand |
| `weight`        | regular, bold, black                                      |
| `text`          | arc, stacked-2, stacked-3, initials                       |
| `unicycle`      | on-band, separate, centre, side, in-letter, breaking-out  |
| `unicycle-size` | small, medium, hero                                       |
| `skyline`       | full, reduced, single-landmark, crown, frame-edge, none   |
| `landmarks`     | eiffel, sacre-coeur, arc, louvre (the ones shown)         |
| `tones`         | 1, 2, 3 (number of shades)                                |
| `overlap`       | none, outline-gap                                         |

The list grows as new ideas come up. Tags are what make clusters visible:
for each tag value, the average score of the options carrying it shows
which traits work across options, independently of any single drawing
(for example "square type: +2.4, rounded type: −1.1").

## Clusters and refinement

After each round with enough votes, a short summary is added at the top of
the page:

- **Ranking**: options by average score (latest vote per voter), with the
  number of votes.
- **Agreement**: options everyone scored the same way, and options where
  voters disagree (one positive, one negative). Disagreements are worth
  discussing before refining.
- **Next round proposal**: which options to refine, and which single
  change to try on each.

On the cards, voted options stand out (a thick green outline for a positive
average, red for a negative one), and each voter's latest vote and its
comment are listed under the option's description,
followed by the comments inherited from its voted ancestors. Every option
identifier on the pages links to its card, on whichever page it lives
(a link to a card in a folded round opens the round).

Refinement rules:

- Change **one thing** per refinement (the font, the unicycle's position,
  the number of landmarks…), so the vote says whether that change helped.
- Compare a refinement's score with its parent's: better means keep the
  change, worse means drop it.
- Options scored `-5` by someone, or with a clearly negative average, are
  not refined further unless someone asks.
