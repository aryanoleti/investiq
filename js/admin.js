/* ============================================================
   InvestIQ — Admin panel (mock auth, mock data)
   ============================================================ */
import {
  initTheme, qs, qsa, icon, toast, wireDemoButtons, initCounters, initProgressBars, downloadCSV,
} from "./app.js";
import { lineChart, barChart, hBarChart } from "./charts.js";
import {
  adminStats, adminLearners, adminCourses, adminSimulations,
  adminMentorStats, adminAnalytics, mentorScript,
} from "./data.js";

initTheme();
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 19)));
qsa("[data-theme-toggle]").forEach((b) =>
  b.addEventListener("click", async () => {
    const { toggleTheme } = await import("./app.js");
    toggleTheme();
  })
);

/* ---------- Panel switching ---------- */
const PANEL_META = {
  overview:    ["Overview", "Platform health across all learners. All figures are mock data."],
  learners:    ["Learners", "Every learner, their level, progress and simulation state."],
  courses:     ["Courses", "Create, edit and publish course content. Controls are illustrative."],
  simulations: ["Simulations", "Running simulations, scheduled events and the fictional company universe."],
  mentor:      ["AI Mentor", "What the mentor asks, and where learners struggle most."],
  analytics:   ["Analytics", "Progression, completion, scores and simulation outcomes."],
};

qsa(".admin-nav-btn[data-panel]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const key = btn.dataset.panel;
    qsa(".admin-nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    qsa(".admin-panel").forEach((p) => {
      const on = p.id === "panel-" + key;
      p.classList.toggle("active", on);
      p.hidden = !on;
    });
    qs("#panelTitle").textContent = PANEL_META[key][0];
    qs("#panelSub").textContent = PANEL_META[key][1];
    window.scrollTo({ top: 0, behavior: "smooth" });
    drawPanel(key);
  })
);

/* ---------- Overview KPIs ---------- */
qs("#adminKpis").innerHTML = adminStats
  .map(
    (s) => `
  <div class="card kpi">
    <p class="kpi-label">${s.label}</p>
    <p class="kpi-value"><span data-count="${s.value}">${s.value.toLocaleString("en-IN")}</span>${s.suffix || ""}</p>
    <p class="kpi-sub">${s.sub}</p>
  </div>`
  )
  .join("");

/* ---------- Learners table ---------- */
const simPill = (s) =>
  `<span class="status-pill ${s}">${s === "live" ? "Running" : s === "paused" ? "Paused" : "Not started"}</span>`;

function renderLearners(rows) {
  qs("#learnerRows").innerHTML = rows
    .map(
      (l) => `
    <tr>
      <td>
        <span class="co-cell">
          <span style="width:32px;height:32px;border-radius:50%;background:var(--primary-soft);color:var(--primary-ink);
                       display:inline-flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:800;flex:none">
            ${l.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
          </span>
          <span>
            <span style="display:block">${l.name}</span>
            <span style="display:block;font-size:.78rem;color:var(--text-3);font-weight:400">${l.email}</span>
          </span>
        </span>
      </td>
      <td class="num">${l.level}</td>
      <td style="min-width:150px">
        <span style="display:flex;align-items:center;gap:10px">
          <span class="progress" style="flex:1;min-width:70px">
            <span class="progress-fill" data-progress="${l.progress}" style="display:block"></span>
          </span>
          <span style="font-variant-numeric:tabular-nums;font-size:.85rem;color:var(--text-2)">${l.progress}%</span>
        </span>
      </td>
      <td class="num" style="font-weight:700">${l.score}</td>
      <td>${simPill(l.sim)}</td>
      <td style="color:var(--text-2)">${l.active}</td>
    </tr>`
    )
    .join("");
  qs("#learnerCount").textContent = `Showing ${rows.length} of ${adminLearners.length} learners`;
  initProgressBars(qs("#learnerRows"));
}
renderLearners(adminLearners);

let filter = "all";
let search = "";
const applyLearnerFilters = () => {
  const rows = adminLearners.filter((l) => {
    const byFilter =
      filter === "all" ? true : filter === "live" ? l.sim === "live" : l.sim !== "live";
    const bySearch =
      !search || (l.name + " " + l.email).toLowerCase().includes(search.toLowerCase());
    return byFilter && bySearch;
  });
  renderLearners(rows);
};

qsa("[data-filter]").forEach((btn) =>
  btn.addEventListener("click", () => {
    qsa("[data-filter]").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    filter = btn.dataset.filter;
    applyLearnerFilters();
  })
);
qs("#learnerSearch").addEventListener("input", (e) => {
  search = e.target.value;
  applyLearnerFilters();
});

/* Export the currently filtered rows — a real file, generated in the browser */
qs("#exportBtn").addEventListener("click", () => {
  const rows = adminLearners.filter((l) => {
    const byFilter = filter === "all" ? true : filter === "live" ? l.sim === "live" : l.sim !== "live";
    const bySearch = !search || (l.name + " " + l.email).toLowerCase().includes(search.toLowerCase());
    return byFilter && bySearch;
  });
  const header = ["Learner", "Email", "Level", "Progress %", "Skill score", "Simulation", "Last active"];
  const body = rows.map((l) => [l.name, l.email, l.level, l.progress, l.score, l.sim, l.active]);
  downloadCSV(`investiq-learners-${new Date().toISOString().slice(0, 10)}.csv`, [header, ...body]);
  toast(`Exported ${rows.length} learner${rows.length === 1 ? "" : "s"} to CSV.`);
});

/* ---------- Courses table ---------- */
qs("#courseRows").innerHTML = adminCourses
  .map(
    (c, i) => `
  <tr>
    <td style="font-weight:600">${c.title}</td>
    <td class="num">${c.level}</td>
    <td class="num">${c.lessons}</td>
    <td class="num">${c.enrolled.toLocaleString("en-IN")}</td>
    <td style="min-width:140px">
      <span style="display:flex;align-items:center;gap:10px">
        <span class="progress" style="flex:1;min-width:60px">
          <span class="progress-fill" data-progress="${c.completion}" style="display:block"></span>
        </span>
        <span style="font-variant-numeric:tabular-nums;font-size:.85rem;color:var(--text-2)">${c.completion}%</span>
      </span>
    </td>
    <td><span class="badge ${c.status === "Published" ? "up" : ""}">${c.status}</span></td>
    <td>
      <span style="display:flex;gap:6px">
        <button class="chip-btn btn-sm" type="button" data-demo="Lessons are written as files in js/content — see the README for how to add one.">Edit</button>
        <button class="chip-btn btn-sm" type="button" data-course="${i}">${c.status === "Published" ? "Unpublish" : "Publish"}</button>
      </span>
    </td>
  </tr>`
  )
  .join("");

qsa("[data-course]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const c = adminCourses[+btn.dataset.course];
    const publishing = c.status !== "Published";
    c.status = publishing ? "Published" : "Draft";
    btn.textContent = publishing ? "Unpublish" : "Publish";
    const badge = btn.closest("tr").querySelector(".badge");
    badge.textContent = c.status;
    badge.className = "badge" + (publishing ? " up" : "");
    toast(`"${c.title}" marked ${c.status.toLowerCase()} — demo only, nothing is saved.`);
  })
);

/* ---------- Simulations ---------- */
const simRowsHtml = adminSimulations.active
  .map(
    (s) => `
  <tr>
    <td style="font-weight:600">${s.id}</td>
    <td>${s.scenario}</td>
    <td class="num">${s.learners}</td>
    <td style="color:var(--text-2)">${s.started}</td>
    <td>${simPill(s.status)}</td>
  </tr>`
  )
  .join("");
qs("#simRows").innerHTML = simRowsHtml;

qs("#ovSims").innerHTML = adminSimulations.active
  .map(
    (s) => `<tr>
    <td style="font-weight:600">${s.id}</td><td>${s.scenario}</td>
    <td class="num">${s.learners}</td><td>${simPill(s.status)}</td>
  </tr>`
  )
  .join("");

qs("#upcomingRows").innerHTML = adminSimulations.upcoming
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

qs("#companyRows").innerHTML = adminSimulations.companies
  .map(
    (c) => `<tr>
    <td style="font-weight:600">${c.name}</td>
    <td style="color:var(--text-2)">${c.sector}</td>
    <td>${c.volatility}</td>
    <td>${
      c.trend === "Up" ? '<span class="delta up">Up</span>'
      : c.trend === "Down" ? '<span class="delta down">Down</span>'
      : '<span style="color:var(--text-3)">Flat</span>'
    }</td>
  </tr>`
  )
  .join("");

const conditions = [
  { label: "Market trend", value: "Steady growth", note: "Simulated drift +0.4%/month" },
  { label: "Volatility level", value: "Medium", note: "Std. deviation 3.2%/month" },
  { label: "Event frequency", value: "2 per month", note: "Across all sectors" },
  { label: "Crash probability", value: "4%", note: "Per simulated quarter" },
];
qs("#conditionRows").innerHTML = conditions
  .map(
    (c) => `
  <div class="achievement">
    <div style="flex:1">
      <p style="margin:0;font-weight:600;font-size:.93rem">${c.label}</p>
      <p style="margin:0;font-size:.82rem;color:var(--text-3)">${c.note}</p>
    </div>
    <span class="badge primary">${c.value}</span>
    <button class="chip-btn btn-sm" type="button"
            data-demo="These illustrate the engine's inputs. The live engine runs on the simulator page.">Adjust</button>
  </div>`
  )
  .join("");

/* ---------- Mentor sample chat ---------- */
qs("#adminChat").innerHTML = mentorScript
  .map(
    (m) => `
  <div class="bubble ${m.who === "ai" ? "ai" : "me"} show">
    <span class="who">${m.who === "ai" ? "AI Mentor" : "Learner"}</span>${m.text}
  </div>`
  )
  .join("");

/* ---------- Charts, drawn lazily per panel ---------- */
const drawn = new Set();
function drawPanel(key) {
  if (drawn.has(key)) return;
  drawn.add(key);

  if (key === "overview") {
    lineChart(qs("#ovProgression"), {
      data: adminAnalytics.progression, height: 220, label: "Index", seriesIndex: 1,
      valueFormat: (v) => Math.round(v),
    });
    barChart(qs("#ovCompletion"), {
      data: adminAnalytics.completionByLevel, height: 220, label: "Completion", seriesIndex: 2,
      valueFormat: (v) => Math.round(v) + "%",
    });
    hBarChart(qs("#ovMistakes"), { data: adminMentorStats.mistakes, seriesIndex: 3, label: "Share" });
  }

  if (key === "mentor") {
    hBarChart(qs("#mentorMistakes"), { data: adminMentorStats.mistakes, seriesIndex: 3, label: "Share" });
    hBarChart(qs("#mentorConcepts"), { data: adminMentorStats.hardestConcepts, seriesIndex: 1, label: "Needed retry" });
    initCounters();
  }

  if (key === "analytics") {
    lineChart(qs("#anProgression"), {
      data: adminAnalytics.progression, height: 230, label: "Index", seriesIndex: 1,
      valueFormat: (v) => Math.round(v),
    });
    barChart(qs("#anCompletion"), {
      data: adminAnalytics.completionByLevel, height: 230, label: "Completion", seriesIndex: 2,
      valueFormat: (v) => Math.round(v) + "%",
    });
    barChart(qs("#anScores"), {
      data: adminAnalytics.scoreDistribution, height: 230, label: "Learners", seriesIndex: 4,
      valueFormat: (v) => Math.round(v) + "%",
    });
    barChart(qs("#anSimPerf"), {
      data: [
        { label: "Steady", value: 6.4 }, { label: "Volatile", value: 3.1 },
        { label: "Rotation", value: 4.8 }, { label: "Recession", value: -2.6 },
      ],
      height: 230, label: "Median return", seriesIndex: 5,
      valueFormat: (v) => v.toFixed(1) + "%",
    });
  }
}
drawPanel("overview");

initCounters();
initProgressBars();
wireDemoButtons();
