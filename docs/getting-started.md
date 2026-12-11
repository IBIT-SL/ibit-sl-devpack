# Getting started

## Install
Two routes. The plugin gives you the IBIT skills; the installer gives you those plus 56 skills by other authors.

```
claude plugin marketplace add IBIT-SL/ibit-sl-devpack
claude plugin install ibit-sl-devpack@ibit-sl-devpack
```

Full pack, from a clone of the repo:
Needs Node 18+ and `tar` (included in Windows 10+, macOS and Linux).

```
node pack/install.mjs --list       # see what is in the pack
node pack/install.mjs --dry-run    # preview
node pack/install.mjs              # install everything into ~/.claude/skills
node pack/install.mjs --tier ui    # or just one tier: ui, engineering, workflow
```
Skills already installed are skipped unless you add `--force`. Folders named `examples` over 2 MB are left out (add `--with-examples` to keep them). Plugins (unslop, superpowers) are printed as `claude plugin` commands; run them yourself.

## First use
Ask Claude for UI work and say "use ibit-sl-handmade-ui", or "make it feel human". It loads the design rules and sends you to the right skill for audits, accessibility and testing.

## Use the CSS without Claude
```html
<link rel="stylesheet" href="skills/handmade-ui/assets/css/tokens.css">
<link rel="stylesheet" href="skills/handmade-ui/assets/css/base.css">
<link rel="stylesheet" href="skills/handmade-ui/assets/css/buttons.css">
<link rel="stylesheet" href="skills/handmade-ui/assets/css/motion.css">
<link rel="stylesheet" href="skills/handmade-ui/assets/css/rhythm.css">
<link rel="stylesheet" href="skills/handmade-ui/assets/css/phone.css"> <!-- last -->
<script type="module" src="skills/handmade-ui/assets/js/reveal.js"></script>
```
Replace the `--brand-*` and `--accent-*` colours in `tokens.css` with your own.

## Check a Cloudflare site you own
```
node skills/cloudflare-security-test/scripts/passive-check.mjs https://your-site.example
```
Test only sites you are allowed to test. See the skill's rules of engagement.

## Check a page on phones
Open the page at 320, 390 and 768 px wide and paste `skills/phone-pass-checker/scripts/overflow-scan.js` into the browser console.
