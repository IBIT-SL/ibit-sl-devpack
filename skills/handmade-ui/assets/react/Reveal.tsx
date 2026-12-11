import { useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // drop the router if you have none: use an empty dependency list

/* Mount once, near the app root: <RevealObserver />. Pairs with assets/css/motion.css.
   Adapt `defaults` to your class names so pages do not repeat data-reveal everywhere. */
const defaults: [string, string][] = [
  ['.sec-head', ''],
  ['.media-frame', 'media'],
  ['.grid-reveal', 'stagger'],
];

function mark(root: ParentNode) {
  defaults.forEach(([sel, kind]) => {
    root.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      if (el.hasAttribute('data-reveal') || el.closest('[data-reveal="off"]')) return;
      el.setAttribute('data-reveal', kind);
    });
  });
  root.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
    Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
  });
}

export function RevealObserver() {
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
    if (reduce || !('IntersectionObserver' in window)) { root.classList.remove('reveal-on'); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    const seen = new WeakSet<Element>();
    const scan = () => {
      mark(document);
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (seen.has(el) || el.dataset.reveal === 'off') return;
        seen.add(el); io.observe(el);
      });
    };
    root.classList.add('reveal-on');
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [pathname]);
  return null;
}
