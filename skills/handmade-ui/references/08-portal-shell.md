# Portal shell

Source: `assets/css/portal-shell.css`, `assets/react/usePortalCollapse.ts`. Kit details: `skills/portal-shell-kit/SKILL.md`.

Layout: `.portal-grid` = 260px sidebar + fluid main. Collapsed = 72px icon rail (labels move to `title` tooltips; group labels become a hairline). Under 900px the sidebar is an off-canvas drawer, always full width, and the collapse button is hidden.

- Grid-template-columns animates over 280ms `cubic-bezier(.2,0,0,1)`.
- Active link: brand-filled, accent icon, 3px accent marker on the left edge.
- Top bar: sticky, 64px, tinted brand-50 with a brand-200 hairline.
- Page title: 28 x 3px accent rule, `clamp(1.5rem, ..., 2rem)` weight 700.
- Status tabs carry counts; selected tab flips to brand fill.
- Sectioned forms with a sticky save bar (it lifts above a fixed bottom tab bar when the page has `.portal-tabs`).
- One look for empty, loading, success, error: dashed card, skeleton blocks, status alerts with icon and word.
- Collapse button: `aria-expanded`, `aria-controls`, and a label that flips between Collapse and Expand. Persist the choice in localStorage inside try/catch.
- Portal spacing is denser than marketing pages: `.portal` redefines `--s-3` to `--s-7`.
