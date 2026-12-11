#!/usr/bin/env node
// Static motion audit for CSS. Reads .css files (or a folder of them) and reports motion problems.
//   node audit-motion.mjs <file-or-folder> [more ...]      JSON report, exit 1 if any error
// Rules checked: house easing, overshoot/bounce curves, duration range, un-gated hidden states,
// reduced-motion coverage, infinite animations, will-change abuse.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const targets = process.argv.slice(2);
if (!targets.length) { console.error('usage: node audit-motion.mjs <css file or folder> ...'); process.exit(2); }
const files = [];
const walk = (p) => { const s = statSync(p); if (s.isDirectory()) readdirSync(p).forEach((e) => { if (e !== 'node_modules' && e !== '.git') walk(join(p, e)); }); else if (extname(p) === '.css') files.push(p); };
targets.forEach(walk);

const findings = [];
const add = (file, line, severity, rule, detail) => findings.push({ file, line, severity, rule, detail });
const HOUSE = /cubic-bezier\(\s*0?\.16\s*,\s*1\s*,\s*0?\.3\s*,\s*1\s*\)|var\(--ease/i;
const toMs = (v, u) => (u === 's' ? parseFloat(v) * 1000 : parseFloat(v));
let sawReduced = false, sawMotion = false, sawHidden = false;

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  if (/@media[^{]*prefers-reduced-motion\s*:\s*reduce/i.test(text)) sawReduced = true;
  // Walk rule by rule, tracking whether we are inside a reduced-motion block.
  let depth = 0, rmDepth = -1, selector = '', gate = '';
  lines.forEach((raw, i) => {
    const l = raw.replace(/\/\*.*?\*\//g, '');
    const n = i + 1;
    if (/@media[^{]*prefers-reduced-motion\s*:\s*reduce/i.test(l)) rmDepth = depth;
    const insideRM = rmDepth >= 0 && depth > rmDepth;
    if (/\{/.test(l) && !/@media|@keyframes|@supports/.test(l)) selector = l.split('{')[0].trim();
    depth += (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length;
    if (rmDepth >= 0 && depth <= rmDepth) rmDepth = -1;

    const tr = /transition(?:-timing-function)?\s*:\s*([^;]+)/i.exec(l), an = /animation(?:-timing-function)?\s*:\s*([^;]+)/i.exec(l);
    const val = (tr || an || [])[1];
    if (val && !insideRM) {
      sawMotion = true;
      if (/^\s*(none|initial|inherit)\s*$/i.test(val) || /0\.?0*1ms/.test(val)) return;
      // easing
      const cb = /cubic-bezier\(([^)]+)\)/i.exec(val);
      if (cb) {
        const [x1, y1, x2, y2] = cb[1].split(',').map(parseFloat);
        if ([y1, y2].some((y) => y > 1.05 || y < -0.05)) add(file, n, 'error', 'bounce-easing', `overshooting curve ${cb[0]}: no bounce or elastic motion`);
      }
      if (/\blinear\b/i.test(val) && !/spin|loader|progress/i.test(selector + val)) add(file, n, 'warn', 'linear-easing', 'linear easing on movement feels mechanical; use var(--ease-out)');
      if (!HOUSE.test(val) && !/\bease(-out|-in-out)?\b|\bcubic-bezier\(\s*0?\.2\s*,\s*0\s*,\s*0\s*,\s*1\s*\)/i.test(val) && /\d(ms|s)\b/.test(val) && !/\bease\b/.test(val)) add(file, n, 'warn', 'off-house-easing', 'no house easing; use var(--ease-out) (cubic-bezier(0.16, 1, 0.3, 1)) or ease-out');
      // duration
      for (const m of val.matchAll(/(\d*\.?\d+)(ms|s)\b/g)) {
        const ms = toMs(m[1], m[2]);
        if (ms > 0 && ms < 100) add(file, n, 'warn', 'too-fast', `${m[0]} is under 100ms; barely visible as movement`);
        if (ms > 1600) add(file, n, 'warn', 'too-slow', `${m[0]} is over 1.6s; slows reading`);
      }
      if (/infinite/i.test(val) && !/spin|loader|skeleton|pulse|shimmer/i.test(val + selector)) add(file, n, 'warn', 'looping-decoration', 'infinite animation; keep loops for loaders only');
    }
    if (/will-change\s*:/i.test(l)) add(file, n, 'info', 'will-change', 'will-change reserves memory; remove unless it fixes measured jank');
    // hidden initial state without a JS gate
    if (/opacity\s*:\s*0\s*[;}]/.test(l) && !insideRM && /\[data-reveal|\.reveal|\.fade|\.animate/i.test(selector)) {
      sawHidden = true;
      if (!/reveal-on|\.js\b|\.has-js|\.is-ready|\.no-js/.test(selector)) add(file, n, 'error', 'ungated-hidden-state', `${selector} starts at opacity 0 with no JS gate; content is invisible without JavaScript`);
    }
  });
}
if (sawMotion && !sawReduced) add('(all files)', 0, 'error', 'no-reduced-motion', 'transitions or animations exist but no @media (prefers-reduced-motion: reduce) block was found');
if (sawHidden && sawReduced) {
  const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
  if (!/reduce\)[^}]*\{[\s\S]*?opacity\s*:\s*1/i.test(all)) add('(all files)', 0, 'warn', 'reduced-motion-reveal', 'hidden reveal states are not forced visible inside the reduced-motion block');
}
const order = { error: 0, warn: 1, info: 2 };
findings.sort((a, b) => order[a.severity] - order[b.severity]);
const summary = findings.reduce((m, f) => ((m[f.severity] = (m[f.severity] || 0) + 1), m), {});
console.log(JSON.stringify({ files: files.length, summary, findings }, null, 2));
process.exitCode = summary.error ? 1 : 0;
