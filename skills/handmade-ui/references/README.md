# References

Load only the file the task needs. Each pairs with copy-ready code in `../assets/`.

| File | Covers | Code |
|---|---|---|
| [01-principles.md](01-principles.md) | Why UI reads as machine-made, and the rules that fix it | none |
| [02-tokens.md](02-tokens.md) | Colour, space, radius, shadow, easing, tap target | `assets/css/tokens.css` |
| [03-type.md](03-type.md) | Type scale, two-face pairing, headings, numerals | `assets/css/base.css` |
| [04-buttons.md](04-buttons.md) | One button family, press and arrow behaviour | `assets/css/buttons.css` |
| [05-motion.md](05-motion.md) | Reveal system, hero entrance, hover lift, reduced motion | `assets/css/motion.css`, `assets/js/reveal.js`, `assets/react/Reveal.tsx` |
| [06-section-rhythm.md](06-section-rhythm.md) | Bands, inset surfaces, accent rule | `assets/css/rhythm.css` |
| [07-gallery.md](07-gallery.md) | Uniform media grid and captions | `assets/css/gallery.css` |
| [08-portal-shell.md](08-portal-shell.md) | Collapsible sidebar, drawer, top bar, tabs, save bar | `assets/css/portal-shell.css`, `assets/react/usePortalCollapse.ts` |
| [09-phone-pass.md](09-phone-pass.md) | The phone layer and the overflow scan | `assets/css/phone.css`, `assets/react/ScreenNotice.tsx` |
| [10-dashboards.md](10-dashboards.md) | Dashboard grid, KPI cards, charts, dark theme | `assets/css/dashboard.css`, `assets/js/charts.js` |
| [11-image-led-layouts.md](11-image-led-layouts.md) | Image frames, bento, split, masonry, display type, fonts | `assets/css/media.css`, `assets/css/fonts.css`, `assets/fonts/` |

Provenance: values were extracted from two IBIT client builds (a school web app restyle and a company site). The palette there was brand-specific; the assets use neutral names (`--brand-*`, `--accent-*`).
