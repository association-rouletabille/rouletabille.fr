# Logo redesign

Status: **planning**. Nothing is designed yet. This document collects the
facts, the issues and the options before any drawing starts.

Two paths are being considered, and both may be explored:

- **Path A, refresh**: keep the current stamp logo's look and feel, and fix as
  many of its issues as possible.
- **Path B, new design**: a new logo built on a rectangular or square shape,
  delivered as two matching assets: a **main logo** and a **simplified
  version**.

## 1. Context

### The association

- **Name**: _Roule Ta Bille_ (domain `rouletabille.fr`).
- **Short name**: **RTB**. It is an accepted way to refer to the association
  (it is also listed as an `alternateName` in the site's structured data).
- **What it is**: a **unicycle club** (_association de monocycle_) in Paris
  and Île-de-France. Activities include unicycle basketball, hockey,
  athletics, trial, freestyle, touring and cross-country, plus shows,
  introductions, workshops and games.
- **Affiliations**: Commission Nationale du Monocycle (CNM), Union Nationale
  Sportive Léo Lagrange (UNSLL).
- **Social accounts**: Facebook `rouletabillemonocycleparis`, Instagram
  `rtb_monocycle`.

- **Founded**: 2005.

The identity rests on two things:

- **The unicycle**: the club's sport, the core of the identity.
- **Paris**: where the club rides (weekly evening rides through the streets
  of Paris, sessions in Paris 13ᵉ). The Paris skyline is part of the
  identity and must stay in some form.

### Where the logo is used today (live site)

Checked on [rouletabille.fr](https://rouletabille.fr), version
`v2026-11-17+b03ad6c` (`main`). The `em/logos` branch is older and still has
the previous "under construction" home page; ignore it.

| Place                        | Asset                                   | Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site header                  | `#icon-logo` (inlined SVG)              | The **only place the logo appears**. Shown at `--logo-size`: **4.5rem (72 px)**, or **2.5rem (40 px)** on phones in landscape. Placed left of the site name, "**Monocycle**" (bold monospace, 1.3rem) over "**Paris / Île de France**" (monospace, smaller, dimmed). On wide screens the header is a 300 px sidebar on the left; on phones it is a sticky top bar. Colour inherited from the header: dark green `rgb(20, 38, 18)` on light green `rgb(212, 228, 210)`. |
| Footer                       | `#icon-unicycle`                        | An animated unicycle "runner" with a pine tree (`#icon-pine`): the unicycle body wobbles and the cranks turn. The unicycle SVG is split into groups (`.unicycle-body`, `.unicycle-cranks`, `.unicycle-pedal`) for this.                                                                                                                                                                                                                                                |
| Browser tab                  | `src/public/favicon.svg`, `favicon.ico` | The unicycle alone, in red `#ff0010`. **A workaround**: the logo could not fit in a favicon.                                                                                                                                                                                                                                                                                                                                                                           |
| Facebook / Instagram avatars | not in the repo                         | To check: what the club uses there today.                                                                                                                                                                                                                                                                                                                                                                                                                              |

At 72 px the current logo is already **a blur**: the letters are barely
readable and the skyline and unicycle cannot be told apart. At 40 px it is
a smudge. This size is the real target for scaling down.

### Site palette

The live site uses a light, nature-inspired palette (CSS custom properties
in `:root`):

| Token                        | RGB           | Role                                              |
| ---------------------------- | ------------- | ------------------------------------------------- |
| `--palette-nav-bg`           | 212, 228, 210 | Header background (light green)                   |
| `--palette-nav-fg`           | 20, 38, 18    | Header text and **logo colour** (very dark green) |
| `--palette-nav-dim`          | 80, 108, 78   | Subtitle                                          |
| `--palette-content-bg`       | 248, 246, 240 | Page background (off-white)                       |
| `--palette-content-fg`       | 28, 38, 22    | Body text                                         |
| `--palette-content-surface`  | 234, 228, 215 | Cards                                             |
| `--palette-accent`           | 172, 58, 20   | Accent (rust red)                                 |
| `--palette-accent-secondary` | 45, 85, 50    | Headings (green)                                  |
| `--palette-page-bg`          | 140, 165, 130 | Outer page background                             |
| `--palette-bright`           | 254, 254, 250 | Near white                                        |

Typography: system sans-serif for body text, monospace (bold) for the site
name, navigation and headings.

### Assets in the repo

The redesign work lives in the top-level `logo-redesign/` folder, outside
`src/`, so none of it is built or shipped with the site:

```text
logo-redesign/
├── PLAN.md            this document
├── logo3.svg          text-based rebuild of the stamp (path A starting point)
├── skyline.svg        the isolated skyline, two halves (fixed asset)
├── notes.txt          link to the SVG arcs article
├── SOURCES.md         references gathered for the redesign
├── LEDGER.md          log of what was tried, why, and what worked
└── explorations/      option pages, votes and the rules (see section 9)
    ├── README.md      rules of the game
    ├── path-a.html    path A options (+ path-a.js)
    ├── path-b.html    path B options (+ path-b.js)
    ├── simplified.html  the simplified logo, shared by both paths (+ simplified.js)
    ├── path-a-r2.js / path-b-r2.js   round 2 options
    ├── shared/        drawing library, styles, fixed assets (assets.js,
    │                  built by build-assets.mjs)
    ├── votes.md       the vote record
    └── votes.js       the same votes, for the pages
```

Files in `logo-redesign/`:

- [`logo3.svg`](logo3.svg): a **text-based rebuild** of the stamp, the
  starting point for path A. See section 4. (Also on branch
  `em/content-backup`, commit `0ca6df1`.)
- [`notes.txt`](notes.txt): a link to
  [Mastering SVG arcs](https://www.smashingmagazine.com/2024/12/mastering-svg-arcs/)
  (Smashing Magazine), the source used to build the text-on-arcs version.

Files in `src/assets/` (built into the site's icon sprite):

- [`logo.svg`](../src/assets/logo.svg): the current logo (described below).
- `logo2.svg`: a copy of `logo.svg` with Inkscape metadata. It renders the
  same and is **not** a starting point. Temporary: removed once the new
  logo is done (see section 8).
- [`unicycle.svg`](../src/assets/unicycle.svg): a bold unicycle pictogram:
  an open wheel, two pedal cranks, a curved seat post leaning right and a
  large saddle. It uses thick strokes and is much easier to read than the
  unicycle in the logo. It is a good **starting point for the unicycle in
  both paths**.

### Technical pipeline

- `eleventy-plugin-icons` turns **every SVG in `src/assets/`** into a sprite
  symbol named `icon-<file name>`. On the live site the icons are inlined in
  the HTML. A new file `src/assets/logo-mark.svg` would be used as
  `#icon-logo-mark`.
- The current logo uses `currentColor` (no hard-coded colour), so the CSS
  sets its colour. The new logo uses a few shades, so it needs a slightly
  richer scheme (see "Colours and variants" in section 3).
- The logo must work **dark on light** first (the site header), and also
  **light on dark or on photos** (social posts, T-shirts, banners).

## 2. Current logo

Source: [`src/assets/logo.svg`](../src/assets/logo.svg)

### Overall concept

The logo looks like a round **rubber stamp**, or a postmark. It is drawn in one
colour as line art: a single `<path>` filled with `currentColor`, so it takes
the colour of the text around it. The `viewBox` is a square, `0 0 2000 2000`.

### Structure

The logo is made of three layers that sit inside each other:

1. **Outer ring**: a thin circle that frames the whole logo. A horizontal
   band cuts it in two near the vertical middle. The upper arc and the lower
   arc stop short of the band on both sides, which leaves small gaps.
2. **Lettering**: the name is split into three words and follows the ring:
   - **ROULE** sits along the inside of the upper arc. The letters are
     rotated so they fan out from the centre, as on a stamp.
   - **TA** is set straight and centred on the middle band. It is the only
     horizontal text.
   - **BILLE** sits along the inside of the lower arc and fans out the same
     way.

   All the letters are rounded sans-serif capitals with one stroke weight.
   The stroke matches the ring and the skyline.

3. **Skyline band**: a single horizontal baseline runs across the middle of
   the stamp. It reaches past the outer ring on the left and on the right,
   which breaks the circle. A small silhouette of Paris landmarks sits on it
   on each side of "TA":
   - **Left**: a small stepped block, then **Sacré-Cœur** (central dome with
     smaller side domes), then the **Eiffel Tower**.
   - **Right**: the **Arc de Triomphe**, a small block, the **Louvre
     pyramid**, then a **unicycle**. Its wheel sits on the baseline and its
     seat and post point up and to the right, across the outer ring.

### What it says

- **Name**: _Roule Ta Bille_, split into its three words.
  The short name **RTB** is not used.
- **Place**: the skyline places the association in **Paris**.
- **Activity**: the unicycle, the club's sport. It also echoes "roule".
- **Stamp feel**: the ring with text on its curve reads as a passport stamp,
  a postmark or a seal: travel, being on the move, "approved".

### Issues

- **Too noisy**: the logo has too many thin details competing with each
  other. The skyline and the unicycle get lost in the rest and don't stand
  out.
- **Doesn't scale down**: because of that noise, and the thin strokes, the
  logo becomes unreadable at small sizes (favicon, small icon).
- **Unicycle too small**: it is a tiny detail at the edge of the band,
  although it is the club's sport and the heart of its identity.
- **Lettering too light**: the letters are not bold enough to carry the
  logo, especially at small sizes.
- **Dated style**: the round "stamp" look feels a bit old-fashioned.
- **Landmarks hard to recognise**: the Arc de Triomphe and the Louvre
  pyramid need clearer drawings, so people can tell what they are at a glance.

### Technical notes

- The middle band and the unicycle go past the circle, so the outline is not
  a clean round shape. This is harder to fit in round or square containers
  such as avatars or app icons.
- The whole logo is one path, so you cannot style its parts (ring, letters,
  skyline) separately, or animate them separately.
- There is no small version. As a workaround, the favicon uses the unicycle
  alone, in a red (`#ff0010`) that is not part of the site palette.

## 3. Requirements for both paths

### Must have

- **Bold**: thick strokes and heavy lettering, so the logo holds up at small
  sizes and from a distance.
- **Few colours, as shades of one ink**: see "Colours and variants" below.
- **Unicycle as the hero**: big enough to be recognised at once.
- **Paris**: the Paris skyline, or at least something that clearly says
  Paris, is part of the identity and must be in the main logo. A few bold,
  recognisable landmarks beat many small ones. The simplified version may
  drop it or reduce it to one landmark (to be decided per path).
- **Fewer details**: every element must be readable at the smallest size it
  is used at. What cannot be read gets removed or simplified.
- **Readable in the header**: the smallest size the logo itself must work
  at is the site header, **72 px** and **40 px**. It does **not** have to
  work as a favicon: the favicon will be **derived** from the logo (a
  simplified version or a single element of it, such as the unicycle).
- **Clean outline**: the logo fits a predictable shape (circle, square or
  rectangle), so it can sit in avatars, app icons and stickers.
- **Clean SVG**: separate, named groups (frame, lettering, unicycle,
  landmarks), colours set as described in "Colours and variants", no
  editor metadata, a tight `viewBox`.
  Separate groups also let the site animate parts independently (for
  instance only the wheel turns, or only the unicycle rocks).
- **Centred on the origin**: every produced logo (main, simplified,
  derived icons) is drawn centred on `(0, 0)`, with a `viewBox` symmetric
  around it. For example, a 2:1 landscape logo spans from `(-100, -50)` to
  `(100, 50)`: `viewBox="-100 -50 200 100"`. A square one would use
  `viewBox="-100 -100 200 200"`. This keeps the visual centre at the origin,
  which makes rotations and scaling (CSS transforms, animations) and
  swapping between versions simpler.

### Colours and variants

**Shades of one ink.** The current logo is a single colour. The new one
does not have to be, but the number of tones stays small, and they are
**shades of grey** between the ink (black) and the paper (white), for
example black, one or two greys, and white. Because the logo is built from
one ink and its shades, it can be **recoloured as a whole**: printed in
pink for stickers, the greys become shades of pink and the logo still
works. (The grey "TA" idea in path B, concept 5, is one use of this.)

**Opaque.** One cannot see through the logo: every shape, including
gaps and separations (such as the space around the unicycle where it
overlaps the letters), is a **solid fill** in one of the logo's tones
(the paper tone, usually white), never a transparent cut-out. The
logo looks the same whatever is behind it.

**Variants to produce** for each logo (main and simplified):

| Variant             | Ink   | Shades          | Paper (gaps, inner separations) | Surrounding outline                     | Use                                                        |
| ------------------- | ----- | --------------- | ------------------------------- | --------------------------------------- | ---------------------------------------------------------- |
| **Dark**            | Black | Greys           | White                           | None                                    | Light backgrounds (site header, documents, print on white) |
| **Light**           | White | Greys, reversed | Black                           | None                                    | Dark backgrounds (dark T-shirts, dark slides)              |
| **Protected dark**  | Black | Greys           | White                           | **White outline around the whole logo** | On top of any colour or photo                              |
| **Protected light** | White | Greys, reversed | Black                           | **Black outline around the whole logo** | On top of any colour or photo                              |

- **Light variant**: the dark variant with ink and paper swapped and the
  greys reversed (a light grey becomes a dark grey), not just the black
  replaced by white.
- **Protected variants**: the logo carries its own safety margin: an
  outline in the paper tone that follows the outer silhouette of the whole
  logo (letters, unicycle, skyline), a few units thick. On a white
  background the white outline is invisible and the logo looks like the
  plain dark variant; on black, a photo or any colour, the outline appears
  and keeps the logo readable. To decide: outline thickness, and whether
  it follows the silhouette closely or becomes a simpler shape (rounded
  rectangle, circle, the stamp disc) at small sizes.
- **Tinted versions** (pink stickers, a club colour): the same variants
  with the black ink replaced by the chosen colour, the greys by its
  shades.

**In the SVG files:**

- Today the logo uses `currentColor`, so the page's CSS sets its colour.
  With several shades this needs a small scheme, for example CSS custom
  properties with defaults: `--logo-ink`, `--logo-paper`, and shades
  derived from them (`color-mix(in srgb, var(--logo-ink) 60%,
var(--logo-paper))`). Swapping ink and paper then gives the light
  variant; setting the ink to pink gives the pink version. To check:
  support of custom properties and `color-mix()` in SVG fills, in the
  site's sprite (`<use>`) and in inlined SVG.
- Shades must be **solid colours**, not `opacity` or `fill-opacity`
  (which would let the background show through).
- For uses outside the site (print, social media, partners), export each
  variant as a **standalone file with fixed colours**, since those tools
  ignore CSS variables.

### Target sizes to test

| Use                                     | Size             | Asset              | What must still be readable                                         |
| --------------------------------------- | ---------------- | ------------------ | ------------------------------------------------------------------- |
| Print (T-shirt, sticker, flyer, banner) | 3 cm – 1 m       | Main logo          | Everything, in one ink and its shades (including tinted, e.g. pink) |
| Social posts, presentations             | 300–1000 px      | Main logo          | Everything                                                          |
| Social avatar (round crop)              | 110–400 px       | Main or simplified | Unicycle, Paris, name or initials                                   |
| Site header, wide screens               | **72 px**        | Main or simplified | Unicycle, Paris, name or initials                                   |
| Site header, phone in landscape         | **40 px**        | Simplified         | Unicycle, initials (Paris if possible)                              |
| Apple touch icon / PWA                  | 180, 192, 512 px | Derived            | One clear shape on a solid background                               |
| Favicon                                 | 16, 32, 48 px    | Derived            | One clear shape                                                     |

The site name ("Monocycle / Paris / Île de France") sits next to the logo
in the header, so in that spot the logo does not have to spell out
"Paris" or the activity on its own.

### Nice to have

- A tinted version using the site palette (for example the dark green
  `rgb(20, 38, 18)` as ink, as the header does today, or the rust accent
  `rgb(172, 58, 20)`), and a favicon colour that belongs to that palette
  instead of today's red.
- Separate groups that allow small animations matching the footer
  unicycle (wheel turning, body wobbling on hover).

## 4. Path A: refresh the stamp

Goal: someone who knows the current logo still recognises it. Same layout
(round stamp, ROULE / TA / BILLE, Paris skyline, unicycle), drawn better.

### Starting point: the text-based rebuild (`logo3.svg`)

File: [`logo-redesign/logo3.svg`](logo3.svg). It was built following
[Mastering SVG arcs](https://www.smashingmagazine.com/2024/12/mastering-svg-arcs/).

**Why start from it**: the lettering is real SVG `<text>`, not outlined
shapes. Changing the font, the weight, the size or the letter spacing is a
one-line CSS change, so many typefaces can be compared quickly before
anything is frozen.

**What it contains today:**

- `viewBox="-300 -300 600 600"`, 600 × 600 px.
- Two invisible arc paths, both from `(0, 0)` to `(250, 0)` with a radius of
  125: `#circle-top` (upper half circle) and `#circle-bottom` (lower half
  circle).
- **ROULE** on `#circle-top` and **BILLE** on `#circle-bottom`, using
  `<textPath>` centred with `startOffset="50%"` and `text-anchor="middle"`,
  class `big-text` (`font-size: 4em`).
- **TA** as plain `<text>` at `(125, 0)`, class `small-text`
  (`font-size: 3em`).
- `letter-spacing: 0.6rem` on all text.
- **Font trials** in a `<style>` block, one active and the others commented
  out:
  - active: _Asterone DEMO_, weight 900 (from fonts.cdnfonts.com);
  - commented out: _Copperplate W02 Medium_, _TRIAL Factor A Black 65_
    (both from onlinewebfonts.com), _Orbitron_ 900 (Google Fonts).

  These were picked to test **bolder, square-shaped** letters than the
  current thin rounded ones. The list is not closed (see "Typefaces for
  path A" below).

- No ring, no skyline, no unicycle yet: lettering only.

**What to fix or decide when building on it:**

- **Centring**: the arcs' circle is centred on `(125, 0)` but the `viewBox`
  is centred on `(0, 0)`, so the lettering sits right of centre. Centre the
  circle on `(0, 0)` (arcs from `(-r, 0)` to `(r, 0)`), as required for all
  produced logos (section 3). The `viewBox` is already symmetric; it only
  needs resizing to the final scale (for example `-100 -100 200 200`).
- **Font licences**: _Asterone DEMO_ and _TRIAL Factor A_ are demo/trial
  versions, and Copperplate is a commercial font: none can be used for the
  final logo without a licence. Prefer free fonts (SIL Open Font Licence,
  for example from Google Fonts).
- **Fonts loaded from the network**: the SVG depends on third-party font
  URLs. Some renderers (image converters, design tools, `<img>` tags,
  browsers offline) ignore them and fall back to a default font. Keep the
  `<text>` version as the **working file**, and **convert the text to
  outlines** for the published `logo.svg`.
- **Text on a curve renders differently** across tools (`<textPath>`,
  `dominant-baseline` and `alignment-baseline` support varies; some
  rasterisers drop `<textPath>` entirely). Check in the main browsers,
  then outline.
- Add the ring, the skyline band and the unicycle as separate, named groups.

**Suggested workflow:**

1. In `logo3.svg`, compare the typefaces listed below on the arcs.
2. Tune size, letter spacing and arc radius for 72 px and 40 px renders.
3. Add the ring, the band, the redrawn landmarks and the bigger unicycle.
4. Export a version with outlined text as the new `src/assets/logo.svg`.

### Typefaces for path A

Direction: **bold, square-shaped** capitals (squarish or rounded-square
bowls, straight sides, heavy strokes) that still read well **on a curve**
and at **72 / 40 px**. The list is open: add contenders as they come up.

Already in `logo3.svg`:

| Typeface                | Style                              | Licence                            | Notes            |
| ----------------------- | ---------------------------------- | ---------------------------------- | ---------------- |
| Asterone (DEMO)         | Wide, squarish, heavy              | Demo: licence needed for final use | Currently active |
| Orbitron 900            | Geometric, squarish, techy         | SIL OFL (Google Fonts)             | Free             |
| Copperplate W02 Medium  | Wide capitals, small flared serifs | Commercial                         | Licence needed   |
| TRIAL Factor A Black 65 | Heavy, squarish                    | Trial: licence needed              |                  |

New contenders to try (all free on Google Fonts; **check each licence
before final use**):

| Typeface            | Why it fits                                                                 |
| ------------------- | --------------------------------------------------------------------------- |
| Russo One           | Heavy, rounded-square letters; very readable small                          |
| Rubik Mono One      | Very heavy, wide, rounded corners; monospaced capitals sit evenly on an arc |
| Bungee              | Heavy, squarish, made for signage; also has inline and shade variants       |
| Krona One           | Wide, extended, heavy; close to the stamp spirit                            |
| Michroma            | Wide, squarish, lighter; a less heavy reference point                       |
| Audiowide           | Rounded-square, sporty                                                      |
| Oxanium (ExtraBold) | Squarish with cut corners, several weights to tune                          |
| Chakra Petch (Bold) | Squarish with angled corners, several weights                               |
| Goldman (Bold)      | Squarish, sturdy, slightly rounded                                          |
| Archivo Black       | Heavy grotesque, not square: a control to compare against                   |

How to compare: same word set (ROULE / TA / BILLE), same arc radius, same
colour; render each at 600, 72 and 40 px, light and dark; note which ones
keep their letters distinct at 40 px (watch **O vs. U**, **B vs. E**, and
the two **L**s).

### Fixes, issue by issue

| Issue                       | Planned fix                                                                                                                                                                                                                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Too noisy                   | Fewer landmarks (keep 2–3 instead of 4 plus filler blocks). Remove the small filler blocks next to the left edge and the Arc de Triomphe. Fill the landmarks as solid silhouettes instead of outlines.                                                                                                           |
| Doesn't scale down          | Thicker ring and letters. Fewer, larger shapes. Provide a separate small version (see below) instead of asking one drawing to do everything.                                                                                                                                                                     |
| Unicycle too small          | Make it much bigger. Options: (a) place it in the centre, replacing or combining with "TA"; (b) let it ride on the band but at 2–3× its current size; (c) make the wheel part of the ring (the ring becomes the wheel). Start from `src/assets/unicycle.svg`.                                                    |
| Lettering too light         | A heavy, square-shaped typeface (bold or black weight, see "Typefaces for path A"). Keep capitals. Larger letters, tighter spacing on the curve.                                                                                                                                                                 |
| Dated style                 | Keep the round shape but drop the "rubber stamp" details: a single solid ring (or a ring with a solid band for the text), no thin double lines, flat solid shapes, modern geometric type.                                                                                                                        |
| Landmarks hard to recognise | Arc de Triomphe: a solid block with one big arch, the attic band on top, wider than tall. Louvre pyramid: a solid triangle with 2–3 lines of its glass grid, or a negative-space triangle. Eiffel Tower: keep its outline, simplified, with the arch at its base. Sacré-Cœur: one main dome plus two small ones. |
| Outline not clean           | Keep the band and the unicycle inside the ring, or let only one element break out on purpose (for example the saddle).                                                                                                                                                                                           |

### Layout options to sketch

1. **Same layout, cleaned up**: ROULE top, TA centre, BILLE bottom, a simpler
   skyline on the band, the unicycle bigger on the right.
2. **Unicycle in the centre**: ROULE and BILLE on the ring; the centre holds
   a large unicycle standing on a simplified skyline; "TA" moves onto the
   ring or into a small badge.
3. **Wheel as the ring**: the ring is the unicycle wheel (with spokes or
   pedal cranks), the seat post and saddle stick out at the top; ROULE /
   BILLE run inside the wheel; the skyline sits low on the inside.
4. **The text is the ring** (idea to investigate): drop the drawn circle
   and move ROULE and BILLE outwards, onto the circle's former radius. The
   curved lettering itself draws the round outline, so the stamp feel stays
   while one thin line (one of the noisiest elements) disappears.
   - **Gain**: the inside of the stamp frees up, giving the skyline and
     the unicycle more room (they can be bigger and bolder), with the same
     overall size.
   - **To check**: whether the circle still reads as a circle with only
     two arcs of text (ROULE is 5 letters, BILLE is 5: how much of the
     circumference do they cover, and how big are the gaps at the left and
     right, where the band sits?); whether the band should then end
     exactly at the text's radius or still break out; how the text arcs
     and the band meet at 72 and 40 px.
   - **Variations**: spread the letters to cover more of the circle;
     add small separators (dots, stars) in the gaps; let the band's ends
     close the circle at left and right, so text + band form the full
     outline.

5. **Unicycle separate from the skyline** (idea to investigate): today
   the unicycle is just one more item on the skyline band, at the same
   scale as the landmarks, which is why it gets lost. Make it a separate
   element that can be **scaled and positioned on its own**, while the
   skyline stays a band.
   - **Gain**: the unicycle can be as big as it needs to be "present"
     (the hero of the logo), and the skyline can be sized for the
     landmarks only. Each can be tuned for 72 / 40 px independently.
   - **Placements to try**: in front of the skyline, overlapping it (the
     wheel on the band, the body rising above the rooftops); in the
     centre, with "TA" moved; riding on top of the band; breaking out of
     the stamp at one side (the saddle past the outline, as the one
     deliberate break).
   - **To check**: how unicycle and skyline overlap without merging into
     one blob (a solid outline in the paper tone around the unicycle, or
     the skyline in a grey shade behind a black unicycle; see "Colours
     and variants"); the balance with "TA"; the round crop.
   - **Combines with** layouts 1, 2 and 4. In the SVG, they are already
     planned as separate named groups (`unicycle`, `skyline`).

These are starting points, not a closed list: other layouts are welcome.

### Small version for path A

The full stamp has to work at 72 px; at 40 px it probably will not. Plan a
reduced version for 40 px and below: the same ring, with **RTB** or the
unicycle in the centre, and at most one landmark (the Eiffel Tower is the
most recognisable). The favicon is then derived from that reduced version.

### Open questions for path A

- Which landmarks to keep: all four, or only the two most recognisable
  (Eiffel Tower and Sacré-Cœur, say)?
- Must "TA" stay in the centre, or can the unicycle take that place?
- Is the round shape mandatory, or only the "stamp" spirit?

## 5. Path B: new design (rectangle or square)

Goal: a modern, bold logo with a **main version** and a **simplified
version** that clearly belong together.

### Reference: Pack Hacker

[packhacker.com](https://www.packhacker.com/) uses two inline SVGs in its
header (`ph-logo-lg` and `ph-logo-sm`) and a favicon made from the small one.

- **Main logo** (`viewBox 0 0 143.9 89.9`, about 1.6:1, landscape):
  - A **rounded rectangle frame** drawn as a **zipper**: the border is a
    thick line with square teeth along all four sides.
  - A **zipper pull** at the top right sits on the frame and hangs inward. It
    breaks the frame and is the signature detail.
  - **PACK / HACKER** stacked on two lines, in a very heavy geometric sans
    (black weight), all capitals, filling the frame.
  - The pull's tab hangs right into the **K** of PACK: the text and the frame
    lock together.
  - One colour (black, or white on dark), flat shapes, no outlines.
- **Simplified version** (`viewBox 0 0 87.2 65.4`, about 4:3, almost square):
  - **The same frame and the same zipper pull**, redrawn tighter.
  - The words are replaced by the initials **PH**, much bigger.
  - The pull hangs into the **H** the way it hangs into the K in the main logo.
- **Favicon / avatar**: the simplified version in white on a dark photo
  background, square.

**What to take from it:**

1. The **frame and the signature detail** are the same in both versions. Only
   the inside changes: the full name in one, the initials in the other.
2. The **frame itself tells the story** (a zipper = bags and travel), so no
   extra illustration is needed.
3. **Heavy type** carries the logo at every size.
4. **One element breaks out of the frame** (the pull) and gives the logo its
   character, while the overall outline stays a simple rectangle.
5. The two versions are **close in proportions** (landscape and nearly
   square), so they can swap in the same place depending on the space.

### Translated to RTB

| Pack Hacker                    | RTB equivalent (ideas)                                                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Zipper frame                   | A frame that tells "Paris" or "ride": a bold Paris skyline forming one edge of the frame, a tyre tread border, a rounded rectangle drawn like a track or a cycle lane, a dashed road line. |
| Zipper pull breaking the frame | The **unicycle** (or just its saddle and seat post) breaking out of the frame, its wheel being part of the frame or a letter.                                                              |
| PACK / HACKER                  | **ROULE / TA / BILLE** stacked (3 lines), or **ROULE TA / BILLE** (2 lines).                                                                                                               |
| PH                             | **RTB**.                                                                                                                                                                                   |
| Pull hanging into the K / H    | The **O** of ROULE as the wheel, and the wheel next to the **B** of RTB (or the B's bowl, or a wheel replacing a letter).                                                                  |

### Shape options

- **The header slot today is square** (`--logo-size` × `--logo-size`, 72 ×
  72 px), next to the site name. A square logo, or a square simplified
  version, drops in as is. A landscape main logo would need the header CSS
  to change, or the header would show the simplified version.
- **Rectangle (landscape)**
  - Good for: banners, letterheads, T-shirt backs, social cover images.
  - Text on 2 lines: ROULE TA / BILLE. Wider than tall, about 3:2.
  - Simplified version: almost square, RTB.
- **Square**
  - Good for: the site header slot, social avatars, app icons, stickers,
    T-shirt chest.
  - Text on 3 lines: ROULE / TA / BILLE, which gives a square block
    (5 / 2 / 5 letters; TA can be smaller or paired with the unicycle).
  - Simplified version: the same square with RTB, or the unicycle alone in
    the frame.
- In both cases, check how the square or simplified version fits in a
  **round crop** (Instagram and Facebook avatars).

### Concept directions to sketch

Every direction must include the unicycle **and** Paris.

1. **Skyline as the frame**: the top edge of the frame is a bold, minimal
   Paris skyline (Eiffel Tower, Sacré-Cœur, Arc de Triomphe, Louvre pyramid
   as solid shapes); the unicycle rides along it and breaks out of the
   frame like the zipper pull. The name is inside. Simplified: the same
   frame with RTB, the skyline reduced to the Eiffel Tower (or two
   landmarks) plus the unicycle. This is the closest match to the Pack
   Hacker model: the frame itself tells the story.
2. **The O is the wheel**: ROULE / TA / BILLE stacked in heavy capitals; the
   O of ROULE is a unicycle wheel, with the seat post and saddle rising
   above the frame. A small skyline sits on the frame's bottom edge or
   under the text. Simplified: RTB with the wheel inside or beside the B,
   and the Eiffel Tower.
3. **Unicycle in front of the skyline**: a frame with the skyline cut out as
   negative space in a solid band (white landmarks on a solid block), a
   big unicycle in front of it, the name below. Simplified: the solid band
   with one landmark and the unicycle, RTB below or inside.
4. **Eiffel Tower and unicycle together**: the Eiffel Tower as the single
   Paris symbol, drawn big, with the unicycle next to it or its wheel in
   the tower's base arch. The name beside or below. Simplified: just the
   tower and unicycle pair in the frame, with RTB.
5. **Text block, unicycle at the side, skyline on top** (idea to
   investigate):
   - **Main logo**:
     - A text block on two lines: **ROULE** on the first line,
       **TA BILLE** on the second.
     - The **unicycle** on the left or the right of the text block (both
       to be tried), at roughly the height of the block.
     - The **skyline** on top of the text block, as a crown above ROULE.
     - Overall shape: landscape rectangle.
     - **Readability of TA BILLE**: if the gap between TA and BILLE cannot
       be made wide enough to read as two words while keeping the block
       balanced (ROULE and TA BILLE should end up about the same width),
       try setting **TA in a lighter grey** than ROULE and BILLE (which
       stay black). The tone change separates the words without extra
       space.
   - **Simplified version**:
     - **RTB** in big, rectangular (square-shaped) letters.
     - The **unicycle** on the left or the right, **slightly overlapping
       the letters**, or morphed into them (for example the wheel taking
       the place of part of a letter).
     - No skyline (or to be tested: a minimal one above RTB).
     - Overall shape: close to square, which suits the header slot and
       avatars.
   - **Overlap rule**: where the unicycle overlaps the letters, a
     **solid outline following the unicycle's silhouette**, in the paper
     tone (white in the dark variant, black in the light one), separates
     it from the letters, so a black unicycle never merges with black
     type. It is a filled shape, not a transparent cut-out: the logo stays
     opaque (see "Colours and variants" in section 3).
   - **To check**:
     - **The grey TA**: a solid grey (a shade of the ink), not an
       opacity. Check the contrast between TA and ROULE / BILLE in the
       dark, light and tinted (pink) versions, and at 72 px.
     - **Outline thickness** around the unicycle: enough to separate it
       from the letters at 40 px, without eating too much of them at full
       size.
     - Which side for the unicycle: on the left it "leads" the text
       (reading direction), on the right it "rides out" of it.
     - Whether the skyline on top makes the main logo too tall for the
       header, and what the 72 px header shows (main or simplified).

### Deliverables for path B

| File (proposal)                         | Content                                                                                                               | Sprite id                                        |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `src/assets/logo.svg`                   | Main logo                                                                                                             | `#icon-logo` (keeps existing references working) |
| `src/assets/logo-mark.svg`              | Simplified version (RTB)                                                                                              | `#icon-logo-mark`                                |
| `src/public/favicon.svg`                | **Derived** from the simplified version (for example the unicycle and one landmark, or RTB alone), tuned for 16–48 px | n/a                                              |
| `src/public/favicon.ico`                | 16/32/48 px raster of the favicon                                                                                     | n/a                                              |
| `src/public/apple-touch-icon.png` (new) | 180 px, derived icon on a solid background                                                                            | n/a                                              |

The same favicon set applies to path A, derived from its reduced version.

On top of these site files, each logo (main and simplified) comes in the
four variants of "Colours and variants" (dark, light, protected dark,
protected light) as standalone files with fixed colours, for print and
social media. Proposed location: `logo-redesign/final/` (or a shared
drive), not `src/assets/` (which ships everything in it).

### Open questions for path B

- Rectangle or square for the main logo? Or both, from one design system?
- Which Paris reference: a skyline (which landmarks?), or the Eiffel Tower
  alone?
- Full name on 2 lines or 3?
- Which typeface? Wide open: see below.

### Typefaces for path B

Nothing is fixed: the typeface can be completely different from path A's,
and every family is worth testing. The only constraints are readability
at 72 / 40 px (for the simplified version), a usable licence, and
conversion to outlines in the final SVG.

Families to explore (examples, all on Google Fonts; check each licence):

| Family               | Examples                                                  | What it would bring                                                               |
| -------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Heavy geometric sans | Montserrat Black, Poppins Black, Archivo Black            | Closest to the Pack Hacker model: solid, modern, neutral                          |
| Rounded              | Nunito Black, Fredoka Bold, Baloo 2 ExtraBold             | Friendly, playful, "club" feel; echoes the wheel                                  |
| Square / techy       | Russo One, Bungee, Orbitron, Oxanium                      | Sporty, sturdy; shared with path A's tests                                        |
| Condensed            | Anton, Bebas Neue, Oswald Bold                            | Tall letters; fits 3 stacked lines in a square                                    |
| Slab serif           | Roboto Slab Black, Zilla Slab Bold, Alfa Slab One         | Sturdy, a bit retro-sporty (club jerseys)                                         |
| Monospace            | Space Mono Bold, JetBrains Mono ExtraBold, Rubik Mono One | Matches the site, which uses bold monospace for its name, navigation and headings |
| Hand-drawn / brush   | Permanent Marker, Bangers, Rubik Dirt                     | Street and trial culture, movement                                                |
| Custom lettering     | Drawn by hand for the logo                                | Unique letters, e.g. an O drawn as a wheel; most work                             |

Pick 4–6 from different families, set ROULE TA BILLE and RTB in each
inside the same rough frame, and compare at full size, 72 px and 40 px
before choosing a concept direction's final type.

## 6. How to compare the results

For each candidate (path A and path B):

1. Render it at every target size in section 3, in all four variants
   (dark, light, protected dark, protected light), plus one tinted
   version (pink, for instance). Put the protected variants on a busy
   photo and on mid-tone colours.
2. **Put it in the real header**: dark green on light green, at 72 px next
   to "Monocycle / Paris / Île de France", and at 40 px in the phone
   landscape bar. Compare with today's logo side by side.
3. Check the round crop (avatar).
4. Check the derived favicon at 16 and 32 px in a browser tab.
5. Show it to a few club members without explanation: can they read the
   name, see the unicycle and recognise Paris?
6. Check the SVG: colour scheme (ink, paper, shades; no opacity), opaque
   (nothing shows through), named groups, no editor metadata, text
   converted to outlines, centred on `(0, 0)` with a symmetric `viewBox`,
   file size.

## 7. Next steps

1. Answer the open questions above.
2. Collect references: other sports club and city logos with a main and a
   simplified version.
3. **Typeface tests**: path A, bold square-shaped fonts on the arcs in
   `logo3.svg` ("Typefaces for path A"); path B, a wide exploration across
   families in flat text ("Typefaces for path B").
4. Draw the unicycle once, bold, starting from `src/assets/unicycle.svg`. It is
   shared by both paths.
5. Draw the landmarks once, as bold solid silhouettes (Eiffel Tower,
   Sacré-Cœur, Arc de Triomphe, Louvre pyramid). Also shared by both paths.
6. Build the two exploration pages (section 9) with a first round of
   options for each path, as different from each other as possible.
7. Vote, look at the clusters, refine the favoured ones, repeat
   (section 9). Then pick one and finish it, checking it against section 6.
8. Derive the favicon and app icons from the chosen simplified version.

## 8. Rollout, once the design is done

1. **Replace `src/assets/logo.svg`** with the final main logo (text
   converted to outlines, colour scheme from section 3, named groups). Set
   its ink and paper colours in the header CSS. The sprite id
   `#icon-logo` stays the same, so the header picks it up without code
   changes.
2. **Add the simplified version** (for example `src/assets/logo-mark.svg`,
   used as `#icon-logo-mark`) if the chosen path has one.
3. **Remove the temporary working file** `src/assets/logo2.svg`. Every SVG
   in `src/assets/` is built into the icon sprite, so it would otherwise
   ship as an unused icon. Decide what to keep of `logo-redesign/` (the
   plan, the explorations and votes are a useful record).
4. **Update the mobile design**, which will most likely change with the new
   logo. Today, on screens narrower than 800 px, the header is a sticky top
   bar: logo (72 px, or 40 px on phones in landscape) + "Monocycle /
   Paris / Île de France" + menu button. Things to revisit:
   - which version goes there (main or simplified), and its size;
   - whether the site name text is still needed next to it, if the logo
     already says the name, the unicycle and Paris;
   - the header height and the offsets that depend on `--logo-size`
     (`--header-h`, the mobile menu's `top`, `scroll-margin-top` on
     sections).
5. **Possibly update the favicon**: derive `favicon.svg` and `favicon.ico`
   from the new logo (and add an `apple-touch-icon.png`), replacing the red
   unicycle workaround. Decide whether it keeps a colour of its own or uses
   the site palette.
6. Check the desktop sidebar header too (300 px wide, logo at 72 px), even
   if it changes less.

## 9. Exploration process

The options for both paths are explored on two HTML pages in
[`logo-redesign/explorations/`](explorations/), one per path. Options are
added round by round, on request ("let's try …"), and voted on in the
chat. Votes are recorded with the voter's name and kept in the repo.

The full rules (identifiers, page layout, voting scale, how votes are
recorded, tags, clustering and refinement) are in
[`explorations/README.md`](explorations/README.md).
