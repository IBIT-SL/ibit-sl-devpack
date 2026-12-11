---
name: ibit-sl-handmade-ui-portal-shell-kit
license: Apache-2.0
description: "Starter kit for an admin or role-based portal shell: grouped sidebar that collapses to a 72px icon rail (remembered) and becomes a focus-trapped drawer under 900px, sticky top bar, page title, status tabs, tables, sectioned forms with a sticky save bar. Includes a typed React component and a plain HTML demo. Use when building any dashboard, admin area or school, clinic or business portal."
status: ready
---

# Portal shell kit

Part of ibit-sl-devpack by JohnnyDev, IBIT Sierra Leone. Design rules: `ibit-sl-handmade-ui`, `references/08-portal-shell.md`.

## Files
| File | What |
|---|---|
| `templates/PortalShell.tsx` | React + TypeScript component, no router dependency (`renderLink` prop for React Router or Next links) |
| `../handmade-ui/assets/css/portal-shell.css` | Layout and look. Load after `tokens.css`, `base.css`, `buttons.css`; load `phone.css` last |
| `../handmade-ui/assets/react/usePortalCollapse.ts` | Remembered collapse state, if you build your own shell |
| `../handmade-ui/demo/portal.html` | Plain HTML version of the whole shell; copy the markup and script |

## Use (React)
```tsx
<PortalShell
  brand={<><b>S</b><span>School portal</span></>}
  title="Admin"
  groups={[{ title: 'Manage', items: [{ label: 'Dashboard', href: '/', icon: <LayoutDashboard size={20} />, active: true }] }]}
  tools={<button className="btn btn-sm">New student</button>}
>
  <div className="page-title"><h1>Dashboard</h1></div>
</PortalShell>
```
Add `.menu-btn { display: none } @media (max-width: 900px) { .menu-btn { display: inline-flex } }` and the `.scrim` rule from `demo/demo.css` to your stylesheet if you do not copy the demo CSS.

## Behaviour (all implemented)
- Collapse button flips `aria-expanded` and its label; the choice is stored in `localStorage` inside try/catch.
- Collapsed rail shows icons only; labels move to `title` tooltips; group labels become a hairline.
- Under 900 px the rail choice is ignored and the sidebar is an off-canvas drawer: focus moves in on open, Tab is trapped, Escape or the scrim closes it, focus returns to the menu button.
- Skip link, `aria-current="page"` on the active item, 44 px targets.
- Page parts: `.page-title`, `.tabs` with `.tab` and `.count`, `.table-wrap`, `.save-bar`, `.empty`. Examples are in `demo/portal.html`.

## Checked
Component and the other React files in the pack pass `tsc --strict`. The HTML demo was exercised in a browser: drawer opens, rail collapses to 72 px and is remembered, no overflow at 390 px.

## Still yours to add
Real routing, auth, role-based menus, data tables with sort and paging, and loading and error states for your data.
