#!/usr/bin/env node
// Passive web security check. Ordinary GET requests only (no fuzzing, no brute force, no load).
// Author: JohnnyDev, IBIT Sierra Leone. Run it only against hosts you are authorised to test.
//   node passive-check.mjs https://example.com [https://other.example.com ...]
// Output: JSON array, one result per URL, each with findings: [{ id, severity, detail }].
const urls = process.argv.slice(2);
if (!urls.length) { console.error('usage: node passive-check.mjs <url> [url ...]'); process.exit(2); }

const get = (url, opts = {}) => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'ibit-sl-security-check/0.1 (authorised passive test)', ...opts.headers } });

async function check(raw) {
  const u = new URL(raw);
  const out = { url: raw, findings: [], info: {} };
  const add = (id, severity, detail) => out.findings.push({ id, severity, detail });

  // 1. HTTP -> HTTPS redirect
  if (u.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(u.hostname)) {
    try {
      const r = await get(`http://${u.host}${u.pathname}`);
      const loc = r.headers.get('location') || '';
      if (!(r.status >= 300 && r.status < 400 && loc.startsWith('https://'))) add('no-https-redirect', 'high', `http:// returned ${r.status}${loc ? ' to ' + loc : ''}; expected a redirect to https`);
    } catch (e) { out.info.httpCheck = `not reachable on port 80: ${e.cause?.code || e.message}`; }
  }

  // 2. Main response
  let res;
  try { res = await get(raw); } catch (e) { add('unreachable', 'info', String(e.cause?.code || e.message)); return out; }
  const h = (n) => res.headers.get(n);
  out.info.status = res.status; out.info.cloudflare = !!h('cf-ray'); out.info.cacheStatus = h('cf-cache-status');
  if (!out.info.cloudflare) add('not-behind-cloudflare', 'info', 'no cf-ray header; the host may not be proxied by Cloudflare');

  const hsts = h('strict-transport-security');
  if (u.protocol === 'https:') {
    if (!hsts) add('hsts-missing', 'medium', 'Strict-Transport-Security header absent');
    else { const m = /max-age=(\d+)/i.exec(hsts); if (!m || +m[1] < 15552000) add('hsts-short', 'low', `max-age is ${m ? m[1] : 'missing'}; use at least 15552000`); }
  }
  const csp = h('content-security-policy');
  const cspRO = h('content-security-policy-report-only');
  if (!csp && cspRO) add('csp-report-only', 'low', 'CSP is in report-only mode; fix the console reports, then rename the header to Content-Security-Policy to enforce it');
  else if (!csp) add('csp-missing', 'medium', 'Content-Security-Policy header absent');
  else {
    if (/script-src[^;]*'unsafe-inline'/i.test(csp) || (!/script-src/i.test(csp) && /default-src[^;]*'unsafe-inline'/i.test(csp))) add('csp-unsafe-inline', 'medium', "CSP allows 'unsafe-inline' scripts");
    if (/(script-src|default-src)[^;]*\s\*(\s|;|$)/i.test(csp)) add('csp-wildcard', 'medium', 'CSP allows any origin for scripts');
  }
  if (!/frame-ancestors/i.test(csp || cspRO || '') && !h('x-frame-options')) add('clickjacking', 'medium', 'no frame-ancestors in CSP and no X-Frame-Options');
  if ((h('x-content-type-options') || '').toLowerCase() !== 'nosniff') add('nosniff-missing', 'low', 'X-Content-Type-Options: nosniff absent');
  if (!h('referrer-policy')) add('referrer-policy-missing', 'low', 'Referrer-Policy absent');
  if (!h('permissions-policy')) add('permissions-policy-missing', 'low', 'Permissions-Policy absent');
  const powered = h('x-powered-by'); if (powered) add('x-powered-by', 'low', `X-Powered-By reveals: ${powered}`);
  const server = h('server'); if (server && !/^cloudflare$/i.test(server)) add('server-header', 'low', `Server header reveals: ${server}`);

  // 3. Cookies
  const cookies = res.headers.getSetCookie?.() ?? [];
  for (const c of cookies) {
    const name = c.split('=')[0];
    const miss = [];
    if (u.protocol === 'https:' && !/;\s*secure/i.test(c)) miss.push('Secure');
    if (!/;\s*httponly/i.test(c)) miss.push('HttpOnly');
    if (!/;\s*samesite=/i.test(c)) miss.push('SameSite');
    if (miss.length) add('cookie-flags', /session|auth|token|sid/i.test(name) ? 'high' : 'low', `cookie ${name} lacks ${miss.join(', ')}`);
  }

  // 4. CORS with a hostile-looking origin
  try {
    const r = await get(raw, { headers: { origin: 'https://evil.example' } });
    const aco = r.headers.get('access-control-allow-origin'), acc = r.headers.get('access-control-allow-credentials');
    if (aco === 'https://evil.example' && acc === 'true') add('cors-reflects-origin', 'high', 'arbitrary Origin is reflected with credentials allowed');
    else if (aco === '*' && acc === 'true') add('cors-wildcard-credentials', 'high', 'wildcard origin with credentials');
    else if (aco === '*') add('cors-wildcard', 'low', 'Access-Control-Allow-Origin: * (fine for public data only)');
  } catch { /* ignore */ }

  // 5. Caching of pages that set cookies
  if (cookies.length && out.info.cacheStatus === 'HIT') add('cached-with-cookie', 'high', 'response sets a cookie and was served from cache');

  // 6. Well-known and exposure probes: one GET each, status only
  const probes = ['/.well-known/security.txt', '/.git/HEAD', '/.env', '/wrangler.toml', '/package.json'];
  for (const p of probes) {
    try {
      const r = await get(new URL(p, raw).href);
      const ct = r.headers.get('content-type') || '';
      const body = r.status === 200 ? (await r.text()).slice(0, 200) : '';
      if (p.endsWith('security.txt')) { if (r.status !== 200) add('security-txt-missing', 'low', 'no /.well-known/security.txt'); }
      else if (r.status === 200 && !/text\/html/i.test(ct)) add('exposed-file', 'critical', `${p} is publicly readable (${ct || 'no content-type'})`);
      else if (r.status === 200 && /^(ref:|\w+=|\[|\{)/.test(body.trim())) add('exposed-file', 'critical', `${p} returned content that looks like a real file`);
    } catch { /* ignore */ }
  }
  return out;
}

const results = [];
for (const url of urls) results.push(await check(url));
console.log(JSON.stringify(results, null, 2));
const bad = results.flatMap((r) => r.findings).filter((f) => ['critical', 'high'].includes(f.severity)).length;
process.exitCode = bad ? 1 : 0;
