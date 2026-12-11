# Motion

Source: `assets/css/motion.css`, `assets/js/reveal.js` (framework-free), `assets/react/Reveal.tsx` (React + react-router).

## Reveal system
Mark an element `data-reveal` and it fades and rises 28px once when 12% visible (observer margin -35px).
- `data-reveal="media"`: clip-path unfolds from a 7% inset, image settles from 112% scale.
- `data-reveal="stagger"`: children rise in sequence, `--i` set by script (capped at 8), 90ms apart.
- `data-reveal="off"`: opt out.
- A `defaults` list in the script marks common blocks so pages do not repeat the attribute.

## Safety contract (do not break)
1. Content is visible without JS. Hidden states exist only under `html.reveal-on`, which the script adds.
2. Reduced motion: script removes `reveal-on`, and the CSS also forces `opacity:1; transform:none; clip-path:none; transition:none`.
3. A `MutationObserver` re-scans so lazy routes and conditional blocks still reveal.
4. Hover on revealed items must not wait on the stagger delay (`transition-delay: 0ms` on hover).

## Hero entrance
Photo settles (`scale 1.08 to 1`, 1100ms). Copy children rise 22px, 800ms, 90ms apart. Runs once on load, never on route change.

## Hover
`.lift`: translateY(-3px) plus the one floating shadow, 450ms transform, 280ms shadow. Images inside cards scale 1.04 over 900ms. Disabled under reduced motion.

## Switching motion off
`<html data-motion="off">` turns reveals and chart animation off, the same as `prefers-reduced-motion: reduce`. Use it for screenshots, tests and a visible "reduce motion" setting.

## Don't
Bounce or spring easing, parallax, scroll-jacking, looping decoration, animation that delays reading, durations under 150ms for movement.
