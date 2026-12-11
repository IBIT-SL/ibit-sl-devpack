---
name: ibit-sl-handmade-ui-small-screen-notice
license: Apache-2.0
description: "Add a polite, dismissible 'best on a larger screen' notice for apps built for laptops when opened on a phone. Use for portals, admin tools and dense dashboards."
status: ready
---

# Small-screen notice

Files: `ibit-sl-handmade-ui` `assets/react/ScreenNotice.tsx`, `ibit-sl-handmade-ui` `assets/css/screen-notice.css`. Rules in `ibit-sl-handmade-ui` skill, `references/09-phone-pass.md`.

1. Render `<ScreenNotice appName="..." />` once, inside the portal layout only (not the marketing site).
2. Shows under 768px, once per visit (sessionStorage in try/catch), `role="status"`, dismiss button labelled and 44px.
3. It informs and never blocks. The app must remain usable on the phone.
4. Bottom offset clears any fixed bottom tab bar (`body:has(.portal-tabs)` rule).
5. Reduced motion: no entrance animation.

Non-React: copy the markup, toggle with a `matchMedia` listener and the same storage key logic.
