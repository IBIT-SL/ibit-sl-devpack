---
name: ibit-sl-handmade-ui-motion-auditor
license: Apache-2.0
description: "Audit a UI's animation and transitions for the house easing, sane durations, safe reveal gating and prefers-reduced-motion coverage. Runs a static CSS scan and a runtime check with reduced motion emulated. Use before shipping any page with scroll reveals, hero entrances, hover lifts or route transitions, or when asked to check motion or reduced-motion support."
status: ready
---

# Motion and reduced-motion auditor

Part of ibit-sl-devpack by JohnnyDev, IBIT Sierra Leone. House values are in the `ibit-sl-handmade-ui` skill, `references/05-motion.md`.

## 1. Static scan
```
node scripts/audit-motion.mjs <css file or folder> [...]
```
JSON out, exit code 1 if any error. Rules:

| Rule | Severity | Meaning |
|---|---|---|
| `bounce-easing` | error | cubic-bezier overshoots 0 to 1 (spring, elastic) |
| `ungated-hidden-state` | error | a reveal selector starts at `opacity: 0` with no JS gate such as `.reveal-on`; content is invisible without JavaScript |
| `no-reduced-motion` | error | motion exists but no `@media (prefers-reduced-motion: reduce)` block |
| `reduced-motion-reveal` | warn | hidden reveal states are not forced visible in the reduced block |
| `off-house-easing` / `linear-easing` | warn | use `var(--ease-out)` or `ease-out`; linear only for spinners |
| `too-fast` / `too-slow` | warn | under 100 ms or over 1.6 s |
| `looping-decoration` | warn | `infinite` outside loaders and skeletons |
| `will-change` | info | remove unless it fixes measured jank |

`tests/bad.css` triggers every rule; run it after changing the script. A clean result on real CSS means nothing until the checker has flagged `bad.css`.

## 2. Runtime check (needs a browser)
1. Open the page. Run `scripts/runtime-check.js` in the console (or Playwright `page.evaluate`). Expect `hiddenAfterWait: 0` for elements in view.
2. Emulate reduced motion (Playwright `page.emulateMedia({ reducedMotion: 'reduce' })`), reload, run it again. Expect `pass: true`: no `reveal-on` class, nothing hidden, no running animations.
3. Disable JavaScript and reload. All content must still be visible.

## 3. Report
Table of rule, file:line, severity, fix. Apply fixes from `references/05-motion.md`; for broader motion design use `impeccable` (animate).
