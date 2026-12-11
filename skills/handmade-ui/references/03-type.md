# Type

Source: `assets/css/base.css`. Fonts used in the source project: Poppins (display, 600/700) and Montserrat (body, variable 100 to 900), self-hosted woff2 with `font-display: swap` and a Latin `unicode-range`. Both are SIL OFL. Swap for any pairing, but keep exactly two faces.

## Scale
`12 / 14 / 15 / 16 / 17` px fixed, then fluid: `xl 20 to 24`, `2xl 24 to 32`, `3xl 30 to 44`, `display 36 to 64` via `clamp()`.

## Headings
- weight 600 to 700, line-height 1.05 to 1.2, `letter-spacing: -0.03em`, `text-wrap: balance`, `overflow-wrap: break-word`.
- Hero and invite headings go to `-0.04em` and line-height 1.
- Section titles cap at `max-width: 20ch`; ledes cap at `52ch`, line-height 1.5 to 1.7.

## Body
- 15px, line-height 1.65, `-webkit-font-smoothing: antialiased`, `font-synthesis: none`.
- Numbers in tables and counters: `font-variant-numeric: tabular-nums lining-nums`.
- Muted text uses `--text-3`, which must keep 4.5:1 on `--paper`.
- Sentence case everywhere. All-caps only for tiny group labels (`.side-group`, 12px, +0.06em tracking).
