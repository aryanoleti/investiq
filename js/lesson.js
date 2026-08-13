/* ============================================================
   InvestIQ — lesson player
   Renders one step at a time, gates quizzes, and records
   progress locally.
   ============================================================ */
import { boot, qs, qsa, icon, reducedMotion } from "./app.js";
import { lineChart, barChart, donutChart } from "./charts.js";
import { lessonById, neighbours, lessonsForLevel } from "./curriculum.js";
import { saveLessonStep, completeLesson, getLesson, saveQuiz, getQuiz } from "./progress.js";

boot({ active: "Learn" });
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

/* Hash first: some static hosts redirect `/lesson.html` to `/lesson` and drop
   the query string in the process. A fragment always survives that. */
function currentLessonId() {
  const fromHash = decodeURIComponent(location.hash.replace(/^#/, "")).trim();
  if (fromHash) return fromHash;
  return new URLSearchParams(location.search).get("id") || "";
}

const lesson = lessonById[currentLessonId()];

if (!lesson) {
  qs("#notFound").hidden = false;
} else {
  qs("#player").hidden = false;
  startLesson(lesson);
}

/* Moving between lessons only changes the fragment, so reload on that */
window.addEventListener("hashchange", () => location.reload());

/* Number formats a step can ask for, kept out of the content files */
const FORMATS = {
  int: (v) => Math.round(v).toLocaleString("en-IN"),
  pct1: (v) => v.toFixed(1) + "%",
  rupee0: (v) => "₹" + Math.round(v).toLocaleString("en-IN"),
  rupee2: (v) => "₹" + v.toFixed(2),
  mult1: (v) => v.toFixed(1) + "×",
  mult2: (v) => v.toFixed(2) + "×",
};

function startLesson(lsn) {
  const steps = lsn.steps;
  const total = steps.length;
  const { prev: prevLesson, next: nextLesson, index } = neighbours(lsn.id);
  const posInLevel = lessonsForLevel(lsn.level).findIndex((l) => l.id === lsn.id) + 1;

  qs("#lessonTitle").textContent = lsn.title;
  qs("#lessonGoal").textContent = lsn.goal;
  qs("#lessonMins").textContent = `${lsn.mins} min`;
  qs("#lessonEyebrow").textContent = `Level ${lsn.level} · Lesson ${posInLevel}`;
  document.title = `${lsn.title} — InvestIQ`;

  /* Resume where the learner left off */
  const saved = getLesson(lsn.id);
  let i = Math.min(saved.step || 0, total - 1);

  const host = qs("#stepHost");
  const prevBtn = qs("#prevBtn");
  const nextBtn = qs("#nextBtn");

  function render() {
    const step = steps[i];
    host.innerHTML = "";
    host.appendChild(buildStep(step, lsn, i));

    qs("#stepLabel").textContent = `Step ${i + 1} of ${total}`;
    const pct = Math.round(((i + 1) / total) * 100);
    qs("#stepPct").textContent = pct + "%";
    qs("#lessonProgress").style.width = pct + "%";

    prevBtn.disabled = i === 0;
    nextBtn.textContent = i === total - 1 ? "Finish lesson" : "Next";

    /* A quiz must be answered before moving on */
    if (step.type === "quiz" && !getQuiz(lsn.id, i)) {
      nextBtn.disabled = true;
      nextBtn.title = "Answer the question to continue";
    } else {
      nextBtn.disabled = false;
      nextBtn.removeAttribute("title");
    }

    saveLessonStep(lsn.id, i, total);
    host.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
  }

  prevBtn.addEventListener("click", () => { if (i > 0) { i--; render(); } });

  nextBtn.addEventListener("click", () => {
    if (i < steps.length - 1) { i++; render(); return; }
    finish();
  });

  /* Answering a quiz unlocks Next */
  host.addEventListener("investiq:answered", () => {
    nextBtn.disabled = false;
    nextBtn.removeAttribute("title");
  });

  function finish() {
    completeLesson(lsn.id);

    const quizSteps = steps.map((s, idx) => ({ s, idx })).filter((x) => x.s.type === "quiz");
    const answers = quizSteps.map((x) => getQuiz(lsn.id, x.idx)).filter(Boolean);
    const right = answers.filter((a) => a.correct).length;

    qs("#completionScore").textContent = answers.length
      ? `You answered ${right} of ${answers.length} question${answers.length > 1 ? "s" : ""} correctly on the first try.`
      : "Progress saved.";

    const btn = qs("#nextLessonBtn");
    if (nextLesson) {
      btn.href = `lesson.html#${nextLesson.id}`;
      btn.textContent = `Next: ${nextLesson.title}`;
    } else {
      btn.href = "learn.html";
      btn.textContent = "Back to curriculum";
    }

    qs("#completion").hidden = false;
    qs("#completion").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
  }

  /* Keyboard: left/right move between steps */
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("button, input, a")) return;
    if (e.key === "ArrowRight" && !nextBtn.disabled) nextBtn.click();
    if (e.key === "ArrowLeft" && !prevBtn.disabled) prevBtn.click();
  });

  render();
}

/* ---------- Step renderers ---------- */
function buildStep(step, lsn, index) {
  const frag = document.createDocumentFragment();

  if (step.title) {
    const h = document.createElement("h2");
    h.style.cssText = "margin:0 0 14px;font-size:1.35rem";
    h.textContent = step.title;
    frag.appendChild(h);
  }

  const paragraphs = (arr) => {
    arr.forEach((t) => {
      const p = document.createElement("p");
      p.style.cssText = "font-size:1.02rem;line-height:1.72;color:var(--text-2);margin:0 0 14px";
      p.textContent = t;
      frag.appendChild(p);
    });
  };

  if (step.type === "read") {
    paragraphs(step.body);
    if (step.aside) frag.appendChild(buildAside(step.aside));
  }

  if (step.type === "chart") {
    const box = document.createElement("div");
    box.className = "chart-box";
    box.style.cssText = "margin:4px 0 10px";
    frag.appendChild(box);

    if (step.caption) {
      const cap = document.createElement("p");
      cap.style.cssText = "font-size:.84rem;color:var(--text-3);margin:0 0 18px";
      cap.textContent = step.caption;
      frag.appendChild(cap);
    }
    if (step.body) paragraphs(step.body);

    /* Chart needs a measured container, so draw after it is in the DOM */
    queueMicrotask(() => drawChart(box, step.chart));
  }

  if (step.type === "table") {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.style.margin = "0 0 18px";
    /* Right-align a column only if its values are actually numeric */
    const numericCol = step.columns.map((_, ci) =>
      ci > 0 && step.rows.every((r) => /^[₹(–—-]?[\d,.]/.test(String(r[ci]).trim()) || r[ci] === "")
    );

    const t = document.createElement("table");
    t.className = "data";
    t.innerHTML = `
      <thead><tr>${step.columns
        .map((c, ci) => `<th scope="col"${numericCol[ci] ? ' class="num"' : ""}>${c}</th>`)
        .join("")}</tr></thead>
      <tbody>${step.rows
        .map((r) => `<tr>${r
          .map((cell, ci) => {
            const cls = numericCol[ci] ? ' class="num"' : "";
            const style = ci === 0 ? ' style="font-weight:600"' : "";
            return `<td${cls}${style}>${cell}</td>`;
          })
          .join("")}</tr>`)
        .join("")}</tbody>`;
    wrap.appendChild(t);
    frag.appendChild(wrap);
    if (step.body) paragraphs(step.body);
    if (step.aside) frag.appendChild(buildAside(step.aside));
  }

  if (step.type === "quiz") frag.appendChild(buildQuiz(step, lsn, index));

  if (step.type === "recap") {
    const intro = document.createElement("p");
    intro.style.cssText = "font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);margin:0 0 14px";
    intro.textContent = "What to take away";
    frag.appendChild(intro);

    const ul = document.createElement("ul");
    ul.style.cssText = "margin:0;padding:0;list-style:none;display:grid;gap:12px";
    step.points.forEach((pt) => {
      const li = document.createElement("li");
      li.style.cssText = "display:flex;gap:12px;align-items:flex-start;font-size:1.02rem;line-height:1.6";
      li.innerHTML = `<span style="flex:none;width:24px;height:24px;border-radius:8px;background:var(--mint-soft);
        color:var(--mint);display:flex;align-items:center;justify-content:center;margin-top:2px">${icon("check", 14)}</span>
        <span>${pt}</span>`;
      ul.appendChild(li);
    });
    frag.appendChild(ul);
  }

  return frag;
}

function buildAside(aside) {
  const box = document.createElement("div");
  box.className = "lesson-aside";
  box.innerHTML = `
    <p class="aside-title">${aside.title}</p>
    <p class="aside-text">${aside.text}</p>`;
  return box;
}

function buildQuiz(step, lsn, index) {
  const wrap = document.createElement("div");
  const existing = getQuiz(lsn.id, index);

  const q = document.createElement("p");
  q.style.cssText = "font-size:1.1rem;font-weight:600;line-height:1.55;margin:0 0 6px";
  q.textContent = step.question;

  const hint = document.createElement("p");
  hint.style.cssText = "font-size:.82rem;color:var(--text-3);margin:0 0 18px";
  hint.textContent = "Pick one. You'll see why each answer works or doesn't.";

  wrap.appendChild(q);
  wrap.appendChild(hint);

  const group = document.createElement("div");
  group.setAttribute("role", "radiogroup");
  group.setAttribute("aria-label", step.question);
  group.style.cssText = "display:grid;gap:12px";

  const buttons = step.options.map((opt, oi) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quiz-option";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.innerHTML = `
      <span class="quiz-marker" aria-hidden="true">${String.fromCharCode(65 + oi)}</span>
      <span class="quiz-body">
        <span class="quiz-text">${opt.text}</span>
        <span class="quiz-why" hidden>${opt.why}</span>
      </span>`;
    b.addEventListener("click", () => answer(oi));
    group.appendChild(b);
    return b;
  });

  wrap.appendChild(group);

  const verdict = document.createElement("p");
  verdict.className = "quiz-verdict";
  verdict.hidden = true;
  wrap.appendChild(verdict);

  function answer(picked) {
    const correct = !!step.options[picked].correct;
    /* Only the first attempt is recorded, so the score means something */
    if (!getQuiz(lsn.id, index)) saveQuiz(lsn.id, index, picked, correct);
    paint(picked);
    wrap.dispatchEvent(new CustomEvent("investiq:answered", { bubbles: true }));
  }

  function paint(picked) {
    buttons.forEach((b, oi) => {
      const isPicked = oi === picked;
      const isCorrect = !!step.options[oi].correct;
      b.classList.toggle("picked", isPicked);
      b.classList.toggle("correct", isCorrect && (isPicked || picked !== null));
      b.classList.toggle("wrong", isPicked && !isCorrect);
      b.setAttribute("aria-checked", String(isPicked));
      b.disabled = true;
      qs(".quiz-why", b).hidden = !(isPicked || isCorrect);
    });

    const wasRight = !!step.options[picked].correct;
    verdict.hidden = false;
    verdict.className = "quiz-verdict " + (wasRight ? "good" : "bad");
    verdict.textContent = wasRight
      ? "Correct — that's the reasoning we're after."
      : "Not quite. The correct answer is marked, with the reasoning under each option.";
  }

  if (existing) paint(existing.picked);

  return wrap;
}

/* ---------- Chart spec → chart component ---------- */
function drawChart(box, spec) {
  const fmt = FORMATS[spec.valueFormat] || ((v) => v);
  const common = {
    data: spec.data,
    label: spec.label,
    valueFormat: fmt,
    seriesIndex: spec.seriesIndex || 1,
  };
  if (spec.kind === "line") {
    lineChart(box, { ...common, height: spec.height || 260, zeroBase: !!spec.zeroBase });
  } else if (spec.kind === "bar") {
    barChart(box, { ...common, height: spec.height || 250 });
  } else if (spec.kind === "donut") {
    donutChart(box, {
      data: spec.data, size: spec.size || 230,
      centerValue: spec.centerValue || "", centerLabel: spec.centerLabel || "",
    });
    if (spec.data.some((d) => d.label)) {
      const legend = document.createElement("div");
      legend.className = "legend";
      const color = (i) =>
        getComputedStyle(document.documentElement).getPropertyValue(`--series-${i}`).trim();
      legend.innerHTML = spec.data
        .map((d, di) => `<span class="legend-item"><span class="swatch"
          style="background:${color(d.series || di + 1)}"></span>${d.label} ${d.value}%</span>`)
        .join("");
      box.appendChild(legend);
    }
  }
}
