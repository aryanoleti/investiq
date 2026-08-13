/* ============================================================
   InvestIQ — Learner dashboard
   ============================================================ */
import { boot, qs, qsa, icon, wireDemoButtons, initReveal, initProgressBars } from "./app.js";
import { lineChart, donutChart } from "./charts.js";
import { portfolio, reasoningScores, adminSimulations } from "./data.js";

boot();
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

const seriesColor = (i) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();

/* ---------- Skill breakdown ---------- */
qs("#skillBars").innerHTML = reasoningScores
  .map(
    (m) => `
  <div class="metric-row" style="margin-bottom:14px">
    <div class="metric-top" style="font-size:.86rem"><span>${m.label}</span><span class="val">${m.value}</span></div>
    <div class="progress"><div class="progress-fill" data-progress="${m.value}"></div></div>
  </div>`
  )
  .join("");

/* ---------- Portfolio chart ---------- */
lineChart(qs("#dashChart"), {
  data: portfolio.history,
  height: 220,
  label: "Value",
  valueFormat: (v) => "₹" + (v / 100000).toFixed(2) + "L",
});

/* ---------- Allocation ---------- */
const allocData = portfolio.holdings.map((h) => ({ label: h.name, value: h.allocation, series: h.series }));
donutChart(qs("#dashDonut"), { data: allocData, size: 200, centerValue: "78", centerLabel: "diversification" });

const paintLegend = () => {
  qs("#dashLegend").innerHTML = allocData
    .map((d) => `<span class="legend-item"><span class="swatch" style="background:${seriesColor(d.series)}"></span>${d.label} ${d.value}%</span>`)
    .join("");
};
paintLegend();
document.addEventListener("investiq:themechange", () => setTimeout(paintLegend, 60));

/* ---------- Achievements ---------- */
const achievements = [
  { title: "Financial Foundations", sub: "Level 1 completed · 5 lessons", icon: "award" },
  { title: "First Company Analysis", sub: "Analyzed Nova Energy end to end", icon: "flask" },
  { title: "Built First Portfolio", sub: "Allocated ₹10,00,000 of simulated money", icon: "layers" },
  { title: "Held Through a Drawdown", sub: "Did not sell during a −5.8% simulated shock", icon: "shield" },
];

qs("#achievements").innerHTML = achievements
  .map(
    (a) => `
  <div class="achievement">
    <span class="ach-icon">${icon(a.icon, 19)}</span>
    <div>
      <p style="margin:0;font-weight:600;font-size:.94rem">${a.title}</p>
      <p style="margin:0;font-size:.82rem;color:var(--text-3)">${a.sub}</p>
    </div>
  </div>`
  )
  .join("");

/* ---------- Upcoming events ---------- */
qs("#upcomingList").innerHTML = adminSimulations.upcoming
  .map(
    (e) => `
  <div class="achievement">
    <span class="ach-icon" style="background:var(--primary-soft);color:var(--primary-ink)">${icon("bell", 18)}</span>
    <div style="flex:1">
      <p style="margin:0;font-weight:600;font-size:.93rem">${e.event}</p>
      <p style="margin:0;font-size:.82rem;color:var(--text-3)">${e.when}</p>
    </div>
    <span class="badge">${e.impact}</span>
  </div>`
  )
  .join("");

/* ---------- Recent decisions ---------- */
qs("#dashActivity").innerHTML = portfolio.activity
  .map(
    (a) => `
  <div class="achievement">
    <span class="ach-icon" style="background:${
      a.tone === "up" ? "var(--up-soft)" : a.tone === "down" ? "var(--down-soft)" : "var(--surface-2)"
    };color:${a.tone === "up" ? "var(--up)" : a.tone === "down" ? "var(--down)" : "var(--text-3)"}">
      ${icon(a.tone === "up" ? "plus" : a.tone === "down" ? "flag" : "refresh", 18)}
    </span>
    <div style="flex:1">
      <p style="margin:0;font-weight:600;font-size:.93rem">${a.action} · ${a.detail}</p>
      <p style="margin:0;font-size:.82rem;color:var(--text-3)">${a.when}</p>
    </div>
  </div>`
  )
  .join("");

initReveal();
initProgressBars();
wireDemoButtons();
