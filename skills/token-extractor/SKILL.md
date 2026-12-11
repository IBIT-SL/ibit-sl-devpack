---
name: ibit-sl-handmade-ui-token-extractor
license: Apache-2.0
description: "Extract a design-token set (brand and accent colours, neutrals, fonts, type sizes, spacing, radii, shadow, easing) from a live web page and write a tokens.css in the ibit-sl-handmade-ui format, with a report of everything that was snapped to the house scales. Use when the user points at a reference site or their own site and wants its look captured as tokens, or needs to move an existing site onto the token system."
status: ready
---

# Token extractor

Part of ibit-sl-devpack by JohnnyDev, IBIT Sierra Leone. Output matches `skills/handmade-ui/assets/css/tokens.css`.

## Use
1. Open the page in a browser tool (Playwright, Chrome DevTools or the built-in browser) at about 1280 px wide. Only pages you own or have permission to analyse.
2. Run `scripts/extract-tokens.js` in the page. It returns JSON: weighted colour counts, font families and sizes, spacing, radii, shadows, easing. Save it as `extracted.json`.
   - Playwright: pass the script body as `page.evaluate`. DevTools MCP: `evaluate_script`.
3. Build the tokens:
   ```
   node scripts/build-tokens.mjs extracted.json --out tokens.css --report token-report.md
   ```
4. Read `token-report.md`, then check contrast (`accessibility-engineering`) before using the result.

## What it decides
- **Brand colour:** the strongest chromatic colour, weighted by on-screen area, so a hero fill outranks hairlines. Ramps (950 to 50) are rebuilt from it by lightness.
- **Accent:** the strongest colour more than 40 degrees away in hue. If the page has one hue only, it says so and guesses; set it by hand.
- **Neutrals:** tinted toward the brand hue, never pure grey.
- **Fonts:** heading font from `h1`-`h3`, body font from the most common other text font. Names only; it never copies font files.
- **Spacing and radii:** snapped to 4/8 steps and 4/8/14/28. The report gives the share that moved.
- **Shadow:** the most common soft shadow (blur 8px or more). 1px rings count as borders. None found means the house default.
- **Easing:** reported, then replaced by the house curve unless edited.

## Checked
`tests/demo-extracted.json` was extracted from the handmade-ui demo page. The build recovered the demo's real brand colour (#0f2573), accent (#ffc61a), fonts (Poppins headings, Montserrat body) and radii. See `tests/demo-report.md` and `tests/demo-tokens.css`.

## Limits
- Tokens are facts about a design; fonts, images and copy belong to their owners. Do not copy them.
- Dark mode, CSS-in-JS runtime themes and pages that need a login are not handled; extract each state separately.
- Treat the output as a first draft. Status colours (ok, warn, bad) are the house defaults, not extracted.
