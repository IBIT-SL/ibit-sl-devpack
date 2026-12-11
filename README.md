# IBIT SL devpack

> By JohnnyDev, Senior Developer, IBIT Sierra Leone ([innovatebitech.com](https://innovatebitech.com)). Apache License 2.0.

**One install instead of six.** Most developers add five or six skills before they start a project: design, accessibility, testing, security, planning. This pack installs them together with one command, and adds two skills built by IBIT: a design system that makes AI-written UI look human-made, and a Cloudflare security test.

## What is inside
| Part | What |
|---|---|
| `skills/devpack/` | The pack's own skill: finds the right skill for the task and offers to install what is missing |
| `.claude-plugin/` | Plugin and marketplace manifests, so Claude Code can install the IBIT skills with one command |
| `skills/handmade-ui/` | **IBIT SL handmade UI**: design system with 11 references, copy-ready CSS, a dependency-free chart library, React helpers, self-hosted fonts, and four runnable demo pages (components, dashboard, image-led showcase, portal) |
| `skills/cloudflare-security-test/` | **IBIT SL Cloudflare security test**: authorised, passive checks plus a report template |
| `skills/` (5 more) | Helpers, all with working scripts: token extractor, motion auditor, phone-pass checker, copy humanizer, portal shell kit (React component), small-screen notice |
| `pack/manifest.json` | 56 skills by other authors: design 7, engineering 33, workflow 16. Each with its repo, pinned commit and tier |
| `pack/install.mjs` | The installer |
| `LICENSE`, `NOTICE`, `THIRD-PARTY-CREDITS.md` | Apache-2.0 licence, the author attribution you must keep, and credits for other authors |
| `docs/` | Documentation |

## Install

**Option A: Claude Code plugin** (the IBIT skills only: router, handmade UI, Cloudflare security test, helpers)
```
claude plugin marketplace add IBIT-SL/ibit-sl-devpack
claude plugin install ibit-sl-devpack@ibit-sl-devpack
```

**Option B: full pack** (the IBIT skills plus 56 skills by other authors, installed from their own repositories)
Needs Node 18+ and `tar` (included in Windows 10+, macOS and Linux). From the repo root:

```
node pack/install.mjs              # this pack plus every tier, into ~/.claude/skills
node pack/install.mjs --tier ui    # one tier: ui, engineering or workflow
node pack/install.mjs --list       # show the whole pack
node pack/install.mjs --dry-run    # preview, change nothing
```
Skills you already have are skipped unless you pass `--force`. Large `examples/` folders (over 2 MB, such as the 26 MB one in anatomy) are skipped unless you pass `--with-examples`. Plugins (unslop, superpowers) are printed as `claude plugin` commands for you to run. Every skill by another author is downloaded from its own repository at a pinned commit.

## Use
Ask for the work. The pack skill routes to the right skill, for example: "make this page feel human", "security-test my Cloudflare site", "review this pull request".

The design system works without Claude too. See `skills/handmade-ui/assets/` and `docs/getting-started.md`.

## Screenshots
All from the runnable demos in `skills/handmade-ui/demo/`. Data is sample data; pictures are SVG illustrations drawn for the demo.

**Analytics dashboard**, light and dark, with real charts, KPI cards, a heat map and tables (`dashboard.html`):

![Dashboard, light theme](docs/img/dashboard-light.png)

![Dashboard, dark theme](docs/img/dashboard-dark.png)

**Image-led page** with display type, a collage, bento gallery, type specimen and masonry wall (`showcase.html`):

![Showcase page](docs/img/showcase-desktop.png)

**On phones, and the portal shell**

| Dashboard on a phone | Showcase on a phone | Portal shell | Portal drawer on a phone |
|---|---|---|---|
| ![Dashboard on a phone](docs/img/dashboard-phone-dark.png) | ![Showcase on a phone](docs/img/showcase-phone.png) | ![Portal shell](docs/img/portal-desktop.png) | ![Portal drawer on a phone](docs/img/portal-drawer-phone.png) |

**Component page** (`index.html`):

![Component page](docs/img/demo-desktop.png)

## The look in numbers (handmade UI)
Radii 4 / 8 / 14 / 28 - 8px space rhythm - one floating shadow - easing `cubic-bezier(0.16, 1, 0.3, 1)` - 44px tap targets - two font faces - one accent.

## Status
v0.1.0 draft. Every helper has a script that was run against a good case and a deliberately bad case. The install of anatomy, and of the engineering and workflow tiers, is not yet tested on a fast network. See `CHANGELOG.md`.

## Author
Created and maintained by **JohnnyDev**, Senior Developer, IBIT Sierra Leone (IBIT is a software company).

## Credits
Skills by other authors are listed in `THIRD-PARTY-CREDITS.md`. Fonts used in the source projects (Poppins, Montserrat) are SIL Open Font License. The design values were extracted from IBIT's own client builds.

## Licence
Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). Copyright 2026 JohnnyDev, IBIT Sierra Leone.

You can use, change and share this work, including commercially. If you redistribute it or a derivative:
- keep the NOTICE file and the copyright notices, so the original author stays credited;
- say which files you changed;
- do not use the names "IBIT", "IBIT SL" or "JohnnyDev" to name or promote your version. Pick your own name and say it is based on IBIT SL devpack.

The licence gives no right to claim the work as your own. Skills by other authors that the installer downloads keep their own licences.
