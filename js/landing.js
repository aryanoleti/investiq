/* ============================================================
   InvestIQ — landing page behaviour
   ============================================================ */
import { boot, qs, qsa, icon, toast, reducedMotion, initProgressBars, initReveal, whenInView } from "./app.js";
import { lineChart, donutChart, barChart, allocationBar } from "./charts.js";
import {
  portfolio, marketEvents, mentorScript, reasoningScores, company, fmtINR,
} from "./data.js";
import { levelMeta, lessonsForLevel, totals, allLessons } from "./curriculum.js";
import { countDone, levelPercent, nextLesson, isDone } from "./progress.js";

boot();

/* Fill any <span data-icon="name"> placeholders */
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

/* ---------- Hero charts ---------- */
lineChart(qs("#heroChart"), {
  data: portfolio.history,
  height: 150,
  label: "Portfolio",
  valueFormat: (v) => "₹" + (v / 100000).toFixed(1) + "L",
  yTicks: 3,
});

allocationBar(qs("#heroAlloc"), {
  data: portfolio.holdings.map((h) => ({ label: h.name, value: h.allocation, series: h.series })),
});

/* ---------- Pathway list: real curriculum, real progress ---------- */
qs("#pathwayList").innerHTML = levelMeta
  .map((lvl, i) => {
    const items = lessonsForLevel(lvl.n);
    const done = countDone(items);
    const pct = levelPercent(items);
    const complete = items.length > 0 && done === items.length;

    const badge = !lvl.written
      ? `<span class="badge">${icon("book", 12)} Being written</span>`
      : complete
      ? `<span class="badge up">${icon("check", 12)} Completed</span>`
      : done > 0
      ? `<span class="badge primary">In progress</span>`
      : `<span class="badge">${items.length} lessons ready</span>`;

    return `
  <div class="card level-row ${lvl.written ? "" : "locked"} reveal${i < 4 ? " reveal-d" + i : ""}">
    <div class="level-chip">${String(lvl.n).padStart(2, "0")}</div>
    <div>
      <div class="level-meta">
        <h3 style="margin:0;font-size:1.05rem">${lvl.title}</h3>
        ${badge}
      </div>
      <p style="margin:6px 0 0;color:var(--text-2);font-size:.92rem">${lvl.desc}</p>
      ${
        lvl.written
          ? `<div class="progress" style="margin-top:10px;max-width:340px">
               <div class="progress-fill" data-progress="${pct}"></div>
             </div>`
          : ""
      }
    </div>
    <div class="level-side" style="text-align:right;color:var(--text-3);font-size:.85rem;font-weight:600">
      ${lvl.written ? pct + "%" : "—"}
    </div>
  </div>`;
  })
  .join("");

/* Pathway header reflects what is actually written and actually done */
const doneCount = allLessons.filter((l) => isDone(l.id)).length;
const overallPct = Math.round((doneCount / totals.lessons) * 100);
qs("#pathwaySummary").textContent =
  `${totals.lessons} lessons written across Levels 1–3 · ${doneCount} completed`;
qs("#pathwayBar").dataset.progress = overallPct;

const nxt = nextLesson(allLessons);
if (nxt) {
  const cta = qs("#pathwayCta");
  cta.href = `lesson.html#${nxt.id}`;
  cta.textContent = doneCount ? `Continue: ${nxt.title}` : `Start: ${nxt.title}`;
}

/* ---------- AI mentor chat: type the script out on view ---------- */
const chat = qs("#mentorChat");

function addBubble({ who, text }, delay) {
  const b = document.createElement("div");
  b.className = "bubble " + (who === "ai" ? "ai" : "me");
  b.innerHTML = `<span class="who">${who === "ai" ? "AI Mentor" : "Learner"}</span>${text}`;
  chat.appendChild(b);
  setTimeout(() => b.classList.add("show"), delay);
  return b;
}

function playChat() {
  if (chat.dataset.played) return;
  chat.dataset.played = "1";

  if (reducedMotion()) {
    mentorScript.forEach((m) => addBubble(m, 0));
    return;
  }

  const typing = document.createElement("div");
  typing.className = "bubble ai show";
  typing.innerHTML = `<span class="typing" role="status" aria-label="AI mentor is typing"><i></i><i></i><i></i></span>`;

  let t = 300;
  mentorScript.forEach((m, i) => {
    setTimeout(() => {
      if (m.who === "ai") chat.appendChild(typing);
      chat.scrollIntoView({ block: "nearest" });
    }, t);
    t += m.who === "ai" ? 900 : 500;
    setTimeout(() => {
      typing.remove();
      addBubble(m, 30);
    }, t);
    t += 700;
    if (i === mentorScript.length - 1) {
      setTimeout(() => {
        const note = document.createElement("p");
        note.style.cssText = "margin:6px 0 0;font-size:.8rem;color:var(--text-3);text-align:center";
        note.textContent = "Simulated conversation — the mentor never tells you what to buy.";
        chat.appendChild(note);
      }, t + 300);
    }
  });
}

whenInView([chat], playChat, 0.8);

/* ---------- Reasoning metrics ---------- */
qs("#reasoningMetrics").innerHTML = reasoningScores
  .map(
    (m) => `
  <div class="metric-row">
    <div class="metric-top"><span>${m.label}</span><span class="val">${m.value}%</span></div>
    <div class="progress"><div class="progress-fill" data-progress="${m.value}"></div></div>
  </div>`
  )
  .join("");

/* ---------- Portfolio charts + tables ---------- */
lineChart(qs("#portfolioChart"), {
  data: portfolio.history,
  height: 270,
  label: "Value",
  valueFormat: (v) => "₹" + (v / 100000).toFixed(2) + "L",
});

const allocData = portfolio.holdings.map((h) => ({
  label: h.name, value: h.allocation, series: h.series,
}));

donutChart(qs("#allocDonut"), {
  data: allocData,
  size: 220,
  centerValue: "4",
  centerLabel: "holdings + cash",
});

const seriesColor = (i) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();

const paintLegend = () => {
  qs("#allocLegend").innerHTML = allocData
    .map(
      (d) => `<span class="legend-item">
        <span class="swatch" style="background:${seriesColor(d.series)}"></span>${d.label} ${d.value}%
      </span>`
    )
    .join("");
};
paintLegend();
document.addEventListener("investiq:themechange", () => setTimeout(paintLegend, 60));

qs("#holdingsBody").innerHTML = portfolio.holdings
  .map(
    (h) => `<tr>
      <td><span class="co-cell"><span class="co-dot" style="background:${seriesColor(h.series)}"></span>${h.name}</span></td>
      <td class="num">${h.allocation}%</td>
      <td class="num">${
        h.performance === null
          ? '<span style="color:var(--text-3)">—</span>'
          : `<span class="delta ${h.performance >= 0 ? "up" : "down"}">${Math.abs(h.performance).toFixed(1)}%</span>`
      }</td>
    </tr>`
  )
  .join("");

document.addEventListener("investiq:themechange", () => {
  setTimeout(() => {
    qsa("#holdingsBody .co-dot").forEach((dot, i) => {
      dot.style.background = seriesColor(portfolio.holdings[i].series);
    });
  }, 60);
});

qs("#activityList").innerHTML = portfolio.activity
  .map(
    (a) => `
  <div class="achievement">
    <span class="ach-icon" style="background:${
      a.tone === "up" ? "var(--up-soft)" : a.tone === "down" ? "var(--down-soft)" : "var(--surface-2)"
    };color:${a.tone === "up" ? "var(--up)" : a.tone === "down" ? "var(--down)" : "var(--text-3)"}">
      ${icon(a.tone === "up" ? "plus" : a.tone === "down" ? "flag" : "refresh", 18)}
    </span>
    <div style="flex:1">
      <p style="margin:0;font-weight:600;font-size:.94rem">${a.action} · ${a.detail}</p>
      <p style="margin:0;font-size:.82rem;color:var(--text-3)">${a.when}</p>
    </div>
  </div>`
  )
  .join("");

/* ---------- Market event cards ---------- */
qs("#eventCards").innerHTML = marketEvents
  .slice(0, 2)
  .map(
    (e, i) => `
  <article class="card event-card ${e.impact >= 0 ? "up" : "down"} reveal${i ? " reveal-d1" : ""}" style="padding-left:30px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
      <span class="badge ${e.impact >= 0 ? "up" : "down"}">Market event</span>
      <span class="badge">${e.tag}</span>
    </div>
    <h3 style="margin:8px 0 6px">${e.title}</h3>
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
    const group = btn.closest(".event-actions");
    qsa(".chip-btn", group).forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    toast(`"${btn.dataset.response}" recorded — the mentor would now ask why. Demo only.`);
  })
);

/* ---------- Company teaser chart ---------- */
barChart(qs("#teaserChart"), {
  data: company.revenue,
  height: 160,
  seriesIndex: 2,
  label: "Revenue (₹ Cr)",
  valueFormat: (v) => Math.round(v).toLocaleString("en-IN"),
  yTicks: 3,
});

/* Sections injected above were created after boot(), so re-observe them */
initReveal();
initProgressBars();
