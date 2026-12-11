#!/usr/bin/env node
// Scan UI text for machine-sounding copy. Reads html/jsx/tsx/vue/svelte/md/json files.
//   node scan-copy.mjs <file-or-folder> [...]       JSON report; exit 1 when any "error" found
// It extracts visible strings, checks them against banned-phrases.txt and a set of style rules, and lists each hit
// with file:line and a suggestion. It never edits files.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const targets = process.argv.slice(2);
if (!targets.length) { console.error('usage: node scan-copy.mjs <file or folder> ...'); process.exit(2); }
const EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.md', '.mdx', '.json']);
const files = [];
const walk = (p) => { const s = statSync(p); if (s.isDirectory()) readdirSync(p).forEach((e) => { if (!['node_modules', '.git', 'dist', 'build', '.next'].includes(e)) walk(join(p, e)); }); else if (EXT.has(extname(p))) files.push(p); };
targets.forEach(walk);

const banned = readFileSync(join(here, '..', 'banned-phrases.txt'), 'utf8').split('\n')
  .filter((l) => l.trim() && !l.startsWith('#')).map((l) => { const [re, why] = l.split(/\s*=>\s*/); return { re: new RegExp(re, 'i'), why }; });

// Pull out text a person would read: tag text, common text attributes, JSX string props, JSON string values.
function strings(file, text) {
  const out = [];
  const lines = text.split('\n');
  const isJson = extname(file) === '.json';
  lines.forEach((line, i) => {
    const n = i + 1;
    if (isJson) { for (const m of line.matchAll(/:\s*"((?:[^"\\]|\\.)+)"/g)) out.push([n, m[1], 'string']); return; }
    if (/^\s*(import|export .* from|\/\/|\/\*|\*)/.test(line)) return;
    for (const m of line.matchAll(/>([^<>{}\n]{3,})</g)) out.push([n, m[1].trim(), 'text']);
    for (const m of line.matchAll(/\b(?:alt|title|placeholder|aria-label|label|content)=["']([^"']{3,})["']/g)) out.push([n, m[1], 'attr']);
    if (/\.(md|mdx)$/.test(file)) { const t = line.replace(/^#+\s*|^[-*]\s+|`[^`]*`/g, '').trim(); if (t.length > 3 && !/^(```|---)/.test(t)) out.push([n, t, 'md']); }
    for (const m of line.matchAll(/(?:<(?:button|a|h[1-6]|label|p|li|span)[^>]*>)\s*([^<{]{3,})/g)) out.push([n, m[1].trim(), 'text']);
  });
  return out;
}

const findings = [];
const add = (file, line, severity, rule, text, hint) => findings.push({ file, line, severity, rule, text: text.slice(0, 90), hint });
const BUTTON_WORDS = /^(submit|ok|click here|learn more|read more|more|go|continue|next|yes|no)$/i;

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const seen = new Set();
  // button text separately, for verb and case checks
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/<button[^>]*>\s*([^<{]{2,40}?)\s*</gi)) {
      const t = m[1].trim();
      if (/^submit$/i.test(t)) add(file, i + 1, 'warn', 'vague-button', t, 'say what happens: "Send message", "Save changes"');
      if (/^(click here|read more|learn more)$/i.test(t)) add(file, i + 1, 'warn', 'vague-button', t, 'name the destination or the action');
      if (/^([A-Z][a-z]+ ){2,}[A-Z][a-z]+$/.test(t)) add(file, i + 1, 'warn', 'title-case', t, 'use sentence case');
    }
  });
  for (const [line, s, kind] of strings(file, text)) {
    const key = line + '|' + s; if (seen.has(key)) continue; seen.add(key);
    if (/^[\s\W\d_]+$/.test(s) || /^https?:|^[\w.-]+\.(css|js|png|svg|jpg|webp)$/.test(s) || /^[\w-]+$/.test(s) && kind !== 'text') continue;
    for (const b of banned) if (b.re.test(s)) add(file, line, 'error', 'banned-phrase', s, b.why);
    if (/!{2,}|!\s*$/.test(s) && s.length > 12) add(file, line, 'warn', 'exclamation', s, 'drop the exclamation mark unless it is a real celebration');
    if (/—|–/.test(s) && (s.match(/—|–/g) || []).length >= 2) add(file, line, 'warn', 'dash-chain', s, 'two or more dashes in one line reads as machine style; use commas or full stops');
    if (/^[A-Z][a-z]+( [A-Z][a-z]+){3,}$/.test(s) && kind !== 'md') add(file, line, 'warn', 'title-case', s, 'use sentence case');
    if (s.length > 140 && !/\.(md|mdx)$/.test(file)) add(file, line, 'info', 'long-ui-string', s, 'UI strings over about 140 characters are usually two sentences; split or cut');
    if (/\b(\w+), (\w+),? and (\w+)\b/.test(s) && /\b(fast|secure|reliable|scalable|simple|powerful|flexible|modern|innovative)\b.*\b(fast|secure|reliable|scalable|simple|powerful|flexible|modern|innovative)\b/i.test(s)) add(file, line, 'warn', 'adjective-triplet', s, 'three stock adjectives in a row say nothing; give one concrete fact');
  }
}
const uniq = new Map(); findings.forEach((f) => uniq.set([f.file, f.line, f.rule, f.hint].join('|'), f));
findings.length = 0; findings.push(...uniq.values());
const order = { error: 0, warn: 1, info: 2 };
findings.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
const summary = findings.reduce((m, f) => ((m[f.severity] = (m[f.severity] || 0) + 1), m), {});
console.log(JSON.stringify({ files: files.length, summary, findings }, null, 2));
process.exitCode = summary.error ? 1 : 0;
