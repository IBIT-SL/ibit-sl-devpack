// In-page check. Run it twice: once normally, once with reduced motion emulated
// (Playwright: page.emulateMedia({ reducedMotion: 'reduce' }); Chrome DevTools: Rendering > Emulate prefers-reduced-motion).
// With reduced motion ON, hiddenAfterWait and runningAnimations must both be 0.
(async () => {
  await new Promise((r) => setTimeout(r, 1500)); // let entrance animations finish
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sel = '[data-reveal], [data-reveal] > *, .hero-copy > *, .hero-photo';
  const els = [...document.querySelectorAll(sel)];
  // Elements below the fold may legitimately still be waiting to reveal when motion is allowed.
  const inView = (e) => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  const hidden = els.filter((e) => getComputedStyle(e).opacity === '0' && (reduce || inView(e)));
  const running = document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming?.().iterations === Infinity);
  const out = {
    reducedMotionOn: reduce,
    revealClassOnHtml: document.documentElement.classList.contains('reveal-on'),
    checked: els.length,
    hiddenAfterWait: hidden.length,
    hiddenSamples: hidden.slice(0, 5).map((e) => e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 30)),
    runningAnimations: reduce ? document.getAnimations().filter((a) => a.playState === 'running').length : running.length,
    pass: hidden.length === 0 && (!reduce || (document.getAnimations().filter((a) => a.playState === 'running').length === 0 && !document.documentElement.classList.contains('reveal-on'))),
  };
  console.log(JSON.stringify(out, null, 2));
  return out;
})();
