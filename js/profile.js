/* ============================================================
   InvestIQ — Investor profile wizard
   ============================================================ */
import { boot, qs, qsa, icon } from "./app.js";
import { profileQuestions, profileResult } from "./data.js";

boot();
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 40)));

const answers = new Array(profileQuestions.length).fill(null);
let step = 0;

/* Build every question up front; show one at a time. */
qs("#questions").innerHTML = profileQuestions
  .map(
    (q, qi) => `
  <fieldset class="qstep${qi === 0 ? " active" : ""}" data-step="${qi}" style="border:0;padding:0;margin:0">
    <legend style="padding:0;font-size:clamp(1.3rem,2.6vw,1.7rem);font-weight:800;letter-spacing:-.02em">
      ${q.q}
    </legend>
    <p style="color:var(--text-2);margin:8px 0 0">${q.help}</p>
    <div class="option-grid" role="radiogroup" aria-label="${q.q}">
      ${q.options
        .map(
          (o, oi) => `
        <button class="option-card" type="button" role="radio" aria-checked="false"
                data-q="${qi}" data-o="${oi}">
          <span class="opt-title">
            <span style="color:var(--primary-ink);display:inline-flex">${icon(o.icon, 20)}</span>
            ${o.title}
          </span>
          <span class="opt-desc">${o.desc}</span>
        </button>`
        )
        .join("")}
    </div>
  </fieldset>`
  )
  .join("");

const stepNodes = qsa(".qstep");
const backBtn = qs("#backBtn");
const nextBtn = qs("#nextBtn");

function show(i) {
  step = i;
  stepNodes.forEach((n) => n.classList.toggle("active", +n.dataset.step === i));
  qs("#stepCounter").textContent = `Question ${i + 1} of ${profileQuestions.length}`;
  qs("#wizardProgress").style.width = ((i + 1) / profileQuestions.length) * 100 + "%";
  backBtn.disabled = i === 0;
  nextBtn.disabled = answers[i] === null;
  nextBtn.textContent = i === profileQuestions.length - 1 ? "See my profile" : "Next";
  const first = qs(`.qstep[data-step="${i}"] .option-card`);
  first?.focus({ preventScroll: true });
}

qsa(".option-card").forEach((btn) =>
  btn.addEventListener("click", () => {
    const qi = +btn.dataset.q;
    answers[qi] = +btn.dataset.o;
    qsa(`.option-card[data-q="${qi}"]`).forEach((b) => {
      b.classList.remove("selected");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("selected");
    btn.setAttribute("aria-checked", "true");
    nextBtn.disabled = false;
  })
);

backBtn.addEventListener("click", () => show(Math.max(0, step - 1)));

nextBtn.addEventListener("click", () => {
  if (step < profileQuestions.length - 1) { show(step + 1); return; }
  finish();
});

function finish() {
  qs("#wizard").hidden = true;
  const result = qs("#result");
  result.hidden = false;
  qs("#resultTitle").textContent = profileResult.title;
  qs("#resultSummary").textContent = profileResult.summary;
  qs("#resultTraits").innerHTML = profileResult.traits
    .map(
      (t) => `
    <div class="card" style="box-shadow:none;background:var(--surface-2)">
      <p style="margin:0;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3)">
        ${t.label}
      </p>
      <p style="margin:4px 0 0;font-size:1.15rem;font-weight:700">${t.value}</p>
    </div>`
    )
    .join("");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

qs("#retakeBtn").addEventListener("click", () => {
  answers.fill(null);
  qsa(".option-card").forEach((b) => {
    b.classList.remove("selected");
    b.setAttribute("aria-checked", "false");
  });
  qs("#result").hidden = true;
  qs("#wizard").hidden = false;
  show(0);
  qs("#wizard").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* Arrow-key navigation inside a radiogroup */
qsa('[role="radiogroup"]').forEach((group) =>
  group.addEventListener("keydown", (e) => {
    const cards = qsa(".option-card", group);
    const i = cards.indexOf(document.activeElement);
    if (i < 0) return;
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    cards[(i + map[e.key] + cards.length) % cards.length].focus();
  })
);

show(0);
