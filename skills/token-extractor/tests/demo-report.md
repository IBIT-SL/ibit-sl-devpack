# Token report

Source: http://localhost:5599/demo/ at 1026px

- Brand colour: #0f2573 (hue 227). Accent: #ffc61a. Ramps are rebuilt from these by lightness; check contrast before use.
- Spacing: 36% of measured values were off the 4/8 scale and snapped to it.
- Radii used: 4px x4, 8px x20, 14px x40, 28px x4, 999px x2; all snap to 4/8/14/28 or pill.
- No soft shadow found (hairline rings ignored); default floating shadow used.
- Easing found: cubic-bezier(0.16, 1, 0.3, 1). Replaced by the house curve cubic-bezier(0.16, 1, 0.3, 1) unless you edit tokens.css.
- Fonts seen: Montserrat, Poppins. Display=Poppins, body=Montserrat. Check each is licensed for your use; the extractor never copies font files.
- Font sizes in use: 12, 14, 15, 16, 17, 23, 30, 38, 46, 54px. The scale in tokens.css is fixed (12/14/15/16/17 plus fluid headings); compare and adjust.

## Check before use
- Contrast: text on paper and on brand fills must reach 4.5:1.
- Status colours (ok, warn, bad) are the house defaults, not extracted.
- Respect the source site's licence: tokens are facts about a design, but fonts, images and copy are not yours to copy.
