// Run in the page (browser console, Playwright page.evaluate, or DevTools MCP evaluate_script).
// Counts computed style values over the visible DOM and returns plain JSON for build-tokens.mjs.
// Colours are weighted: text colour and filled backgrounds count by element area, so a big hero fill
// outranks a thousand 1px borders.
(() => {
  const tally = {}, add = (k, v, w = 1) => { if (v === undefined || v === null || v === '') return; (tally[k] ||= {})[v] = (tally[k][v] || 0) + w; };
  const transparent = (c) => !c || c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c);
  const vw = Math.max(document.documentElement.clientWidth, 1);
  document.querySelectorAll('body, body *').forEach((el) => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none') return;
    const area = Math.max(1, Math.round((r.width * r.height) / 1000));
    if (!transparent(s.backgroundColor)) add('bg', s.backgroundColor, area);
    if (el.childNodes && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { add('text', s.color, Math.max(1, Math.round(el.textContent.length / 8))); add('font-family', s.fontFamily.split(',')[0].replace(/["']/g, '').trim()); add('font-size', s.fontSize); add('font-weight', s.fontWeight); add('line-height', s.lineHeight); add('letter-spacing', s.letterSpacing); }
    if (/^H[1-3]$/.test(el.tagName)) add('font-display', s.fontFamily.split(',')[0].replace(/["']/g, '').trim());
    if (parseFloat(s.borderTopWidth) > 0 && !transparent(s.borderTopColor)) add('border', s.borderTopColor);
    ['borderTopLeftRadius'].forEach((p) => { const v = s[p]; if (v && v !== '0px') add('radius', v); });
    if (s.boxShadow && s.boxShadow !== 'none') add('shadow', s.boxShadow);
    if (s.transitionProperty && s.transitionProperty !== 'all' || s.transitionDuration !== '0s') { add('easing', s.transitionTimingFunction.split(/,(?![^(]*\))/)[0].trim()); add('duration', s.transitionDuration.split(',')[0].trim()); }
    ['marginTop', 'marginBottom', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'rowGap', 'columnGap'].forEach((p) => { const v = s[p]; if (v && v !== '0px' && v !== 'normal' && parseFloat(v) < 400 && parseFloat(v) > 0) add('space', v); });
  });
  const top = (o, n = 40) => Object.entries(o || {}).sort((a, b) => b[1] - a[1]).slice(0, n);
  const out = { url: location.href, viewport: vw, tally: Object.fromEntries(Object.keys(tally).map((k) => [k, top(tally[k])])) };
  return out;
})();
