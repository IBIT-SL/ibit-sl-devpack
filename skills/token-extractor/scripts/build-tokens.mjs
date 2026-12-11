#!/usr/bin/env node
// Turn extract-tokens.js output into tokens.css (human-ui format) plus a report of every snap.
//   node build-tokens.mjs extracted.json [--out tokens.css] [--report token-report.md]
import { readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2);
const inFile = args.find((a) => !a.startsWith('--') && a !== args[args.indexOf('--out') + 1] && a !== args[args.indexOf('--report') + 1]);
if (!inFile) { console.error('usage: node build-tokens.mjs extracted.json [--out tokens.css] [--report token-report.md]'); process.exit(2); }
const val = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const outFile = val('out', 'tokens.css'), repFile = val('report', 'token-report.md');
const data = JSON.parse(readFileSync(inFile, 'utf8')); const T = data.tally || {};
const report = []; const note = (s) => report.push('- ' + s);

// ---- colour maths
const parse = (c) => { const m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c); return m ? [+m[1], +m[2], +m[3]] : null; };
const toHsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
const hex = ([h, s, l]) => { const a = s * Math.min(l, 1 - l); const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
const hueDist = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

// weighted colour pool from text, bg, border
const pool = {};
for (const [k, w] of [['bg', 1], ['text', 1], ['border', .3]]) for (const [c, n] of T[k] || []) { const rgb = parse(c); if (!rgb) continue; const key = rgb.join(','); pool[key] = (pool[key] || 0) + n * w; }
const colours = Object.entries(pool).map(([k, n]) => { const rgb = k.split(',').map(Number); const [h, s, l] = toHsl(rgb); return { rgb, h, s, l, n }; });
const chromatic = colours.filter((c) => c.s > 0.25 && c.l > 0.12 && c.l < 0.85).sort((a, b) => b.n - a.n);
const brand = chromatic[0] || { h: 220, s: .7, l: .5 };
if (!chromatic[0]) note('No strongly coloured element found; brand defaulted to blue. Set it by hand.');
const accent = chromatic.find((c) => hueDist(c.h, brand.h) > 40) || { h: (brand.h + 40) % 360, s: .9, l: .55 };
if (!chromatic.find((c) => hueDist(c.h, brand.h) > 40)) note('Only one hue found on the page; accent is a guess 40 degrees away. Set it by hand.');
const ramp = (c, ls) => Object.fromEntries(Object.entries(ls).map(([k, l]) => [k, hex([c.h, Math.min(c.s, k >= 100 && k <= 200 ? .85 : c.s), l])]));
const B = ramp(brand, { 950: .13, 900: .22, 700: .36, 600: .46, 500: .56, 200: .88, 100: .93, 50: .97 });
const A = ramp(accent, { 600: .4, 500: .55, 300: .72, 100: .91 });
const tint = (l, s = .12) => hex([brand.h, s, l]);
note(`Brand colour: ${hex([brand.h, brand.s, brand.l])} (hue ${Math.round(brand.h)}). Accent: ${hex([accent.h, accent.s, accent.l])}. Ramps are rebuilt from these by lightness; check contrast before use.`);

// ---- snapping
const px = (v) => parseFloat(v);
const SPACE = [4, 8, 16, 24, 32, 48, 64, 96, 128];
const snap = (v, scale) => scale.reduce((b, s) => Math.abs(s - v) < Math.abs(b - v) ? s : b, scale[0]);
const spaceUse = {}; let spaceMoved = 0, spaceTotal = 0;
for (const [v, n] of T.space || []) { const s = snap(px(v), SPACE); spaceUse[s] = (spaceUse[s] || 0) + n; spaceTotal += n; if (Math.abs(s - px(v)) > 1) spaceMoved += n; }
if (spaceTotal) note(`Spacing: ${Math.round((spaceMoved / spaceTotal) * 100)}% of measured values were off the 4/8 scale and snapped to it.`);
const RADII = [4, 8, 14, 28]; const radiusUse = {};
for (const [v, n] of T.radius || []) { const x = px(v); const s = x >= 200 ? 999 : snap(x, RADII); radiusUse[s] = (radiusUse[s] || 0) + n; }
note(`Radii used: ${Object.entries(radiusUse).map(([k, n]) => `${k}px x${n}`).join(', ') || 'none'}; all snap to 4/8/14/28 or pill.`);
// A real floating shadow has a blur of 8px or more. 1px rings and hairlines are borders in disguise.
const blurOf = (s) => { const m = /(-?d+.?d*)pxs+(-?d+.?d*)pxs+(d+.?d*)px/.exec(s.replace(/rgba?([^)]*)/g, '')); return m ? +m[3] : 0; };
const shadows = (T.shadow || []).filter(([s]) => blurOf(s) >= 8); const shadow = shadows[0] ? shadows[0][0] : null;
note(shadow ? `Most common soft shadow kept as the single floating shadow: ${shadow}. ${shadows.length > 1 ? shadows.length - 1 + ' other soft shadow(s) dropped.' : ''} Hairline rings (blur under 8px) are treated as borders.` : 'No soft shadow found (hairline rings ignored); default floating shadow used.');
const easing = (T.easing || []).find(([e]) => /cubic-bezier/.test(e));
note(easing ? `Easing found: ${easing[0]}. Replaced by the house curve cubic-bezier(0.16, 1, 0.3, 1) unless you edit tokens.css.` : 'No custom easing found; house curve used.');
const fonts = (T['font-family'] || []).map(([f]) => f).filter((f) => !/^(system-ui|-apple-system|sans-serif|serif|monospace|ui-)/i.test(f));
const heading = (T['font-display'] || []).map(([f]) => f).find((f) => !/^(system-ui|-apple-system|sans-serif|serif|monospace|ui-)/i.test(f));
const display = heading || fonts[0] || 'Poppins';
const body = fonts.find((f) => f !== display) || fonts[0] || 'Montserrat';
if (!heading) note('No heading font detected; display font taken from most common text font.');
note(`Fonts seen: ${fonts.slice(0, 4).join(', ') || 'none beyond system fonts'}. Display=${display}, body=${body}. Check each is licensed for your use; the extractor never copies font files.`);
const sizes = [...new Set((T['font-size'] || []).map(([s]) => Math.round(px(s))))].sort((a, b) => a - b);
note(`Font sizes in use: ${sizes.join(', ')}px. The scale in tokens.css is fixed (12/14/15/16/17 plus fluid headings); compare and adjust.`);
const bodySize = (T['font-size'] || [])[0]; if (bodySize && px(bodySize[0]) < 14) note(`Most common text size is ${bodySize[0]}, under 14px: too small for phones.`);

const css = `/* Generated by ibit-sl-handmade-ui-token-extractor from ${data.url || 'a page'}.
   Review token-report.md before use. Values are snapped to the house scales. */
:root {
  --brand-950: ${B[950]}; --brand-900: ${B[900]}; --brand-700: ${B[700]};
  --brand-600: ${B[600]}; --brand-500: ${B[500]}; --brand-200: ${B[200]}; --brand-100: ${B[100]}; --brand-50: ${B[50]};
  --accent-600: ${A[600]}; --accent-500: ${A[500]}; --accent-300: ${A[300]}; --accent-100: ${A[100]};
  --white: #fff;
  --paper: #fff; --paper-2: ${tint(.965)}; --paper-3: ${tint(.92)};
  --line: ${tint(.91)}; --rule: ${tint(.86)}; --line-strong: ${tint(.5, .18)};
  --text: ${tint(.13, .3)}; --text-2: ${tint(.3, .2)}; --text-3: ${tint(.38, .16)};
  --on-brand: ${tint(.97, .5)}; --on-brand-2: ${tint(.78, .4)};
  --ok: #17703f; --ok-bg: #e1f3e8; --warn: #85560a; --warn-bg: #fcefc8; --bad: #ad2a22; --bad-bg: #fbe5e2; --info: ${B[700]}; --info-bg: ${B[100]};
  --font-display: '${display}', system-ui, sans-serif;
  --font-body: '${body}', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --fs-xs: .75rem; --fs-sm: .875rem; --fs-base: .9375rem; --fs-md: 1rem; --fs-lg: 1.0625rem;
  --fs-xl: clamp(1.25rem, 1.1rem + .5vw, 1.5rem); --fs-2xl: clamp(1.5rem, 1.2rem + 1vw, 2rem);
  --fs-3xl: clamp(1.85rem, 1.3rem + 1.7vw, 2.75rem); --fs-display: clamp(2.25rem, 1.2rem + 3.4vw, 4rem);
  --s-1: .25rem; --s-2: .5rem; --s-3: 1rem; --s-4: 1.5rem; --s-5: 2rem; --s-6: 3rem; --s-7: 4rem; --s-8: 6rem; --s-10: 8rem;
  --r-xs: 4px; --r-sm: 8px; --r-md: 14px; --r-lg: 28px; --r-pill: 999px;
  --shadow-float: ${shadow ? shadow : '0 24px 48px -24px rgba(10, 21, 56, .38), 0 2px 8px rgba(10, 21, 56, .06)'};
  --container: 1200px; --container-portal: 1440px; --gutter: clamp(1rem, .4rem + 3vw, 2.5rem); --header-h: 68px; --measure: 66ch; --tap: 44px;
  --ease-out: cubic-bezier(.16, 1, .3, 1); --ease-state: 150ms ease-out; --dur-1: 150ms; --dur-2: 280ms; --dur-3: 450ms;
  color-scheme: light;
}
`;
writeFileSync(outFile, css);
writeFileSync(repFile, `# Token report\n\nSource: ${data.url || 'unknown'} at ${data.viewport || '?'}px\n\n${report.join('\n')}\n\n## Check before use\n- Contrast: text on paper and on brand fills must reach 4.5:1.\n- Status colours (ok, warn, bad) are the house defaults, not extracted.\n- Respect the source site's licence: tokens are facts about a design, but fonts, images and copy are not yours to copy.\n`);
console.log(`wrote ${outFile} and ${repFile}`);
