/* Framework-free scroll reveal. Elements with data-reveal fade and rise once, the first time they enter
   the viewport. Variants: "media" unfolds an image, "stagger" lifts children in turn, "off" opts out.
   html.reveal-on is only added when this runs, so nothing is hidden without JS or for reduced-motion users.
   Usage: <script type="module" src="reveal.js"></script>  (or import { initReveal }) */
const DEFAULTS = [
  ['.sec-head', ''],
  ['.media-frame', 'media'],
  ['.grid-reveal', 'stagger'],
];

function mark(root) {
  DEFAULTS.forEach(([sel, kind]) => {
    root.querySelectorAll(sel).forEach((el) => {
      if (el.hasAttribute('data-reveal') || el.closest('[data-reveal="off"]')) return;
      el.setAttribute('data-reveal', kind);
    });
  });
  root.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
    Array.from(el.children).forEach((c, i) => c.style.setProperty('--i', String(Math.min(i, 8))));
  });
}

export function initReveal() {
  const root = document.documentElement;
  // data-motion="off" on <html> switches reveals off, like prefers-reduced-motion (used for screenshots and tests).
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
  if (reduce || !('IntersectionObserver' in window)) { root.classList.remove('reveal-on'); return () => {}; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  const seen = new WeakSet();
  const scan = () => {
    mark(document);
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (seen.has(el) || el.dataset.reveal === 'off') return;
      seen.add(el); io.observe(el);
    });
  };
  root.classList.add('reveal-on');
  scan();
  let raf = 0;
  const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });  // late-mounted content
  mo.observe(document.body, { childList: true, subtree: true });
  return () => { mo.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
}
if (typeof document !== 'undefined') initReveal();
