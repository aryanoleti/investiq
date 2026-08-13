/* ============================================================
   InvestIQ — Company analysis page
   ============================================================ */
import { boot, qs, qsa, icon, toast, wireDemoButtons, initReveal } from "./app.js";
import { barChart, lineChart } from "./charts.js";
import { company, peers } from "./data.js";

boot();
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

/* ---------- Header ---------- */
qs("#coName").textContent = company.name;
qs("#coSector").textContent = company.sector;
qs("#coTicker").textContent = company.ticker;
qs("#coBlurb").textContent = company.blurb;

/* ---------- Metric tiles ---------- */
qs("#coMetrics").innerHTML = company.metrics
  .map(
    (m, i) => `
  <div class="card metric-tile reveal${i % 4 ? " reveal-d" + (i % 4) : ""}">
    <p class="m-label">${m.label}</p>
    <p class="m-value">${m.value}</p>
    <p class="m-sub ${m.tone === "up" ? "delta up" : m.tone === "down" ? "delta down" : ""}"
       style="${m.tone === "flat" ? "color:var(--text-3)" : ""}">${m.sub}</p>
  </div>`
  )
  .join("");

/* ---------- Charts: one measure per chart, one axis each ---------- */
barChart(qs("#chartRevenue"), {
  data: company.revenue, height: 230, seriesIndex: 1, label: "Revenue (₹ Cr)",
  valueFormat: (v) => Math.round(v).toLocaleString("en-IN"),
});

barChart(qs("#chartIncome"), {
  data: company.netIncome, height: 230, seriesIndex: 2, label: "Net income (₹ Cr)",
  valueFormat: (v) => Math.round(v).toLocaleString("en-IN"),
});

lineChart(qs("#chartDebt"), {
  data: company.debt, height: 230, seriesIndex: 3, label: "Debt-to-equity",
  valueFormat: (v) => v.toFixed(2) + "×", zeroBase: true, yTicks: 3,
});

barChart(qs("#chartCash"), {
  data: company.cashFlow, height: 230, seriesIndex: 4, label: "Free cash flow (₹ Cr)",
  valueFormat: (v) => Math.round(v).toLocaleString("en-IN"),
});

/* ---------- Peer table ---------- */
qs("#peerBody").innerHTML = peers
  .map(
    (p, i) => `<tr${i === 0 ? ' style="background:var(--primary-soft)"' : ""}>
    <td style="font-weight:${i === 0 ? 700 : 500}">${p.name}${i === 0 ? ' <span class="badge primary">Viewing</span>' : ""}</td>
    <td class="num">${p.pe.toFixed(1)}×</td>
    <td class="num">${p.roe.toFixed(1)}%</td>
    <td class="num">${p.de.toFixed(2)}×</td>
    <td class="num">${p.growth.toFixed(1)}%</td>
  </tr>`
  )
  .join("");

/* ---------- "What do you notice?" exercise ---------- */
const options = company.observations;
qs("#noticeOptions").innerHTML = options
  .map(
    (o, i) => `
  <button class="notice-option" type="button" role="checkbox" aria-checked="false" data-idx="${i}">
    <span class="check" aria-hidden="true">${icon("check", 14)}</span>
    <span>
      <span style="display:block;font-weight:600">${o.text}</span>
      <span class="why" style="display:none;margin-top:6px;font-size:.86rem;color:var(--text-2)">${o.why}</span>
    </span>
  </button>`
  )
  .join("");

const selected = new Set();
const countNode = qs("#noticeCount");
const feedback = qs("#noticeFeedback");

const updateCount = () => {
  countNode.textContent = selected.size
    ? `${selected.size} statement${selected.size > 1 ? "s" : ""} selected`
    : "Nothing selected yet";
};

qsa(".notice-option").forEach((btn) =>
  btn.addEventListener("click", () => {
    const i = +btn.dataset.idx;
    const on = selected.has(i);
    on ? selected.delete(i) : selected.add(i);
    btn.classList.toggle("selected", !on);
    btn.setAttribute("aria-checked", String(!on));
    updateCount();
  })
);

qs("#checkNotice").addEventListener("click", () => {
  const correctIdx = options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  const hits = correctIdx.filter((i) => selected.has(i));
  const falsePicks = [...selected].filter((i) => !options[i].correct);

  qsa(".notice-option").forEach((btn) => {
    const i = +btn.dataset.idx;
    const why = qs(".why", btn);
    why.style.display = selected.has(i) ? "block" : "none";
    btn.style.borderColor = selected.has(i)
      ? options[i].correct ? "var(--up)" : "var(--down)"
      : "";
  });

  feedback.hidden = false;
  feedback.innerHTML = `
    <h3 style="margin:0 0 8px">${hits.length} of ${correctIdx.length} supported statements found${
      falsePicks.length ? `, ${falsePicks.length} unsupported` : ""
    }</h3>
    <p style="margin:0 0 10px;color:var(--text-2)">
      ${
        falsePicks.length
          ? "Look again at the ones outlined in red — check whether the figures on this page actually say that."
          : hits.length === correctIdx.length
          ? "You found every claim the data supports and avoided the ones it doesn't."
          : "Keep going — there is at least one more thing in these numbers."
      }
    </p>
    <div class="bubble ai show" style="max-width:100%">
      <span class="who">AI Mentor</span>
      Nova's revenue and cash flow both improved while its margin fell and its debt rose sharply.
      Which of those four facts would change your mind if it continued for another two years?
    </div>`;
  feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

qs("#resetNotice").addEventListener("click", () => {
  selected.clear();
  qsa(".notice-option").forEach((btn) => {
    btn.classList.remove("selected");
    btn.setAttribute("aria-checked", "false");
    btn.style.borderColor = "";
    qs(".why", btn).style.display = "none";
  });
  feedback.hidden = true;
  updateCount();
});

/* ---------- Notes, saved locally ---------- */
const NOTES_KEY = "investiq-notes-nova";
const notesPanel = qs("#notesPanel");
const notesInput = qs("#notesInput");
const notesToggle = qs("#notesToggle");
const notesSaved = qs("#notesSaved");

const readNotes = () => {
  try { return localStorage.getItem(NOTES_KEY) || ""; } catch { return ""; }
};

function markSaved(when) {
  notesSaved.textContent = when ? `Saved ${when}` : "Not saved yet";
  notesSaved.className = "badge" + (when ? " up" : "");
}

notesInput.value = readNotes();
markSaved(notesInput.value ? "earlier" : "");
if (notesInput.value) notesPanel.hidden = false, notesToggle.setAttribute("aria-expanded", "true");

notesToggle.addEventListener("click", () => {
  const open = notesPanel.hidden;
  notesPanel.hidden = !open;
  notesToggle.setAttribute("aria-expanded", String(open));
  if (open) notesInput.focus();
});

qs("#notesSave").addEventListener("click", () => {
  try {
    localStorage.setItem(NOTES_KEY, notesInput.value);
    markSaved("just now");
    toast(notesInput.value.trim() ? "Notes saved in this browser." : "Empty note saved.");
  } catch {
    toast("This browser is blocking storage, so the note could not be saved.");
  }
});

qs("#notesClear").addEventListener("click", () => {
  notesInput.value = "";
  try { localStorage.removeItem(NOTES_KEY); } catch { /* ignore */ }
  markSaved("");
  toast("Notes cleared.");
});

initReveal();
wireDemoButtons();
