/* ============================================================
   InvestIQ — Learn page
   ============================================================ */
import { boot, qs, qsa, icon, toast, initProgressBars, initReveal } from "./app.js";
import { levels, lessons, glossary } from "./data.js";

boot({ active: "Learn" });
qsa("[data-icon]").forEach((n) => (n.innerHTML = icon(n.dataset.icon, 22)));

const stateLabel = { done: "Completed", active: "In progress", locked: "Locked" };

qs("#levelList").innerHTML = levels
  .map((l) => {
    const items = lessons[l.n] || [];
    const doneCount = items.filter((i) => i.done).length;
    const open = l.state === "active";
    return `
    <article class="card level-row ${l.state} reveal" style="display:block">
      <button class="lvl-toggle" type="button" aria-expanded="${open}" aria-controls="lvl-${l.n}"
              style="all:unset;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;gap:20px;
                     align-items:center;width:100%;box-sizing:border-box">
        <span class="level-chip">${String(l.n).padStart(2, "0")}</span>
        <span>
          <span class="level-meta">
            <span style="font-weight:700;font-size:1.05rem">${l.title}</span>
            <span class="badge ${l.state === "active" ? "primary" : ""}">
              ${l.state === "locked" ? icon("lock", 12) : l.state === "done" ? icon("check", 12) : ""}
              ${stateLabel[l.state]}
            </span>
          </span>
          <span style="display:block;margin:6px 0 0;color:var(--text-2);font-size:.92rem">${l.desc}</span>
          <span style="display:block;margin-top:8px;font-size:.82rem;color:var(--text-3)">
            ${items.length} lessons · ${doneCount} completed
          </span>
        </span>
        <span class="chev" aria-hidden="true" style="color:var(--text-3);transition:transform .2s ease;
              transform:rotate(${open ? 90 : 0}deg)">${icon("arrowRight", 20)}</span>
      </button>

      <div id="lvl-${l.n}" class="lvl-body" ${open ? "" : "hidden"}
           style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border)">
        ${items
          .map(
            (it) => `
          <div style="display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid var(--border)">
            <span style="width:26px;height:26px;border-radius:9px;flex:none;display:flex;align-items:center;
                         justify-content:center;background:${
                           it.done ? "var(--mint-soft)" : it.current ? "var(--primary-soft)" : "var(--surface-2)"
                         };color:${it.done ? "var(--mint)" : it.current ? "var(--primary-ink)" : "var(--text-3)"}">
              ${it.done ? icon("check", 15) : it.current ? icon("play", 12) : l.state === "locked" ? icon("lock", 13) : icon("book", 14)}
            </span>
            <span style="flex:1;min-width:0">
              <span style="display:block;font-weight:${it.current ? 700 : 500};font-size:.94rem">${it.title}</span>
              ${
                it.current
                  ? `<span class="progress" style="display:block;max-width:260px;margin-top:6px">
                       <span class="progress-fill" data-progress="${it.progress}" style="display:block"></span>
                     </span>`
                  : ""
              }
            </span>
            <span style="color:var(--text-3);font-size:.82rem;white-space:nowrap">${it.mins} min</span>
            <button class="chip-btn" type="button"
                    data-demo="${
                      l.state === "locked"
                        ? "Finish the previous level to unlock this lesson."
                        : "Lesson player is not part of this static prototype."
                    }">${l.state === "locked" ? "Locked" : it.done ? "Review" : it.current ? "Resume" : "Start"}</button>
          </div>`
          )
          .join("")}
      </div>
    </article>`;
  })
  .join("");

/* Accordion */
qsa(".lvl-toggle").forEach((btn) =>
  btn.addEventListener("click", () => {
    const body = qs("#" + btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    body.hidden = open;
    qs(".chev", btn).style.transform = `rotate(${open ? 0 : 90}deg)`;
    if (!open) initProgressBars(body);
  })
);

/* Glossary */
qs("#glossaryList").innerHTML = glossary
  .map(
    (g) => `
  <div class="card hoverable reveal">
    <h3 style="margin:0 0 6px;font-size:1.02rem">${g.term}</h3>
    <p style="margin:0;color:var(--text-2);font-size:.93rem">${g.def}</p>
  </div>`
  )
  .join("");

/* Content injected after boot() needs its own observers and handlers */
initReveal();
initProgressBars();
qsa("[data-demo]").forEach((b) => {
  if (b.dataset.wired) return;
  b.dataset.wired = "1";
  b.addEventListener("click", () => toast(b.dataset.demo));
});
