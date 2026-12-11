#!/usr/bin/env node
// IBIT SL devpack: pack installer.
// Installs this skill, its helper skills, and pinned copies of the upstream skills listed in manifest.json.
// Each upstream skill is fetched from its own repository at a pinned commit, so its licence and author stay intact.
//
//   node pack/install.mjs                         install everything into ~/.claude/skills
//   node pack/install.mjs --tier ui               only the design tier (ui | engineering | workflow, comma separated)
//   node pack/install.mjs --target ./out          install somewhere else
//   node pack/install.mjs --dry-run               show what would happen
//   node pack/install.mjs --force                 overwrite skills that already exist
//   node pack/install.mjs --with-examples        keep big examples/ folders (skipped by default when over 2 MB)
//   node pack/install.mjs --list                  list the pack and exit
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const val = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const manifest = JSON.parse(readFileSync(join(here, 'manifest.json'), 'utf8'));
const tiers = (val('tier') ?? Object.keys(manifest.tiers).join(',')).split(',').map((t) => t.trim());
const target = resolve(val('target') ?? join(homedir(), '.claude', 'skills'));
const dry = flag('dry-run'), force = flag('force');
const picked = manifest.skills.filter((s) => tiers.includes(s.tier));

if (flag('list')) {
  for (const t of Object.keys(manifest.tiers)) {
    console.log(`\n${t}: ${manifest.tiers[t]}`);
    manifest.skills.filter((s) => s.tier === t).forEach((s) => console.log(`  ${s.name}  (${s.repo}@${s.commit.slice(0, 7)})`));
  }
  console.log('\nPlugins (install with the claude CLI):');
  manifest.plugins.forEach((p) => console.log(`  ${p.name}: claude plugin marketplace add ${p.marketplace} && claude plugin install ${p.install}`));
  process.exit(0);
}

const frontName = (file) => /^name:\s*["']?([^"'\n]+)/m.exec(readFileSync(file, 'utf8'))?.[1]?.trim();
function findSkillDir(base, name) {
  const stack = [base];
  while (stack.length) {
    const d = stack.pop();
    for (const e of readdirSync(d)) {
      if (e === '.git' || e === 'node_modules') continue;
      const p = join(d, e);
      if (statSync(p).isDirectory()) stack.push(p);
      else if (e === 'SKILL.md' && frontName(p) === name) return d;
    }
  }
  return null;
}
const dirSize = (d) => readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? dirSize(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
// Skip a top-level "examples" folder bigger than 2 MB (demo media, not needed to run a skill). --with-examples keeps it.
function bigExamples(from) {
  const ex = join(from, 'examples');
  return !flag('with-examples') && existsSync(ex) && statSync(ex).isDirectory() && dirSize(ex) > 2_000_000 ? ex : null;
}
function put(from, name) {
  const to = join(target, name);
  if (existsSync(to) && !force) { console.log(`  skip   ${name} (exists; use --force)`); return false; }
  if (dry) { console.log(`  would  ${name}`); return true; }
  rmSync(to, { recursive: true, force: true });
  const skip = bigExamples(from);
  cpSync(from, to, { recursive: true, filter: (s) => s !== skip && !/[\\/](\.git|node_modules)([\\/]|$)/.test(s) });
  console.log(`  ok     ${name}${skip ? ' (skipped large examples/)' : ''}`);
  return true;
}

if (!dry) mkdirSync(target, { recursive: true });
console.log(`Target: ${target}\nTiers: ${tiers.join(', ')}\n`);

// 1. This pack's own skills (router plus helpers). The router also gets pack/, NOTICE, THIRD-PARTY-CREDITS.md and LICENSE beside it,
//    so the installed copy can still run the installer and show credits.
console.log('IBIT SL devpack');
{
  const helpers = join(root, 'skills');
  for (const h of readdirSync(helpers)) {
    const f = join(helpers, h, 'SKILL.md'); if (!existsSync(f)) continue;
    const name = frontName(f) || h;
    const ok = put(join(helpers, h), name);
    if (ok && name === 'ibit-sl-devpack' && !dry) for (const extra of ['pack', 'NOTICE', 'THIRD-PARTY-CREDITS.md', 'LICENSE']) cpSync(join(root, extra), join(target, name, extra), { recursive: true });
  }
}

// 2. Upstream skills, grouped by repo so each repo is fetched once
const byRepo = Object.groupBy ? Object.groupBy(picked, (s) => s.repo) : picked.reduce((m, s) => ((m[s.repo] ||= []).push(s), m), {});
const failed = [];
for (const [repo, list] of Object.entries(byRepo)) {
  console.log(`\n${repo}`);
  if (dry) { list.forEach((s) => console.log(`  would  ${s.name}`)); continue; }
  const tmp = mkdtempSync(join(tmpdir(), 'ibit-sl-'));
  try {
    // One download per repo: a tarball of the pinned commit (GitHub codeload). No git history, one request.
    const commit = list[0].commit;
    const grab = async (ref) => {
      let last;
      for (let i = 1; i <= 3; i++) {   // slow links drop long downloads: retry up to 3 times
        try {
          const r = await fetch(`https://codeload.github.com/${repo}/tar.gz/${ref}`, { signal: AbortSignal.timeout(900000) });
          if (!r.ok) throw new Error(`HTTP ${r.status} for ${ref}`);
          return Buffer.from(await r.arrayBuffer());
        } catch (e) { last = e; if (/HTTP 404/.test(e.message)) break; console.log(`  retry  ${repo} (${i}/3): ${e.message}`); }
      }
      throw last;
    };
    let buf;
    try { buf = await grab(commit); } catch { buf = await grab('HEAD'); console.log('  note   pinned commit unavailable, used default branch'); }
    const tgz = join(tmp, 'src.tar.gz'), src = join(tmp, 'src');
    writeFileSync(tgz, buf); mkdirSync(src);
    execFileSync('tar', ['-xzf', 'src.tar.gz', '-C', 'src', '--strip-components=1'], { cwd: tmp, stdio: 'pipe', timeout: 120000 }); // relative paths: GNU tar reads "C:..." as a remote host
    for (const s of list) {
      let dir = s.path !== 'auto' ? join(src, s.path) : null;
      if (!dir || !existsSync(join(dir, 'SKILL.md'))) dir = findSkillDir(src, s.name);
      if (!dir) { console.log(`  FAIL   ${s.name}: SKILL.md not found`); failed.push(s.name); continue; }
      put(dir, s.name);
    }
  } catch (e) { console.log(`  FAIL   ${repo}: ${String(e.message).split('\n')[0]}`); list.forEach((s) => failed.push(s.name)); }
  finally { rmSync(tmp, { recursive: true, force: true }); }
}

console.log('\nPlugins are not skills; install them with the claude CLI if you want them:');
manifest.plugins.filter((p) => tiers.includes(p.tier)).forEach((p) => console.log(`  claude plugin marketplace add ${p.marketplace}\n  claude plugin install ${p.install}   # ${p.note}`));
console.log(failed.length ? `\nDone with ${failed.length} failure(s): ${failed.join(', ')}` : '\nDone.');
process.exit(failed.length ? 1 : 0);
