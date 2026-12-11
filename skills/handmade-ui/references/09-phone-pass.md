# Phone pass

Source: `assets/css/phone.css`, `assets/react/ScreenNotice.tsx`, `assets/css/screen-notice.css`. Checker: `skills/phone-pass-checker`.

Load `phone.css` last. Under 640px:
- Gutter 20px, tighter section padding (3rem), smaller headings (section 28px, h1 32 to 38px), ledes drop to 15px.
- `.m-hide` removes secondary sentences. The story stays the same, in fewer screens.
- `.swipe` turns a tall card stack into a snap-scrolling row (cards at 80% width so the next one peeks).
- Hero buttons go full width.
- Body text never under 14px. Controls 44px on coarse pointers.
- Rounded inset panels shrink to 20px radius and 8px inset.

## The overflow scan
Run at 320, 360, 390, 414, 768 px. A page passes when `document.documentElement.scrollWidth <= innerWidth` and no element's right edge exceeds the viewport. Script: `skills/phone-pass-checker/scripts/overflow-scan.js`.
Usual culprits: `nowrap` buttons, long unbroken words (add `overflow-wrap:break-word`, `min-width:0` on flex/grid children), fixed-width tables (wrap in a scroller or stack rows), 100vw with a scrollbar, negative margins without `overflow-x: clip` on html and body.

## Small-screen notice
Portals built for laptops show a dismissible bar under 768px once per visit (sessionStorage, try/catch). It informs; it never blocks.
