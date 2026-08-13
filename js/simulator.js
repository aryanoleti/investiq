/* ============================================================
   InvestIQ — Simulator page
   Driven by the real simulation engine: advancing a month
   actually moves prices, fires events and revalues the portfolio.
   ============================================================ */
import { boot, qs, qsa, icon, toast, initProgressBars, initReveal, wireDemoButtons } from "./app.js";
import { lineChart, donutChart } from "./charts.js";
import { fmtINR } from "./data.js";
import {
  load, reset, advance, trade, rebalance, recordResponse,
  holdings, totalValue, returnPct, diversification, riskLabel,
  COMPANIES, START_CASH,
} from "./simulation.js";

boot({ active: "Simulator" });
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

let state = load();

const seriesColor = (i) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();

let rangeMonths = 12;

/* ---------- Header ---------- */
function paintHeader() {
  qs("#simMonth").textContent = state.month === 0
    ? "Not started — advance a month to begin"
    : `Simulated month ${state.month}`;
  qs("#simSeed").textContent = `Seed ${state.seed}`;
}

/* ---------- KPIs ---------- */
function paintKpis() {
  const value = totalValue(state);
  const ret = returnPct(state);
  const div = diversification(state);

  qs("#kpiValue").textContent = fmtINR(Math.round(value));
  qs("#kpiValueSub").textContent = `Started at ${fmtINR(START_CASH)}`;

  const r = qs("#kpiReturn");
  r.textContent = `${Math.abs(ret).toFixed(1)}%`;
  r.className = "kpi-value delta " + (ret >= 0 ? "up" : "down");
  qs("#kpiReturnSub").textContent = state.month
    ? `Over ${state.month} simulated month${state.month > 1 ? "s" : ""}`
    : "No months elapsed yet";

  qs("#kpiRisk").textContent = riskLabel(state);
  const cash = holdings(state).find((h) => h.ticker === "CASH").allocation;
  qs("#kpiRiskSub").textContent = `${cash.toFixed(0)}% held in cash`;

  qs("#kpiDiv").textContent = `${div}/100`;
  const top = holdings(state).filter((h) => h.ticker !== "CASH")
    .sort((a, b) => b.allocation - a.allocation)[0];
  qs("#kpiDivSub").textContent = top
    ? `Largest holding ${top.allocation.toFixed(0)}%`
    : "No holdings";
}

/* ---------- Charts ---------- */
function paintCharts() {
  const data = state.history.slice(-Math.min(rangeMonths + 1, state.history.length));
  lineChart(qs("#simChart"), {
    data: data.length > 1 ? data : [...data, { label: "Now", value: totalValue(state) }],
    height: 300,
    label: "Value",
    valueFormat: (v) => "₹" + (v / 100000).toFixed(2) + "L",
  });

  const alloc = holdings(state).filter((h) => h.allocation > 0.5);
  donutChart(qs("#simDonut"), {
    data: alloc.map((h) => ({ label: h.name, value: +h.allocation.toFixed(1), series: h.series })),
    size: 220,
    centerValue: String(diversification(state)),
    centerLabel: "diversification",
  });

  qs("#simLegend").innerHTML = alloc
    .map((h) => `<span class="legend-item"><span class="swatch" style="background:${seriesColor(h.series)}"></span>${h.name} ${h.allocation.toFixed(1)}%</span>`)
    .join("");
}

/* ---------- Holdings ---------- */
function paintHoldings() {
  qs("#simHoldings").innerHTML = holdings(state)
    .map((h) => `
    <tr>
      <td><span class="co-cell"><span class="co-dot" style="background:${seriesColor(h.series)}"></span>${h.name}</span></td>
      <td style="color:var(--text-2)">${h.sector}</td>
      <td class="num">${h.ticker === "CASH" ? "—" : "₹" + h.price.toFixed(2)}</td>
      <td class="num">${h.allocation.toFixed(1)}%</td>
      <td class="num">${fmtINR(Math.round(h.value))}</td>
      <td class="num">${
        h.performance === null
          ? '<span style="color:var(--text-3)">—</span>'
          : `<span class="delta ${h.performance >= 0 ? "up" : "down"}">${Math.abs(h.performance).toFixed(1)}%</span>`
      }</td>
      <td>
        ${h.ticker === "CASH" ? "" : `
        <span style="display:flex;gap:6px">
          <button class="chip-btn btn-sm" type="button" data-buy="${h.ticker}">Buy ₹50k</button>
          <button class="chip-btn btn-sm" type="button" data-sell="${h.ticker}">Sell ₹50k</button>
        </span>`}
      </td>
    </tr>`)
    .join("");

  qsa("[data-buy]").forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.buy;
      if (state.cash < 1000) { toast("Not enough simulated cash. Sell something first."); return; }
      state = trade(state, t, 50000);
      toast(`Bought ₹50,000 of ${COMPANIES.find((c) => c.ticker === t).name}.`);
      paintAll();
    })
  );
  qsa("[data-sell]").forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.sell;
      const held = (state.positions[t] || 0) * state.prices[t];
      if (held < 1000) { toast("Nothing left to sell in that holding."); return; }
      state = trade(state, t, -50000);
      toast(`Sold ₹50,000 of ${COMPANIES.find((c) => c.ticker === t).name}.`);
      paintAll();
    })
  );
}

/* ---------- Events ---------- */
function paintEvents() {
  const host = qs("#simEvents");
  if (!state.events.length) {
    host.innerHTML = `
      <div class="card" style="grid-column:1/-1;text-align:center;padding:36px">
        <span class="icon-chip" style="margin-inline:auto">${icon("clock", 22)}</span>
        <h3 style="margin:6px 0">No events yet</h3>
        <p style="color:var(--text-2);margin:0">
          Advance a month. Events arrive on the simulation's schedule, not yours.
        </p>
      </div>`;
    return;
  }

  host.innerHTML = state.events
    .slice(0, 6)
    .map((e, i) => `
    <article class="card event-card ${e.impact >= 0 ? "up" : "down"}" style="padding-left:30px">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="badge ${e.impact >= 0 ? "up" : "down"}">Month ${e.month}</span>
        <span class="badge">${e.tag}</span>
      </div>
      <h3 style="margin:10px 0 6px">${e.title}</h3>
      <p style="color:var(--text-2);margin:0">${e.body}</p>
      <p style="margin:14px 0 0;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);font-weight:700">
        Largest impact · ${e.affects}
      </p>
      <p class="event-impact delta ${e.impact >= 0 ? "up" : "down"}">${Math.abs(e.impact).toFixed(1)}%</p>
      <p style="margin:6px 0 0;color:var(--text-2);font-size:.92rem"><em>${e.prompt}</em></p>
      <div class="event-actions" role="group" aria-label="Respond to ${e.title}">
        ${["Buy", "Sell", "Hold", "Rebalance"]
          .map((a) => `<button class="chip-btn ${e.response === a ? "selected" : ""}" type="button"
                 data-event="${i}" data-action="${a}">${a}</button>`)
          .join("")}
      </div>
      ${e.response ? `<p style="margin:10px 0 0;font-size:.84rem;color:var(--text-3)">
        You chose <strong>${e.response}</strong> in month ${e.month}.</p>` : ""}
    </article>`)
    .join("");

  qsa("[data-event]").forEach((b) =>
    b.addEventListener("click", () => {
      const i = +b.dataset.event;
      const action = b.dataset.action;
      const ev = state.events[i];
      state = recordResponse(state, i, action);

      if (action === "Rebalance") {
        state = rebalance(state, `After: ${ev.title}`);
        toast("Rebalanced to your opening weights.");
      } else if (action === "Buy" || action === "Sell") {
        const target = COMPANIES.find((c) => ev.affects.includes(c.name))?.ticker;
        if (target) {
          state = trade(state, target, action === "Buy" ? 50000 : -50000, `After: ${ev.title}`);
          toast(`${action} ₹50,000 of ${ev.affects} recorded.`);
        } else toast(`${action} recorded.`);
      } else {
        toast("Hold recorded — no trade made.");
      }
      paintAll();
    })
  );
}

/* ---------- Decisions log ---------- */
function paintDecisions() {
  const host = qs("#simDecisions");
  if (!state.decisions.length) {
    host.innerHTML = `<p style="color:var(--text-3);font-size:.9rem;margin:0">
      No decisions yet. Buying, selling or rebalancing will appear here with the month it happened.</p>`;
    return;
  }
  host.innerHTML = state.decisions
    .slice(0, 8)
    .map((d) => `
    <div class="achievement">
      <span class="ach-icon" style="background:${
        d.action === "Buy" ? "var(--up-soft)" : d.action === "Sell" ? "var(--down-soft)" : "var(--surface-2)"
      };color:${d.action === "Buy" ? "var(--up)" : d.action === "Sell" ? "var(--down)" : "var(--text-3)"}">
        ${icon(d.action === "Buy" ? "plus" : d.action === "Sell" ? "flag" : "refresh", 18)}
      </span>
      <div style="flex:1">
        <p style="margin:0;font-weight:600;font-size:.93rem">
          ${d.action}${d.ticker !== "—" ? " · " + (COMPANIES.find((c) => c.ticker === d.ticker)?.name || d.ticker) : ""}
          ${d.rupees ? " · " + fmtINR(d.rupees) : ""}
        </p>
        <p style="margin:0;font-size:.82rem;color:var(--text-3)">
          Month ${d.month}${d.reason ? " · " + d.reason : ""}
        </p>
      </div>
    </div>`)
    .join("");
}

/* ---------- Mentor: reacts to the actual portfolio ---------- */
function paintMentor() {
  const rows = holdings(state).filter((h) => h.ticker !== "CASH");
  const top = [...rows].sort((a, b) => b.allocation - a.allocation)[0];
  const cash = holdings(state).find((h) => h.ticker === "CASH").allocation;
  const div = diversification(state);
  const sells = state.decisions.filter((d) => d.action === "Sell").length;
  const ret = returnPct(state);

  let msg;
  if (state.month === 0) {
    msg = "You start with the opening allocation and ₹10,00,000 of simulated capital. Before you advance a month, can you say in one sentence why each holding is the size it is?";
  } else if (top && top.allocation > 32) {
    msg = `${top.name} is now ${top.allocation.toFixed(0)}% of your portfolio. Did you choose that weight, or did the market choose it for you by moving the price?`;
  } else if (cash > 45) {
    msg = `You are holding ${cash.toFixed(0)}% in cash. That is a position too — what would have to happen for you to deploy it?`;
  } else if (sells >= 3 && ret < 0) {
    msg = `You have sold ${sells} times while the portfolio is down ${Math.abs(ret).toFixed(1)}%. Were those sales prompted by the businesses changing, or by the balance falling?`;
  } else if (div < 55) {
    msg = `Your diversification score is ${div}/100. Name the single event that would hurt the largest share of this portfolio — and how much of it that is.`;
  } else {
    msg = `You are ${state.month} month${state.month > 1 ? "s" : ""} in and ${ret >= 0 ? "up" : "down"} ${Math.abs(ret).toFixed(1)}%. Was that the result of your reasoning, or of the market moving in your favour anyway?`;
  }

  qs("#mentorMessage").textContent = msg;
  qs("#mentorContext").textContent = state.month === 0
    ? "Before you begin"
    : `Reviewing month ${state.month} · ${state.decisions.length} decision${state.decisions.length === 1 ? "" : "s"} recorded`;
}

/* ---------- Reasoning scores, derived from behaviour ---------- */
function paintReasoning() {
  const div = diversification(state);
  const rows = holdings(state).filter((h) => h.ticker !== "CASH");
  const top = [...rows].sort((a, b) => b.allocation - a.allocation)[0];
  const answered = state.events.filter((e) => e.response).length;
  const holds = state.events.filter((e) => e.response === "Hold").length;
  const reactiveSells = state.decisions.filter((d) => d.action === "Sell" && d.reason.startsWith("After:")).length;

  const metrics = [
    { label: "Diversification", value: div },
    { label: "Concentration control", value: top ? Math.max(0, Math.min(100, Math.round(100 - (top.allocation - 25) * 2.6))) : 0 },
    { label: "Event engagement", value: state.events.length ? Math.round((answered / state.events.length) * 100) : 0 },
    { label: "Emotional discipline", value: answered ? Math.max(0, Math.min(100, Math.round(((holds + 0.5) / (answered + reactiveSells + 0.5)) * 100))) : 0 },
  ];

  qs("#simReasoning").innerHTML = metrics
    .map((m) => `
    <div class="metric-row">
      <div class="metric-top"><span>${m.label}</span><span class="val">${m.value}%</span></div>
      <div class="progress"><div class="progress-fill" style="width:${m.value}%"></div></div>
    </div>`)
    .join("");
}

/* ---------- Controls ---------- */
qs("#advanceBtn").addEventListener("click", () => {
  const before = totalValue(state);
  const { event } = advance(state);
  const after = totalValue(state);
  const change = ((after - before) / before) * 100;

  paintAll();
  toast(event
    ? `Month ${state.month}: ${event.title.slice(0, 52)}${event.title.length > 52 ? "…" : ""}`
    : `Month ${state.month}: portfolio ${change >= 0 ? "up" : "down"} ${Math.abs(change).toFixed(1)}%.`);

  if (event) qs("#simEvents").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

qs("#restartBtn").addEventListener("click", () => {
  if (!confirm("Restart the simulation? This clears your simulated portfolio, events and decisions.")) return;
  state = reset();
  rangeMonths = 12;
  qsa("[data-range]").forEach((b) => b.classList.toggle("selected", b.dataset.range === "12"));
  paintAll();
  toast("Simulation restarted with a new market.");
});

qs("#rebalanceBtn").addEventListener("click", () => {
  state = rebalance(state, "Manual rebalance");
  paintAll();
  toast("Rebalanced to your opening weights.");
});

qsa("[data-range]").forEach((btn) =>
  btn.addEventListener("click", () => {
    qsa("[data-range]").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    rangeMonths = parseInt(btn.dataset.range, 10);
    paintCharts();
  })
);

/* ---------- Paint everything ---------- */
function paintAll() {
  paintHeader();
  paintKpis();
  paintCharts();
  paintHoldings();
  paintEvents();
  paintDecisions();
  paintMentor();
  paintReasoning();
  initReveal();
  initProgressBars();
  wireDemoButtons();
}

paintAll();
document.addEventListener("investiq:themechange", () => setTimeout(paintAll, 60));
