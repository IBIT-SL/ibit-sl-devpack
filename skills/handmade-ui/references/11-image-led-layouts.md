# Image-led layouts and display type

Code: `assets/css/media.css`, `assets/css/fonts.css`, `assets/fonts/`. Demo: `demo/showcase.html`.

## Frames and captions
- Every image sits in a `.media-card`: 14px radius, a 1px hairline ring, `overflow: hidden`, and a slow 1.1 s zoom (4.5%) on hover.
- Captions go in `<figcaption>` on a bottom scrim (`rgba(8,16,44,.82)` to transparent), white text, title in the display face. They stay readable on bright and dark pictures.
- Small badges (`.chip-on-media`) sit top-left on a white pill.
- Always write `alt` text or `aria-label`. Decorative frames use `aria-hidden`.

## Layouts
- **Hero collage:** three overlapping cards, the front one carrying the single shadow, plus a floating badge.
- **Bento** (`.bento`): six columns; `.b-big` (3 cols, 2 rows), `.b-half` (3), `.b-sm` (2), `.b-wide` (4). Spans must add up to 6 per row or an edge stays empty. Two columns on phones.
- **Split** (`.split`): image and text side by side, stacks under 860px; add `.rev` to flip.
- **Masonry** (`.masonry`): CSS columns, mixed aspect ratios, `break-inside: avoid`.
- **Stat strip** (`.stat-strip`): big numbers with a 3px accent rule above each.
- Use the 4:3 frame for galleries that must stay uniform (see `07-gallery.md`).

## Display type
- `.display`: `clamp(2.6rem, 1.2rem + 6vw, 6rem)`, weight 700, tracking -0.05em, line height .98, `text-wrap: balance`. One emphasised word may use the gradient (`.display em`); never a whole line.
- Type specimen band (`.specimen`, `.weights`): a very large "Aa" in the accent colour with the four weights listed. Good for brand pages.
- Fonts: Poppins (display) and Montserrat (body), self-hosted woff2 in `assets/fonts/` with their SIL OFL licence texts. Swap for any pair you are licensed to use and keep exactly two.

## Pictures
The demo uses illustrations drawn in SVG. In real projects use photographs you own or are licensed to use, compressed (WebP or AVIF, under about 200 KB each), with `width` and `height` set to avoid layout shift, and `loading="lazy"` below the fold.
