---
name: ibit-sl-handmade-ui
license: Apache-2.0
description: "Umbrella skill that makes AI-built UI look human-made: soft, smooth, readable, not generic. Use when building, restyling or reviewing any website, web app, dashboard, analytics screen, chart, image-led landing page or portal and the result must not read as machine-generated; when asked for 'human feel', 'soft UI', 'less AI-looking', a design-token pass, scroll-reveal motion, a phone pass, a collapsible admin shell, a gallery, a powerful dashboard with charts, or image-focused layouts with strong type. Bundles tokens, type, buttons, motion, section rhythm, gallery, portal shell, phone pass, dashboards and image-led layout references with copy-ready CSS, a dependency-free chart library and self-hosted fonts, and routes to impeccable, hallmark, unslop, frontend-ui-engineering, accessibility-engineering and anatomy instead of repeating them."
---

# IBIT SL handmade UI

Part of **ibit-sl-devpack** by JohnnyDev, IBIT Sierra Leone. Install the whole pack with `node pack/install.mjs` from the devpack repo.

One system, nine references, seven helper sub-skills. It does not replace the design skills you already have. It supplies the **house look** (soft, eased, restrained) and sends work to the right skill for the rest.

Name: IBIT SL handmade UI (`ibit-sl-handmade-ui`).

## When this triggers
Any request to build, restyle, polish or review UI where the output must feel designed by a person. Also when the user names this skill or says "make it feel human", "less AI", "soft", "smooth", "phone pass", "collapsible sidebar", "scroll reveal".

Skip for backend-only work, pure copy edits, or when the user supplies a finished design system that conflicts (theirs wins; use this only for gaps).

## Workflow
1. **Frame.** Ask or infer: new build or existing UI? brand colours and fonts? portal or marketing site? Existing UI means audit before editing.
2. **Route** with the table below. New page or site: `hallmark` sets direction. Existing UI: `impeccable` and `unslop:audit` first.
3. **Apply the system.** Copy from `assets/` per the reference you need. Replace the brand and accent ramps only; keep every scale.
4. **Check** with the sub-skills (motion auditor, phone-pass checker, copy humanizer) and `accessibility-engineering`.
5. **Verify** in a browser at 320, 390, 768 and 1280 px before saying done (`superpowers:verification-before-completion`).

## Routing table
| Need | Go to | This skill adds |
|---|---|---|
| Direction, new site or page that looks designed | `hallmark` | Tokens and rhythm from `references/02-tokens.md` and `06-section-rhythm.md` |
| Critique, polish, harden, animate, adapt an existing interface | `impeccable` | House values: radii, shadow, easing, 44px |
| Detect and fix AI tells in code | `unslop:audit` | The positive rules it should audit against |
| Production components, state, structure | `frontend-ui-engineering` | Button, gallery, shell code in `assets/` |
| WCAG 2.2 AA, contrast, screen reader, axe | `accessibility-engineering` | Focus, tap size, reduced-motion contract |
| Dashboards, KPI cards, charts, dark theme | `references/10-dashboards.md`, `assets/js/charts.js`, `assets/css/dashboard.css` | Chart engine, grid and theme; add a data-visualisation skill for chart choice |
| Image-led pages, bento and masonry, display type, fonts | `references/11-image-led-layouts.md`, `assets/css/media.css` | Frames, captions, layouts, Poppins and Montserrat |
| Interactive isometric explainer diagrams | `anatomy` | Only if the page needs one; keep motion calm |
| Pull tokens from a live site | `ibit-sl-handmade-ui-token-extractor` | n/a |
| Audit animation and reduced motion | `ibit-sl-handmade-ui-motion-auditor` | n/a |
| Phone layout and overflow | `ibit-sl-handmade-ui-phone-pass-checker` | n/a |
| UI text sounds like a machine | `ibit-sl-handmade-ui-copy-humanizer` | n/a |
| Admin or portal layout | `ibit-sl-handmade-ui-portal-shell-kit` | n/a |
| Phones on a laptop-first app | `ibit-sl-handmade-ui-small-screen-notice` | n/a |
| Security-test a Cloudflare-hosted project | `ibit-sl-cloudflare-security-test` (then `security-audit`) | n/a |
| Bug in any of the above | `superpowers:systematic-debugging` | n/a |

## References (load on demand)
`references/01-principles.md` first, then the one you need: `02-tokens`, `03-type`, `04-buttons`, `05-motion`, `06-section-rhythm`, `07-gallery`, `08-portal-shell`, `09-phone-pass`, `10-dashboards`, `11-image-led-layouts`.

## House numbers (memorise)
Radii 4 / 8 / 14 / 28. Space 8px rhythm (4px micro). One floating shadow. Easing `cubic-bezier(0.16, 1, 0.3, 1)`. Tap target 44px. Body 15px / 1.65. Two font faces. One accent.

## Checklist before finishing
- [ ] Every colour, size, radius, shadow and duration comes from `tokens.css`; no stray literals.
- [ ] One display face and one body face; headings balanced, tight tracking.
- [ ] Cards rest flat; only hover and true overlays use the floating shadow.
- [ ] Reveal content is visible without JS and under `prefers-reduced-motion`.
- [ ] No gradient text, glow, icon-tile feature grid, identical card trio, emoji icons.
- [ ] Every control is 44px on touch; focus ring visible; status never by colour alone.
- [ ] No horizontal scroll at 320 px; body text 14px or more on phones.
- [ ] Copy is sentence case, concrete, free of filler and cliches.
- [ ] Portal: sidebar collapses, drawer under 900px, choice persisted, collapse button labelled.
- [ ] Dashboards: charts have text summaries, deltas carry arrows and signs, both light and dark themes checked, tables scroll inside their panel on phones.
- [ ] Images: framed at one radius, captions on a scrim, alt text written, sized and lazy-loaded.
- [ ] Verified in a real browser at four widths, and contrast checked.

## Limits
Never publish, push or deploy from this skill. Fonts must be licence-clean (OFL or owned) and self-hosted. Brand colours come from the client; never invent a logo.
