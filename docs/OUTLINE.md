# Documentation plan

Goal: a developer finds the pack, understands the look in one minute, and copies working code in five.

## What exists now
- `README.md`: what it is, install (plugin and full pack), contents, screenshots, licence.
- `docs/index.md` and `docs/getting-started.md`: overview, install routes, using the CSS without Claude, running the scans.
- `skills/handmade-ui/references/`: nine short guides, one per part of the design system.
- `skills/handmade-ui/demo/`: a runnable component page and portal page.
- One `SKILL.md` per skill, each with how to run its scripts and what was checked.
- `CHANGELOG.md` (with known gaps), `CONTRIBUTING.md`, `LICENSE`, `NOTICE`, `THIRD-PARTY-CREDITS.md`.

## Planned
1. **Recipes**: restyle an existing app (audit, tokenise, swap, verify); add scroll reveal safely; a collapsible admin sidebar; a phone pass in an afternoon; rebrand the tokens.
2. **Reference pages**: token table, class index, data-attribute index (`data-reveal`, `data-theme`), browser support, accessibility statement.
3. **Case studies**: anonymised write-ups of IBIT client builds, only with the client's written permission.
4. **Assets**: a short screen recording of reveal, collapse and drawer; a contrast report for the default palette.
5. **Roadmap page**: what is untested (see `CHANGELOG.md`) and what comes next.

## Release checklist (v0.1.0)
- [x] Name chosen and checked for clashes
- [x] Licence: Apache-2.0 with a NOTICE file
- [x] No client names, logos, photos or copy in the repo
- [x] Helper skills finished, each tested on a good and a deliberately bad case
- [x] Plugin manifests validate and install from GitHub
- [x] Repo public
- [ ] GitHub topics set
- [ ] v0.1.0 release published (mark as pre-release)
- [ ] Install checked by a second person, and on a fast network (anatomy, engineering and workflow tiers)
