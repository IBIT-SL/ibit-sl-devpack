/* Dependency-free SVG charts in the house style. ES module.
     import { lineChart, barChart, donutChart, sparkline } from './charts.js';
   Every chart: responsive (redraws on resize), hover tooltip, a text summary for screen readers,
   colours from CSS variables (--series-1 ... --series-6, --grid, --muted), draw-in animation
   that is skipped under prefers-reduced-motion. Data is plain arrays. */
const NS = 'http://www.w3.org/2000/svg';
// Motion is skipped for visitors who prefer reduced motion, and when <html data-motion="off"> is set (used for screenshots and tests).
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
const svgEl = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const col = (i) => `var(--series-${(i % 6) + 1})`;
const fmtDefault = (v) => (Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : String(Math.round(v * 10) / 10));
const niceMax = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; };

function mount(container, draw) {
  const run = () => { container.querySelectorAll('svg,.chart-tip').forEach((n) => n.remove()); draw(Math.max(container.clientWidth, 160)); };
  run();
  if ('ResizeObserver' in window) { let w = container.clientWidth, t; new ResizeObserver(() => { if (Math.abs(container.clientWidth - w) < 2) return; w = container.clientWidth; clearTimeout(t); t = setTimeout(run, 80); }).observe(container); }
}
function tipFor(container) { const t = document.createElement('div'); t.className = 'chart-tip'; t.hidden = true; container.appendChild(t); return t; }
function frame(container, w, h, label) { const s = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: 'img', 'aria-label': label }); container.appendChild(s); return s; }
function animateDraw(path) { if (reduce()) return; const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len; path.getBoundingClientRect(); path.style.transition = 'stroke-dashoffset 1100ms cubic-bezier(.16,1,.3,1)'; path.style.strokeDashoffset = 0; }

export function lineChart(container, { labels, series, height = 260, area = true, format = fmtDefault, smooth = true, yTicks = 4 }) {
  mount(container, (w) => {
    const h = height, m = { t: 12, r: 12, b: 28, l: 44 }, iw = w - m.l - m.r, ih = h - m.t - m.b;
    const max = niceMax(Math.max(...series.flatMap((s) => s.data))), n = labels.length;
    const x = (i) => m.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw), y = (v) => m.t + ih - (v / max) * ih;
    const summary = series.map((s) => `${s.name}: from ${format(s.data[0])} to ${format(s.data[n - 1])}`).join('; ');
    const svg = frame(container, w, h, `Line chart, ${labels[0]} to ${labels[n - 1]}. ${summary}.`);
    const defs = svgEl('defs', {}, svg);
    series.forEach((s, i) => { const g = svgEl('linearGradient', { id: `lg-${container.id || 'c'}-${i}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); svgEl('stop', { offset: '0%', 'stop-color': col(i), 'stop-opacity': 0.32 }, g); svgEl('stop', { offset: '100%', 'stop-color': col(i), 'stop-opacity': 0 }, g); });
    for (let t = 0; t <= yTicks; t++) { const v = (max / yTicks) * t, yy = y(v); svgEl('line', { x1: m.l, x2: w - m.r, y1: yy, y2: yy, class: 'chart-grid' }, svg); svgEl('text', { x: m.l - 8, y: yy + 4, 'text-anchor': 'end', class: 'chart-axis' }, svg).textContent = format(v); }
    const step = Math.ceil(n / Math.max(2, Math.floor(iw / 56)));
    labels.forEach((l, i) => { if (i % step === 0 || i === n - 1) svgEl('text', { x: x(i), y: h - 8, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', class: 'chart-axis' }, svg).textContent = l; });
    const path = (data) => { const pts = data.map((v, i) => [x(i), y(v)]); if (!smooth || n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' '); let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6}, ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6}, ${p2[0]} ${p2[1]}`; } return d; };
    series.forEach((s, i) => {
      const d = path(s.data);
      if (area && !s.dashed) svgEl('path', { d: `${d} L${x(n - 1)} ${y(0)} L${x(0)} ${y(0)} Z`, fill: `url(#lg-${container.id || 'c'}-${i})`, class: 'chart-area' }, svg);
      const p = svgEl('path', { d, class: 'chart-line' + (s.dashed ? ' is-dashed' : ''), stroke: col(i), fill: 'none' }, svg); if (!s.dashed) animateDraw(p);
    });
    const cross = svgEl('line', { y1: m.t, y2: m.t + ih, class: 'chart-cross', opacity: 0 }, svg);
    const dots = series.map((s, i) => svgEl('circle', { r: 5, fill: col(i), class: 'chart-dot', opacity: 0 }, svg));
    const tip = tipFor(container);
    const move = (e) => { const r = svg.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * w; const i = Math.max(0, Math.min(n - 1, Math.round(((px - m.l) / iw) * (n - 1)))); cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('opacity', 1); dots.forEach((d, k) => { d.setAttribute('cx', x(i)); d.setAttribute('cy', y(series[k].data[i])); d.setAttribute('opacity', 1); }); tip.innerHTML = `<b>${labels[i]}</b>` + series.map((s, k) => `<span><i style="background:${col(k)}"></i>${s.name} <strong>${format(s.data[i])}</strong></span>`).join(''); tip.hidden = false; const tx = (x(i) / w) * r.width; tip.style.left = Math.min(Math.max(tx + 12, 4), r.width - tip.offsetWidth - 4) + 'px'; tip.style.top = '8px'; };
    const leave = () => { cross.setAttribute('opacity', 0); dots.forEach((d) => d.setAttribute('opacity', 0)); tip.hidden = true; };
    svg.addEventListener('pointermove', move); svg.addEventListener('pointerleave', leave);
  });
}

export function barChart(container, { labels, series, height = 260, format = fmtDefault, horizontal = false }) {
  mount(container, (w) => {
    const h = height, m = { t: 12, r: 12, b: 28, l: 44 }, iw = w - m.l - m.r, ih = h - m.t - m.b, n = labels.length, k = series.length;
    const max = niceMax(Math.max(...series.flatMap((s) => s.data)));
    const svg = frame(container, w, h, `Bar chart. ` + labels.map((l, i) => `${l}: ` + series.map((s) => `${s.name} ${format(s.data[i])}`).join(', ')).join('; ') + '.');
    for (let t = 0; t <= 4; t++) { const v = (max / 4) * t, yy = m.t + ih - (v / max) * ih; svgEl('line', { x1: m.l, x2: w - m.r, y1: yy, y2: yy, class: 'chart-grid' }, svg); svgEl('text', { x: m.l - 8, y: yy + 4, 'text-anchor': 'end', class: 'chart-axis' }, svg).textContent = format(v); }
    const band = iw / n, bw = Math.min(34, (band * 0.62) / k), gap = 4, tip = tipFor(container);
    labels.forEach((l, i) => {
      const gx = m.l + band * i + (band - (bw * k + gap * (k - 1))) / 2;
      svgEl('text', { x: m.l + band * i + band / 2, y: h - 8, 'text-anchor': 'middle', class: 'chart-axis' }, svg).textContent = l;
      series.forEach((s, j) => {
        const bh = Math.max(2, (s.data[i] / max) * ih), bx = gx + j * (bw + gap), by = m.t + ih - bh, r = Math.min(8, bw / 2);
        const b = svgEl('path', { d: `M${bx} ${by + bh} V${by + r} Q${bx} ${by} ${bx + r} ${by} H${bx + bw - r} Q${bx + bw} ${by} ${bx + bw} ${by + r} V${by + bh} Z`, fill: col(j), class: 'chart-bar' }, svg);
        if (!reduce()) { b.style.transformOrigin = `${bx + bw / 2}px ${m.t + ih}px`; b.style.transform = 'scaleY(0)'; b.getBoundingClientRect(); b.style.transition = `transform 800ms cubic-bezier(.16,1,.3,1) ${i * 45}ms`; b.style.transform = 'scaleY(1)'; }
        b.addEventListener('pointerenter', () => { tip.innerHTML = `<b>${l}</b><span><i style="background:${col(j)}"></i>${s.name} <strong>${format(s.data[i])}</strong></span>`; tip.hidden = false; const r2 = svg.getBoundingClientRect(); tip.style.left = Math.min(((bx + bw / 2) / w) * r2.width + 10, r2.width - tip.offsetWidth - 4) + 'px'; tip.style.top = Math.max(0, ((by - 6) / h) * r2.height - 40) + 'px'; });
        b.addEventListener('pointerleave', () => { tip.hidden = true; });
      });
    });
  });
}

export function donutChart(container, { data, size = 200, thickness = 26, center, format = fmtDefault }) {
  const total = data.reduce((a, d) => a + d.value, 0), r = (size - thickness) / 2, c = 2 * Math.PI * r;
  container.querySelectorAll('svg,.chart-tip').forEach((n) => n.remove());
  const svg = frame(container, size, size, 'Donut chart. ' + data.map((d) => `${d.label} ${Math.round((d.value / total) * 100)} percent`).join(', ') + '.');
  svgEl('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', class: 'chart-track', 'stroke-width': thickness }, svg);
  const tip = tipFor(container); let off = 0;
  data.forEach((d, i) => {
    const len = (d.value / total) * c, gap = data.length > 1 ? 3 : 0;
    const seg = svgEl('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: col(i), 'stroke-width': thickness, 'stroke-dasharray': `${Math.max(0, len - gap)} ${c - Math.max(0, len - gap)}`, 'stroke-dashoffset': -off, transform: `rotate(-90 ${size / 2} ${size / 2})`, 'stroke-linecap': 'butt', class: 'chart-seg' }, svg);
    if (!reduce()) { seg.style.opacity = 0; seg.getBoundingClientRect(); seg.style.transition = `opacity 700ms ease-out ${i * 120}ms`; seg.style.opacity = 1; }
    seg.addEventListener('pointerenter', () => { tip.innerHTML = `<b>${d.label}</b><span><i style="background:${col(i)}"></i>${format(d.value)} <strong>${Math.round((d.value / total) * 100)}%</strong></span>`; tip.hidden = false; tip.style.left = size / 2 - tip.offsetWidth / 2 + 'px'; tip.style.top = '-6px'; });
    seg.addEventListener('pointerleave', () => { tip.hidden = true; });
    off += len;
  });
  if (center) { const t = svgEl('text', { x: size / 2, y: size / 2 - 2, 'text-anchor': 'middle', class: 'chart-center' }, svg); t.textContent = center.value; const s = svgEl('text', { x: size / 2, y: size / 2 + 20, 'text-anchor': 'middle', class: 'chart-center-sub' }, svg); s.textContent = center.label; }
}

export function sparkline(container, { data, height = 36, color = 1 }) {
  mount(container, (w) => {
    const h = height, max = Math.max(...data), min = Math.min(...data), n = data.length, p = 2;
    const x = (i) => p + (i / (n - 1)) * (w - p * 2), y = (v) => p + (h - p * 2) - ((v - min) / (max - min || 1)) * (h - p * 2);
    const svg = frame(container, w, h, `Trend from ${fmtDefault(data[0])} to ${fmtDefault(data[n - 1])}.`);
    const d = data.map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join(' ');
    const id = 'sp-' + Math.random().toString(36).slice(2, 7); const defs = svgEl('defs', {}, svg); const g = svgEl('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': col(color - 1), 'stop-opacity': 0.3 }, g); svgEl('stop', { offset: '100%', 'stop-color': col(color - 1), 'stop-opacity': 0 }, g);
    svgEl('path', { d: `${d} L${x(n - 1)} ${h} L${x(0)} ${h} Z`, fill: `url(#${id})` }, svg);
    animateDraw(svgEl('path', { d, class: 'chart-line', stroke: col(color - 1), fill: 'none', 'stroke-width': 2 }, svg));
  });
}
