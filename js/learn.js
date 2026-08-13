/* ============================================================
   InvestIQ — Learn page
   Everything on this page reflects real, locally-stored progress.
   ============================================================ */
import { boot, qs, qsa, icon, toast, initProgressBars, initReveal, countUp } from "./app.js";
import { allLessons, levelMeta, lessonsForLevel, totals } from "./curriculum.js";
import {
  isDone, lessonPercent, getLesson, levelPercent, countDone,
  skillScore, nextLesson, resetAll, hasAnyProgress,
} from "./progress.js";
import { glossary } from "./data.js";

boot({ active: "Learn" });
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

/* ---------- Header stats ---------- */
function paintSummary() {
  const s = skillScore(allLessons);
  const pct = Math.round((s.done / s.total) * 100);

  qs("#statProgress").textContent = pct + "%";
  qs("#statLessons").textContent = `${s.done} / ${totals.lessons}`;
  qs("#statMinutes").textContent = totals.minutes + " min";
  qs("#statQuiz").textContent = s.answered ? `${s.correct} / ${s.answered}` : "—";
  qs("#overallBar").style.width = pct + "%";

  const next = nextLesson(allLessons);
  const cont = qs("#continueCard");

  if (!next) {
    cont.innerHTML = `
      <span class="icon-chip mint" style="margin:0">${icon("award", 22)}</span>
      <div style="flex:1;min-width:240px">
        <p class="kpi-label">Curriculum complete</p>
        <h2 style="margin:2px 0 6px;font-size:1.3rem">All ${totals.lessons} written lessons finished</h2>
        <p style="margin:0;color:var(--text-2);font-size:.9rem">
          You answered ${s.correct} of ${s.answered} questions correctly across the whole curriculum.
        </p>
      </div>
      <a class="btn btn-primary" href="simulator.html">Practise in the simulator</a>`;
    return;
  }

  const state = getLesson(next.id);
  const pctInLesson = lessonPercent(next.id, next.steps.length);
  const started = state.step > 0;

  cont.innerHTML = `
    <span class="icon-chip" style="margin:0;background:var(--primary);color:#fff">${icon("play", 22)}</span>
    <div style="flex:1;min-width:240px">
      <p class="kpi-label">${started ? "Continue learning" : "Start here"}</p>
      <h2 style="margin:2px 0 8px;font-size:1.3rem">${next.title}</h2>
      <div class="progress" style="max-width:400px"><div class="progress-fill" style="width:${pctInLesson}%"></div></div>
      <p style="margin:6px 0 0;font-size:.85rem;color:var(--text-2)">
        Level ${next.level} · ${next.mins} min${started ? ` · ${pctInLesson}% complete` : ""}
      </p>
    </div>
    <a class="btn btn-primary" href="lesson.html#${next.id}">${started ? "Resume" : "Start lesson"}</a>`;
}

/* ---------- Level list ---------- */
function paintLevels() {
  qs("#levelList").innerHTML = levelMeta
    .map((lvl) => {
      const items = lessonsForLevel(lvl.n);
      const done = countDone(items);
      const pct = levelPercent(items);
      const complete = items.length > 0 && done === items.length;
      const open = lvl.written && !complete && done >= 0 && items.some((l) => !isDone(l.id)) && lvl.n === firstUnfinishedLevel();

      const badge = !lvl.written
        ? `<span class="badge">${icon("book", 12)} Being written</span>`
        : complete
        ? `<span class="badge up">${icon("check", 12)} Completed</span>`
        : done > 0
        ? `<span class="badge primary">In progress</span>`
        : `<span class="badge">Not started</span>`;

      const practiceLink = lvl.practiceHref
        ? `<a class="btn btn-secondary btn-sm" href="${lvl.practiceHref}" style="margin-top:16px">
             ${lvl.practiceLabel}</a>`
        : "";

      const body = lvl.written
        ? items
            .map((l) => {
              const d = isDone(l.id);
              const st = getLesson(l.id);
              const started = !d && st.step > 0;
              return `
              <div class="lesson-row ${d ? "done" : started ? "started" : ""}">
                <span class="lesson-state">${d ? icon("check", 15) : started ? icon("play", 12) : icon("book", 14)}</span>
                <span class="lesson-name">
                  ${l.title}
                  ${started ? `<span style="display:block;font-size:.78rem;color:var(--text-3);font-weight:400">
                      ${lessonPercent(l.id, l.steps.length)}% complete</span>` : ""}
                </span>
                <span class="lesson-mins">${l.mins} min</span>
                <a class="chip-btn btn-sm" href="lesson.html#${l.id}">${d ? "Review" : started ? "Resume" : "Start"}</a>
              </div>`;
            })
            .join("") + practiceLink
        : `
          <p style="margin:0 0 12px;color:var(--text-2);font-size:.92rem">
            The lessons for this level are still being written. Here is what they will cover:
          </p>
          ${(lvl.preview || [])
            .map(
              (p) => `<div class="lesson-row" style="opacity:.72">
                <span class="lesson-state">${icon("book", 14)}</span>
                <span class="lesson-name">${p}</span>
                <span class="lesson-mins">Planned</span>
              </div>`
            )
            .join("")}
          ${practiceLink}`;

      return `
      <article class="card level-row ${lvl.written ? "" : "locked"}" style="display:block">
        <button class="lvl-toggle" type="button" aria-expanded="${open}" aria-controls="lvl-${lvl.n}"
                style="all:unset;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;gap:20px;
                       align-items:center;width:100%;box-sizing:border-box">
          <span class="level-chip">${String(lvl.n).padStart(2, "0")}</span>
          <span>
            <span class="level-meta">
              <span style="font-weight:700;font-size:1.05rem">${lvl.title}</span>
              ${badge}
            </span>
            <span style="display:block;margin:6px 0 0;color:var(--text-2);font-size:.92rem">${lvl.desc}</span>
            <span style="display:block;margin-top:8px;font-size:.82rem;color:var(--text-3)">
              ${lvl.written
                ? `${items.length} lessons · ${done} completed${pct ? ` · ${pct}%` : ""}`
                : `${lvl.preview.length} lessons planned`}
            </span>
            ${lvl.written && done > 0
              ? `<span class="progress" style="display:block;margin-top:10px;max-width:340px">
                   <span class="progress-fill" style="display:block;width:${pct}%"></span></span>`
              : ""}
          </span>
          <span class="chev" aria-hidden="true" style="color:var(--text-3);transition:transform .2s ease;
                transform:rotate(${open ? 90 : 0}deg)">${icon("arrowRight", 20)}</span>
        </button>
        <div id="lvl-${lvl.n}" class="lvl-body" ${open ? "" : "hidden"}
             style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border)">${body}</div>
      </article>`;
    })
    .join("");

  qsa(".lvl-toggle").forEach((btn) =>
    btn.addEventListener("click", () => {
      const body = qs("#" + btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      body.hidden = open;
      qs(".chev", btn).style.transform = `rotate(${open ? 0 : 90}deg)`;
    })
  );
}

function firstUnfinishedLevel() {
  for (const lvl of levelMeta) {
    if (!lvl.written) continue;
    const items = lessonsForLevel(lvl.n);
    if (items.some((l) => !isDone(l.id))) return lvl.n;
  }
  return 1;
}

/* ---------- Glossary ---------- */
qs("#glossaryList").innerHTML = glossary
  .map(
    (g) => `
  <div class="card hoverable reveal">
    <h3 style="margin:0 0 6px;font-size:1.02rem">${g.term}</h3>
    <p style="margin:0;color:var(--text-2);font-size:.93rem">${g.def}</p>
  </div>`
  )
  .join("");

/* ---------- Reset ---------- */
function paintReset() {
  qs("#resetWrap").hidden = !hasAnyProgress();
}

qs("#resetBtn").addEventListener("click", () => {
  if (!confirm("Clear all lesson progress stored in this browser?")) return;
  resetAll();
  paintAll();
  toast("Progress cleared.");
});

function paintAll() {
  paintSummary();
  paintLevels();
  paintReset();
  initReveal();
  initProgressBars();
}

paintAll();
document.addEventListener("investiq:progress", paintAll);
