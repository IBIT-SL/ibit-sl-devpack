# Buttons

Source: `assets/css/buttons.css`. One `.btn`; variants change four custom properties only (`--btn-bg`, `--btn-fg`, `--btn-bd`, `--btn-bg-h`).

- Variants: default, `secondary`, `quiet`, `accent`, `ink`, `danger`. Sizes: `sm` 36px, default 44px, `lg` 52px. `btn-icon` is square.
- Radius 8px (the control radius). Pill radius is for counts and chips, not buttons.
- Text 14px, weight 600, +0.2px tracking, sentence case, one line (`white-space: nowrap`).
- Trailing arrow icon nudges 3px right on hover (300ms, house easing). Text links with an arrow nudge 4px.
- Press: `scale(.98)` on fine pointers only. Touch gets no scale.
- `sm` buttons grow to 44px on coarse pointers or screens under 1000px.
- Disabled: 50% opacity, no pointer events, and still readable text.
- Hover changes colour; it never adds a shadow.
