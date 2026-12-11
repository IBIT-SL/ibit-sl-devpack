# Principles

AI-built UI looks machine-made for a handful of repeatable reasons. Each rule below removes one.

1. **One of everything.** One display face, one body face, one shadow, one easing curve, one accent. Variety comes from layout and content, not from extra tokens.
2. **Four radii, used by role.** 4 (badges), 8 (controls), 14 (cards, media), 28 (big surfaces). Nested shapes use smaller radii inside larger ones.
3. **Depth is tonal.** Layers are separated by a tinted background or a 1px line. The single floating shadow appears on hover and on true overlays only. Cards at rest carry no shadow.
4. **Tinted neutrals.** Greys lean toward the brand hue. No pure `#000` or `#ccc`.
5. **8px rhythm.** Space comes from the scale (`--s-1` to `--s-10`). A one-off `13px` margin is the tell.
6. **Soft, slow, eased motion.** Everything that moves uses `cubic-bezier(0.16, 1, 0.3, 1)`. Entrances are 700 to 1100ms, state changes 150 to 280ms. Content never starts hidden without JS and never animates for visitors who ask for less.
7. **Readable first.** Body 15px minimum on desktop, 14px on phones, line height 1.6 or more, measure about 66ch, muted text still 4.5:1.
8. **Big enough to hit.** Every control reaches 44px on touch.
9. **Plain copy.** Sentence case, concrete nouns, no filler. See `skills/copy-humanizer`.
10. **Phone is a designed pass, not a squeeze.** Fewer screens, swipe rows, dropped secondary sentences, no horizontal scroll.

## What not to do
Gradient text, glow, glassmorphism by default, icon-in-a-tile feature grids, identical three-card rows, emoji as icons, shadows on every card, six font weights, bouncy easing, centred everything.
