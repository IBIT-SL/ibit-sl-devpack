# Changelog

## 0.1.0 (draft, not released)
- Renamed to IBIT SL devpack. The design system is now the module `skills/handmade-ui` (`ibit-sl-handmade-ui`); the pack has its own root skill that routes to every skill.
- Umbrella skill with routing table and checklist.
- Nine design references and copy-ready CSS, JS and React.
- Seven helper skills; working: phone-pass overflow scan, Cloudflare passive scan.
- Pack manifest of 56 upstream skills and `pack/install.mjs` (tarball download with retries; skips examples/ folders over 2 MB).
- Demo pages (`skills/handmade-ui/demo/`): component page and portal shell, checked at 320/390/768/1280 px and under reduced motion.
- Fixes found by the demo: `.screen-notice[hidden]` now hides; save bar only lifts when a bottom tab bar exists; overflow scan ignores off-canvas drawers.
- Licence: Apache-2.0 with a NOTICE file (author attribution that forks must keep). Earlier commits on GitHub were published under MIT; anyone who copied those keeps MIT rights to that copy. Third-party credits moved to `THIRD-PARTY-CREDITS.md`.

## Dashboards, charts and image-led layouts
- New: `assets/js/charts.js` (line, bar, donut and sparkline charts in SVG, no dependencies, hover tooltips, text summaries for screen readers), `assets/css/dashboard.css` (12-column grid, KPI cards, light and dark themes, heat map, tables), `assets/css/media.css` (frames, bento, split, masonry, display type, specimen), `assets/css/fonts.css` with Poppins and Montserrat self-hosted under the SIL OFL.
- New references: `10-dashboards.md`, `11-image-led-layouts.md`. New demos: `dashboard.html` (light and dark), `showcase.html`.
- `<html data-motion="off">` now switches reveals and chart animation off, like reduced motion.
- The phone-pass checker found real faults in the new dashboard (36px toggles, 11px labels); fixed. It also now ignores the cropped insides of SVG illustrations.
- Screenshots rebuilt with the real fonts, images compressed.

## Plugin
- Added `.claude-plugin/plugin.json` and `marketplace.json`; `claude plugin validate` passes. The pack router moved to `skills/devpack/` so plugins and the installer both find it. The installer now copies `pack/`, `NOTICE`, `THIRD-PARTY-CREDITS.md` and `LICENSE` beside the installed router.
- Tested: `claude plugin marketplace add IBIT-SL/ibit-sl-devpack` and `claude plugin install ibit-sl-devpack@ibit-sl-devpack` from the public repo; installed 0.1.0 and registered all 9 skills.

## Helper skills finished
- **Motion auditor:** `audit-motion.mjs` (static CSS rules) and `runtime-check.js` (reduced motion and hidden content). `tests/bad.css` triggers every rule.
- **Copy humanizer:** `scan-copy.mjs`, `banned-phrases.txt` (35 rules), `tests/bad.html` flagged, `tests/good.html` clean. Never edits files.
- **Token extractor:** `extract-tokens.js` and `build-tokens.mjs`. Round trip on the demo recovered the real brand colour, accent, fonts and radii.
- **Phone-pass checker:** `phone-pass.js` (overflow, tap size, text size). Demo passes at 390 px; three injected faults all caught.
- **Portal shell kit:** typed `PortalShell.tsx` with drawer focus trap. All React and TypeScript files pass `tsc --strict`.
- Screenshots added to `docs/img/`.
- Bugs found by testing the pack's own demo: invisible lede and card titles on dark bands, 20 px brand link, 12 px small-button text. All fixed.

## Known issues and to do (revisit on a faster connection)
- `anatomy` did not finish installing in testing: the download dropped on a slow link. Retries were added but not re-tested. Re-run `node pack/install.mjs --tier ui --force` on a good connection.
- Engineering and workflow tiers have not been install-tested end to end.
- Cloudflare passive scan has run against a local test server and against a Vercel site, not a site behind Cloudflare.
- No clean-machine install by a second person yet.
