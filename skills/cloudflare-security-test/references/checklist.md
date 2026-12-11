# Cloudflare security checklist

Mark each item pass, fail or n/a, with the evidence.

## A. Edge and response (passive scan covers most)
- [ ] HTTP redirects to HTTPS (301/308); HSTS present, `max-age` at least 15552000, ideally `includeSubDomains`
- [ ] Cloudflare SSL/TLS mode is Full (strict), not Flexible or Off; Always Use HTTPS on; minimum TLS 1.2
- [ ] `Content-Security-Policy` present, no blanket `unsafe-inline` or `*` for scripts
- [ ] `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`; clickjacking guard via CSP `frame-ancestors` or `X-Frame-Options`
- [ ] No `Server` or `X-Powered-By` detail leak; no stack traces on error pages (try a 404 and a malformed path)
- [ ] Cookies: `Secure`, `HttpOnly`, `SameSite` set on session cookies
- [ ] CORS: no `Access-Control-Allow-Origin: *` together with credentials; origins allow-listed
- [ ] Caching: authenticated or personal pages not cached (`Cache-Control: private/no-store`, `cf-cache-status` is not HIT on them)
- [ ] `/.well-known/security.txt` exists with a contact
- [ ] No exposed `.git`, `.env`, backups, source maps with secrets, admin panels or debug routes

## B. Code and config (local repo)
- [ ] No secrets in the repo, `wrangler` vars, `_worker.js`, front-end bundles or git history; secrets use `wrangler secret` or dashboard secrets
- [ ] `.dev.vars` and `.env*` in `.gitignore`
- [ ] Every Worker/Pages Function route that changes data checks auth; not just hidden in the UI
- [ ] Input validated server-side; D1 queries use bound parameters, never string concatenation
- [ ] Public R2 buckets and KV are intended to be public; signed URLs or a Worker gate private files
- [ ] CORS and CSRF handled in Worker code; `Origin` checked for state-changing requests
- [ ] Rate limiting or Turnstile on login, signup, contact and password-reset routes
- [ ] File uploads: type and size limits, random names, no execution
- [ ] Dependencies audited (`npm audit`); lockfile committed
- [ ] Error handling returns generic messages; details go to logs only
- [ ] `compatibility_date` recent; no unused bindings

## C. Account (read-only, only with consent and the Cloudflare MCP)
- [ ] 2FA on all members; least-privilege roles; API tokens scoped, not the Global Key
- [ ] WAF managed rules on; custom rules for admin paths; bot protection where it fits
- [ ] DNSSEC on; no dangling DNS records pointing to removed services; no origin IP exposed through DNS or email
- [ ] Origin only reachable from Cloudflare (authenticated origin pulls or tunnel)
- [ ] Old test Workers, D1 databases, KV namespaces and R2 buckets removed
- [ ] Logs and alerts on for auth failures and traffic spikes
