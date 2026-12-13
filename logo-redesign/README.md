# Logo redesign

The search for Roule Ta Bille's new logo: options, votes and history in
[`explorations/`](explorations/README.md), [`PLAN.md`](PLAN.md) and
[`LEDGER.md`](LEDGER.md).

## Viewing the pages

`logo-redesign` has its own `package.json`, for the tools of the
explorations (separate from the website's):

```sh
cd logo-redesign
npm install
npm run serve
```

Then open <http://localhost:8080/explorations/shortlist.html> (or
`path-a.html`, `path-b.html`, `simplified.html`).

## Using the logo

The shortlisted logos are built as standalone SVG files in
`explorations/shortlist/svg/` (`S00.2.svg`, `S01.2.svg`…), one per
version:

```sh
npm run build:svg              # builds the versions that have no file yet
npm run build:svg -- S01.3     # rebuilds these versions
```

Each version is defined in `explorations/shortlist/build.mjs` and drawn from
scratch (letters outlined from the font files, the unicycle and the skyline
from the fixed assets), never derived from an earlier file. A file already
voted on is not rebuilt: a change is a new version. The build also writes
`explorations/shortlist/svgs.js`, which the shortlist page inlines.

The ready-coloured copies below are not exported yet.

### The files

Each logo shape (the main logo and the simplified "RTB" logo) comes as one
source SVG with two paths:

- `halo`: the protective outline, with every hole filled (the inside of
  the letters, the wheel, the gaps around the unicycle). Nothing in the
  logo is see-through.
- `ink`: the logo itself, on top.

The letters are outlines (paths), so no font is needed.

Ready-coloured copies are exported too, for places where the colours
cannot be set with CSS (emails, social networks, Canva, printers): black,
white, protected dark (black ink, white outline) and protected light (white
ink, black outline).

### On a website

The colours are set from outside the file: the ink with `color`, the
outline with the `--logo-halo` CSS variable.

```svg
<svg class="logo" viewBox="…" role="img" aria-label="Roule Ta Bille">
  <path class="halo" fill="var(--logo-halo, #fff)" d="…" />
  <path class="ink" fill="currentColor" d="…" />
</svg>
```

```css
/* A plain logo: the outline takes the background colour and disappears. */
.site-header {
  background: #fff;
}
.site-header .logo {
  color: #000;
  --logo-halo: #fff;
}

/* A sticker look, for photos and busy backgrounds. */
.hero-photo .logo {
  color: #fff;
  --logo-halo: #000;
}
```

To make the outline disappear, give it exactly the background colour
(sharing a variable keeps them in step, dark mode included:
`--logo-halo: var(--page-bg)`). On a photo or a gradient no colour matches:
the outline shows, which is the point of the protected look there.

This works when the SVG is in the page:

| How it is embedded                               | Colours set by the page                 |
| ------------------------------------------------ | --------------------------------------- |
| Inline `<svg>…</svg>` in the HTML                | Yes                                     |
| `<svg><use href="/logo.svg#logo" /></svg>`       | Yes (the file must be on the same site) |
| `<img src="logo.svg">` or CSS `background-image` | No: use a ready-coloured copy           |

The outline stays in the file even when it is invisible, so the logo's box
is a little larger than the visible ink: count it as the logo's clear space.

### Stickers

Upload a **vector PDF** (or SVG, if the printing site accepts it). If only
images are accepted, a **PNG at 300 dpi at the final size**.

1. **Ink** in the colour to print.
2. **Holes in white.** On white vinyl it makes no difference; on clear or
   holographic vinyl, anything left transparent prints see-through.
3. **Transparent around the logo**: the printer follows its edge to cut.
4. **The border**: most sites (Sticker Mule, Stickerapp…) add a white
   border of 2–3 mm and cut around it. Either let them, and upload the
   logo with its thin outline, or draw your own border at least 2 mm wide
   at print size and add the cut line as a separate path, if the site
   accepts one (often a spot colour named `CutContour`).

Things to check before ordering:

- **Shape**: a cut line cannot follow every spike of the skyline; printers
  round it off. For logos with the skyline, a rounded rectangle or a circle
  sticker usually looks cleaner.
- **Thin lines**: keep every line at least 0.3 mm thick at print size. The
  skyline's thin lines need a sticker of 7–8 cm or more.
- **Colours**: printers use CMYK inks. Neon colours need special
  fluorescent ink, which few sites offer; bright pinks and blues shift a
  little. For a deep black, ask for "rich black".
- **Proof**: check the site's preview of the cut line before paying.
