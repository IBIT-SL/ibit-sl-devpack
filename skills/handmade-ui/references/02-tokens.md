# Tokens

Source: `assets/css/tokens.css`. Copy it, replace the `--brand-*` and `--accent-*` ramps, keep the scales.

| Group | Values | Note |
|---|---|---|
| Space | 4, 8, 16, 24, 32, 48, 64, 96, 128 px | `--s-1` to `--s-10`; portal screens tighten `--s-3` to `--s-7` |
| Radius | 4 / 8 / 14 / 28 / pill | `--r-xs` `--r-sm` `--r-md` `--r-lg` `--r-pill` |
| Shadow | `0 24px 48px -24px rgba(brand,.38), 0 2px 8px rgba(brand,.06)` | the only lift; tint it with the brand ink, never black |
| Easing | `cubic-bezier(0.16, 1, 0.3, 1)` | `--ease-out`; state changes use `150ms ease-out` |
| Durations | 150 / 280 / 450 ms; reveals 800 to 1400 ms | |
| Tap target | 44px | `--tap` |
| Container | 1200px public, 1440px portal | `--container`, `--container-portal` |
| Gutter | `clamp(1rem, .4rem + 3vw, 2.5rem)` | |

## Rules
- A literal colour or size outside `tokens.css` is a bug. The `token-extractor` sub-skill and `unslop:audit` both flag it.
- Status colours (`--ok`, `--warn`, `--bad`, `--info`) always ship with an icon and a word, never colour alone.
- Choose the accent once. It appears as: the short rule before section titles, the active-nav marker, focus ring on dark, one CTA variant.
- Pick brand neutrals by tinting: take the brand hue, 4 to 8 percent chroma, lightness steps.
