# Dashboards and charts

Code: `assets/css/dashboard.css`, `assets/js/charts.js`. Demo: `demo/dashboard.html` (light and dark, sample data).

## Layout
- 12-column grid (`.dash-grid`) of panels (`.panel`) with `span-3`, `span-4`, `span-6`, `span-8` and so on. Under 1180px most spans go to 6, under 720px everything is full width.
- Read order top to bottom: KPI row (four cards, one of them the goal in brand colour), the main trend chart with a mix chart beside it, breakdown panels, then detail (heat map, table).
- Panels sit on a tonal surface with a 1px line, **no resting shadow**. Only the tooltip floats.
- One accent. Series colours are `--series-1` to `--series-6` (brand blue, teal, accent yellow, violet, orange, slate), ordered so neighbours differ in hue and lightness.

## KPI card
Label, icon chip, value in the display face (`tabular-nums`), a delta chip, and a sparkline. The delta carries an arrow **and** a sign ("▲ 12.4%", "▼ 0.6%"), so meaning never relies on colour. Say what it is compared to ("vs last year").

## Charts (`charts.js`, no dependencies)
```js
import { lineChart, barChart, donutChart, sparkline } from './charts.js';
lineChart(el, { labels, series: [{ name:'Revenue', data }, { name:'Target', data, dashed:true }], height: 300, format });
barChart(el, { labels, series, height: 330, format });
donutChart(el, { data: [{ label, value }], size: 200, center: { value:'$483k', label:'Total' } });
sparkline(el, { data, color: 1 });
```
- Responsive: redraws when the container resizes. Smooth lines, soft area fill, dashed line for a target.
- Hover: crosshair and tooltip for lines, per-bar tooltip, per-segment tooltip. Tooltip follows the pointer and stays inside the chart.
- Accessible: every SVG has `role="img"` and an `aria-label` that states the range and the start and end values. For important charts add a data table next to it.
- Motion: lines draw in over 1.1 s, bars rise with a small stagger, donut segments fade. All skipped under `prefers-reduced-motion` or `<html data-motion="off">`.
- Colours come from CSS variables, so dark mode needs no JavaScript: redraw on theme change (the demo dispatches a `theme-change` event).

## Dark theme
Put `data-theme="dark"` on `<html>` or the page wrapper. `dashboard.css` remaps surface, line, text and series colours; series get lighter so they keep contrast on navy. Test both themes: contrast of muted text and chart axes must reach 4.5:1.

## Rules
- Chart text 12px or more; labels and legends never go below 12px on phones.
- Tables scroll inside their panel on phones rather than breaking the page.
- Toggle groups (`.seg`) reach 44px on touch.
- Sample data in demos is labelled as sample.
- For deeper chart design (choosing the form, colour validation) use a data-visualisation skill if you have one installed.
