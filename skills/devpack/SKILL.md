---
name: ibit-sl-devpack
license: Apache-2.0
description: "IBIT SL devpack: one skill that points a developer to the right skill for the job and installs the whole kit in one command. Covers design and front-end (human-made UI system, impeccable, hallmark, accessibility), engineering (security, testing, code review, architecture, git, CI/CD, shipping), and workflow (planning, specs, research, handoff). Includes IBIT's own skills: ibit-sl-handmade-ui and ibit-sl-cloudflare-security-test. Use at the start of any software task when unsure which skill applies, when a skill is missing, or when setting up a new machine."
metadata:
  author: "JohnnyDev, Senior Developer, IBIT Sierra Leone"
  organisation: "IBIT (innovatebitech.com)"
  version: 0.1.0
  status: draft
---

# IBIT SL devpack

By JohnnyDev, Senior Developer, IBIT Sierra Leone. A developer installs this once instead of five or six skills, then asks for the work. This skill finds the right tool.

## What to do
1. Name the task type, then use the matching row below. If that skill is installed, load it. If not, say so once and offer the installer: `node pack/install.mjs --tier <tier>` (add `--dry-run` to preview). The installer is in this skill's folder (`pack/`) when installed with the installer, or in the repo root when installed as a plugin or cloned.
2. Prefer process skills first (plan, spec, debug), then the domain skill.
3. Never copy another author's skill text into an answer or a file. Credits are in `THIRD-PARTY-CREDITS.md`.

## Routing
| Task | Skill | Tier |
|---|---|---|
| UI that must not look AI-made; tokens, motion, phone pass, portal shell | `ibit-sl-handmade-ui` (and its helpers) | ui |
| New site or page direction | `hallmark` | ui |
| Critique, polish, harden an existing interface | `impeccable` | ui |
| Find AI-look patterns in code | `unslop` plugin | ui |
| Components, state, structure | `frontend-ui-engineering` | ui |
| WCAG 2.2 AA audit and fixes | `accessibility-engineering` | ui |
| Real-browser checks, console, network | `browser-testing-with-devtools` | ui |
| Speed, Core Web Vitals | `performance-optimization` | ui |
| Interactive isometric explainer diagrams | `anatomy` | ui |
| Security-test a Cloudflare-hosted site you own | `ibit-sl-cloudflare-security-test` | engineering |
| Full source-code security audit | `security-audit` | engineering |
| Input handling, auth, OWASP, dependencies | `security-and-hardening` | engineering |
| Bug, failing test, regression | `diagnosing-bugs`, `debugging-and-error-recovery`, `superpowers:systematic-debugging` | engineering |
| Build with tests first | `test-driven-development`, `tdd` | engineering |
| Review code or a pull request | `code-review`, `code-review-and-quality` | engineering |
| Clean up code, improve architecture | `code-simplification`, `improve-codebase-architecture`, `codebase-design` | engineering |
| API and module design | `api-and-interface-design`, `domain-modeling` | engineering |
| Git, commits, branches, releases | `git-workflow-and-versioning`, `git-guardrails-claude-code` | engineering |
| CI/CD, pre-commit, shipping, monitoring | `ci-cd-and-automation`, `setup-pre-commit`, `shipping-and-launch`, `observability-and-instrumentation` | engineering |
| Old systems, migrations | `deprecation-and-migration` | engineering |
| Docs and decision records | `documentation-and-adrs` | engineering |
| Specs and tickets from an idea | `spec-driven-development`, `to-spec`, `to-tickets`, `triage` | engineering |
| Implement a spec in small steps | `implement-spec`, `incremental-implementation`, `planning-and-task-breakdown` | engineering |
| Idea is vague; stress-test a plan | `idea-refine`, `interview-me`, `grilling`, `grill-me`, `grill-with-docs` | workflow |
| Brainstorm and plan before building | `superpowers:brainstorming`, `superpowers:writing-plans` | workflow |
| Research with sources | `research`, `source-driven-development` | workflow |
| Hand work to another session | `handoff` | workflow |
| Writing a skill or an AGENTS.md | `writing-for-agents` | workflow |
| Find a skill for something not listed | `find-skills` | workflow |

## Tiers
- **ui**: design and front end. **engineering**: security, testing, architecture, delivery. **workflow**: planning, thinking, process.
- `node pack/install.mjs --list` shows every skill with its source and pinned commit.

## IBIT skills in this pack
`ibit-sl-handmade-ui` (design system), and helpers `ibit-sl-handmade-ui-token-extractor`, `-motion-auditor`, `-phone-pass-checker`, `-copy-humanizer`, `-portal-shell-kit`, `-small-screen-notice`, plus `ibit-sl-cloudflare-security-test`.

## Limits
Never publish, push, deploy or run security tests on a site without the owner's go-ahead. Skills that act outward say so in their own rules; follow them.
