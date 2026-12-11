# Demo

Static pages that use only `../assets`. No build step. Add `?static=1` to any page to switch motion off (screenshots, tests).

- `index.html`: tokens, type, buttons, status labels, reveal cards, gallery, small-screen notice.
- `dashboard.html`: analytics dashboard with KPI cards, line, bar and donut charts, heat map, tables, light and dark themes (`?theme=dark`). Sample data.
- `showcase.html`: image-led page with display type, collage, bento gallery, split feature, type specimen and masonry. Pictures are SVG illustrations drawn for the demo.
- `portal.html`: collapsible sidebar (72px rail, remembered), drawer under 900px, tabs, table, sticky save bar.

Run from the `handmade-ui` folder with any static server (ES modules need http, not file://):

```
npx serve .          # then open http://localhost:3000/demo/
```

Checked in a browser at 320 to 1440 px: no horizontal overflow, no console errors, tap targets 44px, phone-pass scan clean on the dashboard and showcase pages.
