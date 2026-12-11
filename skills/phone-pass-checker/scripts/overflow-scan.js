// Run in the page at a phone width. Reports page-level overflow and the elements that cause it.
(() => {
  const vw = document.documentElement.clientWidth;
  const doc = document.documentElement;
  const pageOverflow = doc.scrollWidth > vw + 1 || document.body.scrollWidth > vw + 1;
  const offenders = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const s = getComputedStyle(el);
    if (el.parentElement && el.parentElement.closest('svg')) return; // parts of a cropped illustration
    // off-canvas drawers and fixed bars that sit outside the viewport on purpose are not page overflow
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      if (getComputedStyle(p).position === 'fixed') { const fr = p.getBoundingClientRect(); if (fr.right <= 1 || fr.left >= vw - 1 || fr.right <= vw + 1) return; }
    }
    if (r.right > vw + 1 || r.left < -1) {
      // ignore children of an intentional horizontal scroller
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const ps = getComputedStyle(p); if (/(auto|scroll)/.test(ps.overflowX) && p.scrollWidth > p.clientWidth) return;
      }
      offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) });
    }
  });
  const out = { viewport: vw, scrollWidth: doc.scrollWidth, pageOverflow, count: offenders.length, offenders: offenders.slice(0, 25) };
  console.log(JSON.stringify(out, null, 2)); return out;
})();
