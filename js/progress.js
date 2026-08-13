/* ============================================================
   InvestIQ — learner progress
   The site is permanently static, so progress lives in the
   browser. This module is the only thing that touches storage.
   ============================================================ */

const KEY = "investiq-progress-v1";

const EMPTY = { lessons: {}, quiz: {}, updated: null };

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    return { ...EMPTY, ...parsed, lessons: parsed.lessons || {}, quiz: parsed.quiz || {} };
  } catch {
    return { ...EMPTY };
  }
}

function write(state) {
  state.updated = new Date().toISOString();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Private mode or storage full: progress is best-effort, never blocking. */
  }
  document.dispatchEvent(new CustomEvent("investiq:progress", { detail: state }));
  return state;
}

/* ---------- Lesson state ----------
   lessons[id] = { step: <furthest step index reached>, done: bool }        */

export function getLesson(id) {
  return read().lessons[id] || { step: 0, done: false };
}

export function saveLessonStep(id, step, totalSteps) {
  const s = read();
  const cur = s.lessons[id] || { step: 0, done: false };
  s.lessons[id] = {
    step: Math.max(cur.step, step),
    done: cur.done || step >= totalSteps - 1,
  };
  return write(s);
}

export function completeLesson(id) {
  const s = read();
  const cur = s.lessons[id] || { step: 0, done: false };
  s.lessons[id] = { ...cur, done: true };
  return write(s);
}

export function isDone(id) {
  return !!read().lessons[id]?.done;
}

/* Percentage through a single lesson, 0–100 */
export function lessonPercent(id, totalSteps) {
  const l = getLesson(id);
  if (l.done) return 100;
  if (!totalSteps) return 0;
  return Math.min(99, Math.round((l.step / (totalSteps - 1)) * 100));
}

/* ---------- Quiz answers ----------
   quiz[lessonId:stepIndex] = { picked, correct }                          */

export function saveQuiz(lessonId, stepIndex, picked, correct) {
  const s = read();
  s.quiz[`${lessonId}:${stepIndex}`] = { picked, correct };
  return write(s);
}

export function getQuiz(lessonId, stepIndex) {
  return read().quiz[`${lessonId}:${stepIndex}`] || null;
}

/* ---------- Aggregates ---------- */

/* Level progress from the lessons that actually exist in that level */
export function levelPercent(lessonList) {
  if (!lessonList.length) return 0;
  const done = lessonList.filter((l) => isDone(l.id)).length;
  return Math.round((done / lessonList.length) * 100);
}

export function countDone(lessonList) {
  return lessonList.filter((l) => isDone(l.id)).length;
}

/* Skill score: lessons finished carry most of it, quiz accuracy the rest.
   Honest by construction — an untouched account scores 0, not 82. */
export function skillScore(allLessons) {
  const s = read();
  const total = allLessons.length || 1;
  const done = allLessons.filter((l) => s.lessons[l.id]?.done).length;

  const answers = Object.values(s.quiz);
  const correct = answers.filter((a) => a.correct).length;
  const accuracy = answers.length ? correct / answers.length : 0;

  const completion = (done / total) * 70;
  const reasoning = answers.length ? accuracy * 30 : 0;
  return {
    score: Math.round(completion + reasoning),
    done,
    total,
    answered: answers.length,
    correct,
    accuracy: Math.round(accuracy * 100),
  };
}

/* First unfinished lesson — what "Continue" should open */
export function nextLesson(allLessons) {
  const s = read();
  const started = allLessons.find((l) => s.lessons[l.id] && !s.lessons[l.id].done);
  if (started) return started;
  return allLessons.find((l) => !s.lessons[l.id]?.done) || null;
}

export function resetAll() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  document.dispatchEvent(new CustomEvent("investiq:progress", { detail: { ...EMPTY } }));
}

export function hasAnyProgress() {
  const s = read();
  return Object.keys(s.lessons).length > 0;
}
