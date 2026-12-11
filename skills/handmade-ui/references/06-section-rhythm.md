# Section rhythm

Source: `assets/css/rhythm.css`.

- Vertical padding `clamp(4rem, 2.5rem + 5vw, 6rem)` (3rem on phones).
- Alternate bands: plain paper, `.alt` (tinted), `.dark` (brand), `.accent`. Tinted and dark bands are inset 12px (8px on phones) with a 28px radius (20px on phones), so the page reads as soft panels, not full-bleed stripes.
- Two `.alt` bands in a row get a 16px gap.
- Section head: accent rule (32 x 4px, 2px radius) above the title, title weight 700 at `clamp(1.9rem, 1.2rem + 2.6vw, 3rem)`, lede below, max 46rem wide.
- Never stack three identical card rows. Vary the shape: row, split, quote, number strip, media.
