/* ============================================================
   InvestIQ — Chart components (dependency-free SVG)
   Every chart: one y-axis, recessive grid, thin marks,
   hover tooltip, and a redraw on theme change.
   ============================================================ */

const NS = "http://www.w3.org/2000/svg";
const el = (name, attrs = {}) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
};

const cssVar = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const SERIES = (i) => cssVar(`--series-${((i - 1) % 5) + 1}`);

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Registry so every chart can be rebuilt when the theme flips */
const registry = [];
export function redrawAll() {
  registry.forEach((fn) => fn());
}

function mount(container, build) {
  const render = () => {
    container.innerHTML = "";
    build(container);
  };
  render();
  registry.push(render);
  return render;
}

/* ---------- shared tooltip ---------- */
function makeTip(box) {
  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.setAttribute("role", "status");
  box.appendChild(tip);
  return {
    show(x, y, html) {
      tip.innerHTML = html;
      tip.classList.add("show");
      const w = tip.offsetWidth, h = tip.offsetHeight;
      const bw = box.clientWidth;
      let left = x - w / 2;
      left = Math.max(4, Math.min(left, bw - w - 4));
      tip.style.left = left + "px";
      tip.style.top = Math.max(4, y - h - 12) + "px";
    },
    hide() { tip.classList.remove("show"); },
  };
}

function niceBounds(values, { zeroBase = false } = {}) {
  let min = Math.min(...values), max = Math.max(...values);
  if (zeroBase) min = Math.min(0, min);
  if (min === max) { max = max || 1; min = 0; }
  const pad = (max - min) * 0.12;
  return { min: zeroBase ? min : min - pad, max: max + pad };
}

/* ============================================================
   Line / area chart
   ============================================================ */
export function lineChart(container, opts) {
  const {
    data, height = 260, valueFormat = (v) => v,
    seriesIndex = 1, area = true, animate = true,
    yTicks = 4, label = "Value", zeroBase = false,
  } = opts;

  return mount(container, (box) => {
    const W = box.clientWidth || 600;
    const H = height;
    const m = { t: 14, r: 16, b: 26, l: 52 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const color = SERIES(seriesIndex);

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`, width: "100%", height: H,
      role: "img", "aria-label": `${label} over ${data.length} periods`,
    });

    const vals = data.map((d) => d.value);
    const { min, max } = niceBounds(vals, { zeroBase });
    const X = (i) => m.l + (iw * i) / Math.max(1, data.length - 1);
    const Y = (v) => m.t + ih - ((v - min) / (max - min)) * ih;

    /* grid + y labels */
    for (let i = 0; i <= yTicks; i++) {
      const v = min + ((max - min) * i) / yTicks;
      const y = Y(v);
      svg.appendChild(el("line", {
        x1: m.l, x2: W - m.r, y1: y, y2: y,
        stroke: cssVar("--grid"), "stroke-width": 1,
      }));
      const t = el("text", {
        x: m.l - 10, y: y + 4, "text-anchor": "end",
        fill: cssVar("--text-3"), "font-size": 11, "font-family": "inherit",
      });
      t.textContent = valueFormat(v);
      svg.appendChild(t);
    }

    /* x labels — thin them out on narrow screens */
    const every = Math.ceil(data.length / (W < 420 ? 4 : 7));
    data.forEach((d, i) => {
      if (i % every !== 0 && i !== data.length - 1) return;
      const t = el("text", {
        x: X(i), y: H - 6, "text-anchor": "middle",
        fill: cssVar("--text-3"), "font-size": 11, "font-family": "inherit",
      });
      t.textContent = d.label;
      svg.appendChild(t);
    });

    const linePath = data.map((d, i) => `${i ? "L" : "M"}${X(i)},${Y(d.value)}`).join(" ");

    if (area) {
      const gid = "grad-" + Math.random().toString(36).slice(2, 8);
      const defs = el("defs");
      const lg = el("linearGradient", { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 });
      lg.appendChild(el("stop", { offset: "0%", "stop-color": color, "stop-opacity": 0.26 }));
      lg.appendChild(el("stop", { offset: "100%", "stop-color": color, "stop-opacity": 0 }));
      defs.appendChild(lg);
      svg.appendChild(defs);
      svg.appendChild(el("path", {
        d: `${linePath} L${X(data.length - 1)},${m.t + ih} L${m.l},${m.t + ih} Z`,
        fill: `url(#${gid})`,
      }));
    }

    const path = el("path", {
      d: linePath, fill: "none", stroke: color, "stroke-width": 2,
      "stroke-linecap": "round", "stroke-linejoin": "round",
    });
    svg.appendChild(path);

    if (animate && !prefersReduced()) {
      const len = path.getTotalLength ? 2400 : 0;
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.style.transition = "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)";
      setTimeout(() => { path.style.strokeDashoffset = 0; }, 20);
    }

    /* hover layer: crosshair + marker + tooltip */
    const tip = makeTip(box);
    const cross = el("line", {
      y1: m.t, y2: m.t + ih, stroke: cssVar("--axis"),
      "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0,
    });
    const dot = el("circle", {
      r: 5, fill: color, stroke: cssVar("--surface"), "stroke-width": 2, opacity: 0,
    });
    svg.appendChild(cross);
    svg.appendChild(dot);

    const hit = el("rect", {
      x: m.l, y: m.t, width: iw, height: ih, fill: "transparent",
      style: "cursor:crosshair",
    });
    svg.appendChild(hit);

    const scale = () => (box.clientWidth || W) / W;
    const at = (i) => {
      const d = data[i], s = scale();
      cross.setAttribute("x1", X(i)); cross.setAttribute("x2", X(i));
      cross.setAttribute("opacity", 1);
      dot.setAttribute("cx", X(i)); dot.setAttribute("cy", Y(d.value));
      dot.setAttribute("opacity", 1);
      tip.show(X(i) * s, Y(d.value) * s,
        `<span class="tip-title">${d.label}</span><br><span class="tip-val">${label}: ${valueFormat(d.value)}</span>`);
    };
    const leave = () => {
      cross.setAttribute("opacity", 0); dot.setAttribute("opacity", 0); tip.hide();
    };
    hit.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      const px = (e.clientX - r.left) / scale();
      const i = Math.round(((px - m.l) / iw) * (data.length - 1));
      at(Math.max(0, Math.min(data.length - 1, i)));
    });
    hit.addEventListener("pointerleave", leave);

    box.appendChild(svg);
  });
}

/* ============================================================
   Bar chart (vertical)
   ============================================================ */
export function barChart(container, opts) {
  const {
    data, height = 250, valueFormat = (v) => v, seriesIndex = 1,
    label = "Value", yTicks = 4, colorBySeries = false,
  } = opts;

  return mount(container, (box) => {
    const W = box.clientWidth || 600;
    const H = height;
    const m = { t: 14, r: 12, b: 28, l: 52 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`, width: "100%", height: H,
      role: "img", "aria-label": `${label} by category`,
    });

    const raw = data.map((d) => d.value);
    const max = Math.max(...raw, 0) * 1.14;
    const min = Math.min(...raw, 0) * 1.14;
    const Y = (v) => m.t + ih - ((v - min) / (max - min)) * ih;
    const zeroY = Y(0);
    const slot = iw / data.length;
    const bw = Math.min(56, slot * 0.58);

    for (let i = 0; i <= yTicks; i++) {
      const v = min + ((max - min) * i) / yTicks, y = Y(v);
      svg.appendChild(el("line", {
        x1: m.l, x2: W - m.r, y1: y, y2: y, stroke: cssVar("--grid"), "stroke-width": 1,
      }));
      const t = el("text", {
        x: m.l - 10, y: y + 4, "text-anchor": "end",
        fill: cssVar("--text-3"), "font-size": 11, "font-family": "inherit",
      });
      t.textContent = valueFormat(v);
      svg.appendChild(t);
    }

    /* A visible zero line whenever the scale crosses it */
    if (min < 0) {
      svg.appendChild(el("line", {
        x1: m.l, x2: W - m.r, y1: zeroY, y2: zeroY,
        stroke: cssVar("--axis"), "stroke-width": 1,
      }));
    }

    const tip = makeTip(box);
    const scale = () => (box.clientWidth || W) / W;

    data.forEach((d, i) => {
      const x = m.l + slot * i + (slot - bw) / 2;
      const neg = d.value < 0;
      const y = neg ? zeroY : Y(d.value);
      const h = Math.max(1, Math.abs(zeroY - Y(d.value)));
      /* Negative bars take the down colour so the sign never rests on position alone */
      const color = neg ? cssVar("--down") : colorBySeries ? SERIES(i + 1) : SERIES(seriesIndex);
      const bar = el("rect", {
        x, y: zeroY, width: bw, height: 0, rx: 4, fill: color,
      });
      svg.appendChild(bar);
      if (prefersReduced()) {
        bar.setAttribute("y", y); bar.setAttribute("height", h);
      } else {
        bar.style.transition = `y 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 60}ms, height 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 60}ms`;
        setTimeout(() => {
          bar.setAttribute("y", y);
          bar.setAttribute("height", h);
        }, 20);
      }

      const hit = el("rect", { x: m.l + slot * i, y: m.t, width: slot, height: ih, fill: "transparent" });
      hit.addEventListener("pointerenter", () => {
        bar.setAttribute("opacity", 0.82);
        const s = scale();
        tip.show((x + bw / 2) * s, Math.min(y, zeroY) * s,
          `<span class="tip-title">${d.label}</span><br><span class="tip-val">${label}: ${valueFormat(d.value)}</span>`);
      });
      hit.addEventListener("pointerleave", () => { bar.setAttribute("opacity", 1); tip.hide(); });
      svg.appendChild(hit);

      const t = el("text", {
        x: x + bw / 2, y: H - 8, "text-anchor": "middle",
        fill: cssVar("--text-3"), "font-size": 11, "font-family": "inherit",
      });
      t.textContent = d.label;
      svg.appendChild(t);
    });

    box.appendChild(svg);
  });
}

/* ============================================================
   Horizontal bar chart — good for ranked categories
   ============================================================ */
export function hBarChart(container, opts) {
  const { data, valueFormat = (v) => v + "%", seriesIndex = 1, rowH = 38, label = "Share" } = opts;

  return mount(container, (box) => {
    const W = box.clientWidth || 500;
    const labelW = Math.min(160, Math.max(96, W * 0.3));
    const H = data.length * rowH + 10;
    const max = Math.max(...data.map((d) => d.value)) * 1.1;
    const barMax = W - labelW - 56;

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`, width: "100%", height: H,
      role: "img", "aria-label": `${label} by category`,
    });
    const tip = makeTip(box);
    const scale = () => (box.clientWidth || W) / W;

    data.forEach((d, i) => {
      const y = i * rowH + 8;
      const t = el("text", {
        x: 0, y: y + 14, fill: cssVar("--text-2"), "font-size": 12.5, "font-family": "inherit",
      });
      t.textContent = d.label;
      svg.appendChild(t);

      const w = (d.value / max) * barMax;
      const bar = el("rect", {
        x: labelW, y, width: 0, height: 20, rx: 4, fill: SERIES(seriesIndex),
      });
      svg.appendChild(bar);
      if (prefersReduced()) bar.setAttribute("width", w);
      else {
        bar.style.transition = `width 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 70}ms`;
        setTimeout(() => bar.setAttribute("width", w), 20);
      }

      const v = el("text", {
        x: labelW + barMax + 8, y: y + 15, "text-anchor": "end",
        fill: cssVar("--text"), "font-size": 12.5, "font-weight": 700,
        "font-family": "inherit", style: "font-variant-numeric:tabular-nums",
      });
      v.textContent = valueFormat(d.value);
      svg.appendChild(v);

      const hit = el("rect", { x: 0, y, width: W, height: rowH - 4, fill: "transparent" });
      hit.addEventListener("pointerenter", () => {
        bar.setAttribute("opacity", 0.82);
        const s = scale();
        tip.show((labelW + w / 2) * s, y * s, `<span class="tip-title">${d.label}</span><br><span class="tip-val">${label}: ${valueFormat(d.value)}</span>`);
      });
      hit.addEventListener("pointerleave", () => { bar.setAttribute("opacity", 1); tip.hide(); });
      svg.appendChild(hit);
    });

    box.appendChild(svg);
  });
}

/* ============================================================
   Donut chart — allocation
   ============================================================ */
export function donutChart(container, opts) {
  const { data, size = 230, centerLabel = "", centerValue = "" } = opts;

  return mount(container, (box) => {
    const W = box.clientWidth || size;
    const S = Math.min(size, W);
    const cx = S / 2, cy = S / 2;
    const r = S / 2 - 8, inner = r * 0.62;

    const svg = el("svg", {
      viewBox: `0 0 ${S} ${S}`, width: S, height: S,
      role: "img", "aria-label": "Portfolio allocation by holding",
      style: "display:block;margin-inline:auto;overflow:visible",
    });

    const total = data.reduce((s, d) => s + d.value, 0);
    const gap = 0.022; // 2px-equivalent surface gap between segments
    let start = -Math.PI / 2;

    const tip = makeTip(box);
    const scale = () => (box.clientWidth || S) / S;

    const arc = (a0, a1) => {
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a, rad) => [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
      const [x0, y0] = p(a0, r), [x1, y1] = p(a1, r);
      const [x2, y2] = p(a1, inner), [x3, y3] = p(a0, inner);
      return `M${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${inner},${inner} 0 ${large} 0 ${x3},${y3} Z`;
    };

    data.forEach((d, i) => {
      const sweep = (d.value / total) * Math.PI * 2;
      const a0 = start + gap / 2, a1 = start + sweep - gap / 2;
      const color = d.color || SERIES(d.series || i + 1);
      const seg = el("path", {
        d: arc(a0, Math.max(a0 + 0.001, a1)), fill: color,
        style: "transition:transform .18s ease,opacity .18s ease; transform-origin:center; cursor:default",
      });
      const mid = (a0 + a1) / 2;
      seg.addEventListener("pointerenter", () => {
        seg.style.transform = `translate(${Math.cos(mid) * 4}px, ${Math.sin(mid) * 4}px)`;
        const s = scale();
        tip.show((cx + Math.cos(mid) * r * 0.8) * s, (cy + Math.sin(mid) * r * 0.8) * s,
          `<span class="tip-title">${d.label}</span><br><span class="tip-val">${d.value}% of portfolio</span>`);
      });
      seg.addEventListener("pointerleave", () => { seg.style.transform = "none"; tip.hide(); });
      svg.appendChild(seg);
      start += sweep;
    });

    if (centerValue) {
      const v = el("text", {
        x: cx, y: cy + 2, "text-anchor": "middle", fill: cssVar("--text"),
        "font-size": 21, "font-weight": 800, "font-family": "inherit",
      });
      v.textContent = centerValue;
      svg.appendChild(v);
    }
    if (centerLabel) {
      const l = el("text", {
        x: cx, y: cy + 22, "text-anchor": "middle", fill: cssVar("--text-3"),
        "font-size": 11.5, "font-family": "inherit",
      });
      l.textContent = centerLabel;
      svg.appendChild(l);
    }

    box.appendChild(svg);
  });
}

/* ============================================================
   Sparkline — tiny, no axes, used inside cards
   ============================================================ */
export function sparkline(container, opts) {
  const { data, height = 54, seriesIndex = 1, animate = true } = opts;

  return mount(container, (box) => {
    const W = box.clientWidth || 200, H = height;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", height: H, "aria-hidden": "true" });
    const vals = data.map((d) => (typeof d === "number" ? d : d.value));
    const min = Math.min(...vals), max = Math.max(...vals);
    const X = (i) => (W * i) / Math.max(1, vals.length - 1);
    const Y = (v) => H - 4 - ((v - min) / (max - min || 1)) * (H - 10);
    const color = SERIES(seriesIndex);

    const d = vals.map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v)}`).join(" ");
    const gid = "spark-" + Math.random().toString(36).slice(2, 8);
    const defs = el("defs");
    const lg = el("linearGradient", { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 });
    lg.appendChild(el("stop", { offset: "0%", "stop-color": color, "stop-opacity": 0.3 }));
    lg.appendChild(el("stop", { offset: "100%", "stop-color": color, "stop-opacity": 0 }));
    defs.appendChild(lg);
    svg.appendChild(defs);
    svg.appendChild(el("path", { d: `${d} L${W},${H} L0,${H} Z`, fill: `url(#${gid})` }));
    const path = el("path", { d, fill: "none", stroke: color, "stroke-width": 2, "stroke-linecap": "round" });
    svg.appendChild(path);
    if (animate && !prefersReduced()) {
      path.style.strokeDasharray = 1200;
      path.style.strokeDashoffset = 1200;
      path.style.transition = "stroke-dashoffset 1.8s ease";
      setTimeout(() => (path.style.strokeDashoffset = 0), 20);
    }
    box.appendChild(svg);
  });
}

/* ============================================================
   Stacked allocation bar — a compact alternative to the donut
   ============================================================ */
export function allocationBar(container, opts) {
  const { data, height = 14 } = opts;
  return mount(container, (box) => {
    const wrap = document.createElement("div");
    wrap.style.cssText = `display:flex;gap:2px;height:${height}px;border-radius:999px;overflow:hidden`;
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", data.map((d) => `${d.label} ${d.value}%`).join(", "));
    data.forEach((d, i) => {
      const seg = document.createElement("div");
      seg.style.cssText = `flex:0 0 ${d.value}%;background:${d.color || SERIES(d.series || i + 1)}`;
      seg.title = `${d.label} — ${d.value}%`;
      wrap.appendChild(seg);
    });
    box.appendChild(wrap);
  });
}

/* Rebuild every chart when the theme flips or the window resizes */
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(redrawAll, 220);
});
document.addEventListener("investiq:themechange", () => setTimeout(redrawAll, 60));
