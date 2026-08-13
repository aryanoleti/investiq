/* ============================================================
   InvestIQ — Simulator page
   ============================================================ */
import { boot, qs, qsa, icon, toast, initProgressBars, initReveal } from "./app.js";
import { lineChart, donutChart } from "./charts.js";
import { portfolio, marketEvents, reasoningScores, fmtINR } from "./data.js";

boot({ active: "Simulator" });
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

const seriesColor = (i) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();

/* ---------- Value chart with a working range filter ---------- */
let redrawChart;
function drawChart(months) {
  const data = portfolio.history.slice(-months);
  redrawChart = lineChart(qs("#simChart"), {
    data,
    height: 300,
    label: "Value",
    valueFormat: (v) => "₹" + (v / 100000).toFixed(2) + "L",
  });
}
drawChart(12);

qsa("[data-range]").forEach((btn) =>
  btn.addEventListener("click", () => {
    qsa("[data-range]").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    drawChart(parseInt(btn.dataset.range, 10));
  })
);

/* ---------- Allocation donut + legend ---------- */
const allocData = portfolio.holdings.map((h) => ({
  label: h.name, value: h.allocation, series: h.series,
}));

donutChart(qs("#simDonut"), {
  data: allocData, size: 220, centerValue: "78", centerLabel: "diversification",
});

const paintLegend = () => {
  qs("#simLegend").innerHTML = allocData
    .map((d) => `<span class="legend-item"><span class="swatch" style="background:${seriesColor(d.series)}"></span>${d.label} ${d.value}%</span>`)
    .join("");
};
paintLegend();

/* ---------- Holdings table ---------- */
const paintHoldings = () => {
  qs("#simHoldings").innerHTML = portfolio.holdings
    .map(
      (h) => `<tr>
      <td><span class="co-cell"><span class="co-dot" style="background:${seriesColor(h.series)}"></span>${h.name}</span></td>
      <td style="color:var(--text-2)">${h.sector}</td>
      <td class="num">${h.allocation}%</td>
      <td class="num">${fmtINR(Math.round((portfolio.value * h.allocation) / 100))}</td>
      <td class="num">${
        h.performance === null
          ? '<span style="color:var(--text-3)">—</span>'
          : `<span class="delta ${h.performance >= 0 ? "up" : "down"}">${Math.abs(h.performance).toFixed(1)}%</span>`
      }</td>
      <td>
        <button class="chip-btn btn-sm" type="button"
                data-demo="Trades are simulated in the full product; this prototype has no simulation engine.">
          ${h.name === "Cash" ? "Deploy" : "Adjust"}
        </button>
      </td>
    </tr>`
    )
    .join("");
  wireDemo();
};
paintHoldings();

document.addEventListener("investiq:themechange", () => setTimeout(() => { paintLegend(); paintHoldings(); }, 60));

/* ---------- Event cards ---------- */
qs("#simEvents").innerHTML = marketEvents
  .map(
    (e, i) => `
  <article class="card event-card ${e.impact >= 0 ? "up" : "down"} reveal${i ? " reveal-d1" : ""}" style="padding-left:30px">
    <div style="display:flex;align-items:center;gap:10px">
      <span class="badge ${e.impact >= 0 ? "up" : "down"}">Market event</span>
      <span class="badge">${e.tag}</span>
    </div>
    <h3 style="margin:10px 0 6px">${e.title}</h3>
    <p style="color:var(--text-2);margin:0">${e.body}</p>
    <p style="margin:14px 0 0;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);font-weight:700">
      Market impact · ${e.affects}
    </p>
    <p class="event-impact delta ${e.impact >= 0 ? "up" : "down"}">${Math.abs(e.impact).toFixed(1)}%</p>
    <p style="margin:6px 0 0;color:var(--text-2);font-size:.92rem"><em>${e.prompt}</em></p>
    <div class="event-actions" role="group" aria-label="Respond to ${e.title}">
      ${["Buy", "Sell", "Hold", "Rebalance"]
        .map((a) => `<button class="chip-btn" type="button" data-response="${a}">${a}</button>`)
        .join("")}
    </div>
  </article>`
  )
  .join("");

qsa("[data-response]").forEach((btn) =>
  btn.addEventListener("click", () => {
    qsa(".chip-btn", btn.closest(".event-actions")).forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    toast(`"${btn.dataset.response}" recorded — the mentor would now ask for your evidence. Demo only.`);
  })
);

/* ---------- Reasoning metrics ---------- */
qs("#simReasoning").innerHTML = reasoningScores
  .map(
    (m) => `
  <div class="metric-row">
    <div class="metric-top"><span>${m.label}</span><span class="val">${m.value}%</span></div>
    <div class="progress"><div class="progress-fill" data-progress="${m.value}"></div></div>
  </div>`
  )
  .join("");

function wireDemo() {
  qsa("[data-demo]").forEach((b) => {
    if (b.dataset.wired) return;
    b.dataset.wired = "1";
    b.addEventListener("click", () => toast(b.dataset.demo));
  });
}
wireDemo();
initReveal();
initProgressBars();
