---
name: ibit-sl-cloudflare-security-test
license: Apache-2.0
description: "Defensive security testing for sites and apps hosted on Cloudflare (Pages, Workers, DNS, WAF, D1, KV, R2). Runs a passive check of headers, TLS redirect, cookies, CORS and cache on a domain the user owns, reviews wrangler config and Worker code for secrets and weak access, reads Cloudflare account settings read-only through the Cloudflare MCP, and writes a prioritised report with fixes. Use when asked to security-test, harden or pre-launch-check a Cloudflare-hosted project. Authorised, non-destructive testing only."
metadata:
  author: "JohnnyDev, Senior Developer, IBIT Sierra Leone"
  organisation: "IBIT"
  version: 0.1.0
  status: draft
---

# IBIT SL Cloudflare security test

Author: **JohnnyDev**, Senior Developer, IBIT Sierra Leone.

Finds weak spots in a Cloudflare-hosted project before an attacker does, then says how to fix each one.

## Rules of engagement (read first, every time)
1. **Authorisation.** Ask the user to confirm the domain or project is theirs or their client's and they are allowed to test it. No confirmation, no tests. Record the confirmation and the date at the top of the report.
2. **Passive and read-only.** Allowed: ordinary page requests, reading headers, reading config and code, read-only Cloudflare MCP calls (list, get, query logs). Not allowed: load or denial-of-service tests, password guessing, brute force, exploiting a found flaw, scanning other people's hosts, writing to the account, deleting anything.
3. **Stay in scope.** Only the hostnames the user listed. Do not follow links to third-party hosts.
4. **Secrets.** If a key, token or password turns up, never print it in full in the report or chat. Name where it is, show the first four characters at most, and tell the user to rotate it.
5. **Dangerous or outward actions** (changing WAF rules, rotating keys, deploying) are proposed, never done, unless the user says to do that exact change.

## Workflow
1. Frame: hostnames, stack (Pages, Workers, which bindings), what is sensitive, what the user already worries about.
2. Passive scan: `node scripts/passive-check.mjs https://example.com [more urls]` (JSON out). Works with Node 18+, makes one to three plain requests per URL.
3. Code and config review (local repo): follow `references/checklist.md` sections A and B. Grep for secrets, check `wrangler.toml` or `wrangler.jsonc`, `_headers`, `_redirects`, Worker auth and CORS.
4. Account review (only if the Cloudflare MCP is connected and the user agrees): read-only list of Workers, D1, KV, R2, Hyperdrive; check public buckets, wide bindings, leftover test Workers. Section C.
5. Deep code audit: hand off to the `security-audit` skill (Cloudflare's own) for a full codebase review, and `security-and-hardening` for input handling and auth fixes.
6. Report: `references/report-template.md`. Findings ranked Critical, High, Medium, Low, each with evidence, impact in one sentence, and a specific fix. End with what was not tested.
7. Re-test the fixes once the user has applied them, and say what is now clean.

## Routing
| Need | Use |
|---|---|
| Full source-code security audit | `security-audit` |
| Fix input validation, auth, sessions, OWASP items | `security-and-hardening` |
| Browser-side proof (console, network, CSP errors) | `browser-testing-with-devtools` |
| Cloudflare product questions | Cloudflare docs search through the Cloudflare MCP |
| Bug found while testing | `superpowers:systematic-debugging` |
| Write the findings up for the team | artifact or docs tools, after the user asks |

## Done means
- [ ] Authorisation recorded
- [ ] Passive scan run on every in-scope URL and output kept
- [ ] Checklist A, B (and C if allowed) walked, each item marked pass, fail or not applicable
- [ ] Every finding has evidence and a fix; no full secret appears anywhere
- [ ] Gaps listed (what could not be tested and why)
- [ ] Fixes re-tested, or the user told how to re-run the scan
