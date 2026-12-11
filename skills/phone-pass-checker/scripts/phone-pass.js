// Combined phone-pass check. Run in the page with the viewport set to a phone width (320 to 430).
// Returns { viewport, overflow, tap, text, pass }.
//   overflow: elements sticking out of the viewport (off-canvas fixed drawers ignored)
//   tap: controls smaller than 44x44 CSS px (inline links inside running text are exempt, per WCAG 2.5.8)
//   text: visible text under 14px (warn) or under 12px (error)
(() => {
  const vw = document.documentElement.clientWidth;
  const sel = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && s.opacity !== '0'; };
  const inFixedOffscreen = (el) => { for (let p = el; p && p !== document.body; p = p.parentElement) { if (getComputedStyle(p).position === 'fixed') { const f = p.getBoundingClientRect(); if (f.right <= 1 || f.left >= vw - 1) return true; } } return false; };
  const inScroller = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { if (/(auto|scroll)/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth) return true; } return false; };

  const overflow = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (!visible(el) || inFixedOffscreen(el) || inScroller(el)) return;
    if (el.parentElement && el.parentElement.closest('svg')) return; // parts of a cropped illustration are not page overflow
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) overflow.push({ el: sel(el), left: Math.round(r.left), right: Math.round(r.right) });
  });

  const tap = [];
  document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=link]').forEach((el) => {
    if (!visible(el) || inFixedOffscreen(el)) return;
    const r = el.getBoundingClientRect();
    const inline = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li, span, td, small');
    if (inline) return;
    if (r.width < 43.5 || r.height < 43.5) tap.push({ el: sel(el), w: Math.round(r.width), h: Math.round(r.height), text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 24) });
  });

  const text = [];
  const seen = new Set();
  document.querySelectorAll('body *').forEach((el) => {
    if (!visible(el) || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG'].includes(el.tagName.toUpperCase())) return;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) return;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 14) { const k = sel(el) + fs; if (seen.has(k)) return; seen.add(k); text.push({ el: sel(el), px: fs, severity: fs < 12 ? 'error' : 'warn', sample: el.textContent.trim().slice(0, 28) }); }
  });

  const out = {
    viewport: vw,
    overflow: { count: overflow.length, items: overflow.slice(0, 15) },
    tap: { count: tap.length, items: tap.slice(0, 20) },
    text: { count: text.length, items: text.slice(0, 20) },
    pass: overflow.length === 0 && tap.length === 0 && !text.some((t) => t.severity === 'error'),
  };
  console.log(JSON.stringify(out, null, 2));
  return out;
})();
