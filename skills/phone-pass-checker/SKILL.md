---
name: ibit-sl-handmade-ui-phone-pass-checker
license: Apache-2.0
description: "Check a web page on phone widths: horizontal overflow, tap targets under 44px, and text under 14px, at 320, 360, 390, 414 and 768 px. Use after any layout change, before shipping a responsive page, or when a user reports sideways scrolling or tiny buttons on a phone."
status: ready
---

# Phone-pass checker

Part of ibit-sl-devpack by JohnnyDev, IBIT Sierra Leone. Fixes live in the `ibit-sl-handmade-ui` skill, `references/09-phone-pass.md`.

## Run
1. Open the page in a browser tool and set the viewport to a phone width. Repeat at 320, 360, 390, 414 and 768.
2. Run `scripts/phone-pass.js` in the page. It returns JSON and a `pass` flag:
   - **overflow**: elements sticking out of the viewport. Fixed drawers parked off-screen and children of intentional horizontal scrollers are ignored.
   - **tap**: links, buttons and inputs under 44 x 44 px. Links inside running text are exempt (WCAG 2.5.8).
   - **text**: text under 14 px is a warning, under 12 px is an error.
3. `scripts/overflow-scan.js` is the overflow-only version, kept small for quick console use.
4. Fix, re-run at every width, and note any remaining items with the reason.

## Common fixes
- Overflow: `overflow-wrap: break-word` and `min-width: 0` on flex and grid children; wrap tables in a scroller or stack their rows; no `100vw` widths; `overflow-x: clip` on `html` and `body` as a safety net, never as the fix.
- Tap size: give `.btn-sm` a 44 px minimum under `pointer: coarse`; make header brand links `inline-flex` with `min-height: var(--tap)`.
- Text: raise caption sizes to 14 px on phones; keep 12 px only for non-essential labels.

## Checked
Run on the handmade-ui demo page at 390 px: passes (no overflow, no small targets, no text under 14 px). Then three faults were injected (600 px wide block, 20 px button, 10 px text) and all three were flagged. The first run on the demo found a 20 px brand link and 12 px button text, both now fixed.
