/* ============================================================
   InvestIQ — Learner dashboard
   ============================================================ */
import { boot, qs, qsa, icon, wireDemoButtons, initReveal, initProgressBars } from "./app.js";
import { lineChart, donutChart } from "./charts.js";
import { portfolio, adminSimulations } from "./data.js";
import { allLessons, levelMeta, lessonsForLevel, totals } from "./curriculum.js";
import { isDone, countDone, levelPercent, lessonPercent, getLesson, skillScore, nextLesson } from "./progress.js";

boot();
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

/* ---------- Real learning progress ---------- */
function currentLevel() {
  for (const lvl of levelMeta) {
    if (!lvl.written) continue;
    const items = lessonsForLevel(lvl.n);
    if (items.some((l) => !isDone(l.id))) return lvl;
  }
  return levelMeta[2];
}

function paintLearning() {
  const lvl = currentLevel();
  const items = lessonsForLevel(lvl.n);
  const pct = levelPercent(items);
  const s = skillScore(allLessons);
  const next = nextLesson(allLessons);

  qs("#levelTitle").textContent = `Level ${lvl.n} — ${lvl.title}`;
  qs("#levelDesc").textContent = lvl.desc;
  qs("#levelBadge").textContent = `${pct}% complete`;
  qs("#levelBar").style.width = pct + "%";
  qs("#levelCount").textContent = `${countDone(items)} of ${items.length} lessons in this level`;

  const cont = qs("#continueBlock");
  if (next) {
    const inLesson = lessonPercent(next.id, next.steps.length);
    const started = getLesson(next.id).step > 0;
    cont.innerHTML = `
      <span class="icon-chip" style="margin:0;background:var(--primary);color:#fff">${icon("play", 22)}</span>
      <div style="flex:1;min-width:220px">
        <p style="margin:0;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);font-weight:700">
          ${started ? "Continue learning" : "Up next"}
        </p>
        <p style="margin:2px 0 8px;font-size:1.15rem;font-weight:700">${next.title}</p>
        <div class="progress" style="max-width:340px"><div class="progress-fill" style="width:${inLesson}%"></div></div>
        <p style="margin:6px 0 0;font-size:.84rem;color:var(--text-2)">
          ${next.mins} min${started ? ` · ${inLesson}% complete` : ""}
        </p>
      </div>
      <a class="btn btn-primary" href="lesson.html#${next.id}">${started ? "Resume" : "Start"}</a>`;
  } else {
    cont.innerHTML = `
      <span class="icon-chip mint" style="margin:0">${icon("award", 22)}</span>
      <div style="flex:1;min-width:220px">
        <p style="margin:0;font-size:1.1rem;font-weight:700">All ${totals.lessons} written lessons complete</p>
        <p style="margin:4px 0 0;font-size:.88rem;color:var(--text-2)">Levels 4–7 are still being written.</p>
      </div>
      <a class="btn btn-secondary" href="simulator.html">Practise</a>`;
  }

  /* Skill score is earned, not asserted */
  qs("#skillValue").textContent = s.score;
  qs("#skillSub").textContent = s.answered
    ? `${s.done} of ${s.total} lessons · ${s.correct}/${s.answered} questions correct`
    : "Complete lessons and answer questions to build this";

  qs("#skillBars").innerHTML = [
    { label: "Lessons completed", value: Math.round((s.done / s.total) * 100) },
    { label: "Question accuracy", value: s.answered ? s.accuracy : 0 },
    { label: "Level 1 — Foundations", value: levelPercent(lessonsForLevel(1)) },
    { label: "Level 2 — Companies", value: levelPercent(lessonsForLevel(2)) },
    { label: "Level 3 — Ratios", value: levelPercent(lessonsForLevel(3)) },
  ]
    .map(
      (m) => `
    <div class="metric-row" style="margin-bottom:14px">
      <div class="metric-top" style="font-size:.86rem"><span>${m.label}</span><span class="val">${m.value}%</span></div>
      <div class="progress"><div class="progress-fill" data-progress="${m.value}"></div></div>
    </div>`
    )
    .join("");

  paintAchievements(s);
  initProgressBars();
}

/* Achievements unlock from real progress */
function paintAchievements(s) {
  const list = [
    { title: "First lesson finished", sub: "Completed any lesson", icon: "play", got: s.done >= 1 },
    { title: "Financial Foundations", sub: "All 5 Level 1 lessons", icon: "award", got: levelPercent(lessonsForLevel(1)) === 100 },
    { title: "Understanding Companies", sub: "All 4 Level 2 lessons", icon: "book", got: levelPercent(lessonsForLevel(2)) === 100 },
    { title: "Reading the Numbers", sub: "All 6 Level 3 lessons", icon: "chart", got: levelPercent(lessonsForLevel(3)) === 100 },
    { title: "Sharp reasoning", sub: "80%+ accuracy over 5+ questions", icon: "brain", got: s.answered >= 5 && s.accuracy >= 80 },
  ];

  qs("#achievements").innerHTML = list
    .map(
      (a) => `
    <div class="achievement" style="${a.got ? "" : "opacity:.5"}">
      <span class="ach-icon" style="${a.got ? "" : "background:var(--surface-2);color:var(--text-3)"}">
        ${a.got ? icon(a.icon, 19) : icon("lock", 17)}
      </span>
      <div style="flex:1">
        <p style="margin:0;font-weight:600;font-size:.94rem">${a.title}</p>
        <p style="margin:0;font-size:.82rem;color:var(--text-3)">${a.sub}</p>
      </div>
      ${a.got ? `<span class="badge up">Earned</span>` : ""}
    </div>`
    )
    .join("");
}

paintLearning();
document.addEventListener("investiq:progress", paintLearning);

const seriesColor = (i) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();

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
