---
name: ibit-sl-handmade-ui-copy-humanizer
license: Apache-2.0
description: "Find and rewrite UI text (buttons, headings, empty states, errors, helper text, marketing lines) that sounds machine-written: filler words, AI cliches, vague buttons, title case, exclamation marks, dash chains, stock adjective lists, placeholder text and unverifiable claims. Scans html, jsx, tsx, vue, svelte, md and json files, then proposes plain rewrites for approval. Use on any interface or site copy before shipping."
status: ready
---

# Copy humanizer

Part of ibit-sl-devpack by JohnnyDev, IBIT Sierra Leone.

## Workflow
1. **Scan.** `node scripts/scan-copy.mjs <file or folder>` gives JSON: file, line, severity, rule, text, hint. It never edits files. Skips `node_modules`, `dist`, `build`, `.next`.
2. **Read in context.** A hit is a prompt to look, not a verdict. A product really can be "robust" in a spec sheet; a quoted customer can say "seamless".
3. **Propose.** Give the user a table: file:line, current text, proposed text, reason. Keep the meaning; change only the words. If the original has a fact, keep it. If it has a claim with no fact behind it, ask for the fact or cut the claim.
4. **Apply** only after the user approves the table, one file at a time, then re-run the scan.

## Rules the scanner checks
| Rule | Severity | Rewrite toward |
|---|---|---|
| `banned-phrase` (see `banned-phrases.txt`) | error | the plain word or the concrete fact |
| `vague-button` (Submit, Click here, Read more) | warn | verb plus object: "Send message", "Save changes" |
| `title-case` | warn | sentence case |
| `exclamation` | warn | full stop |
| `dash-chain` | warn | commas or two sentences |
| `adjective-triplet` | warn | one concrete fact |
| `long-ui-string` | info | split or cut |

## Style to write toward
- Say what happens, to whom, with what result. Concrete nouns, short sentences, one idea each.
- Errors say what failed and the next step, without blame or jokes: "We could not save your changes. Check your connection and try again."
- Empty states say what belongs here and give one action.
- No invented testimonials, numbers or urgency. If a number appears, it has a source and a date.
- Local voice: write the way your readers talk. Do not translate idioms word for word.
- Keep the brand voice if the client gave a sample; otherwise plain and warm.

## Extending
Add a line to `banned-phrases.txt`: `<regex> => <why>`. Test with `tests/bad.html` (must flag) and `tests/good.html` (must stay clean) after every change to the scanner or the list. The `unslop` plugin's copy topic holds more rules; use it for a deeper pass.
