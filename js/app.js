/* ============================================================
   InvestIQ — shared UI framework
   Theme, navigation, scroll reveal, counters, small components.
   ============================================================ */

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Icons ---------- */
const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  brain: '<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.6A3 3 0 0 0 4.6 8 3 3 0 0 0 4 13.4 3 3 0 0 0 7 19a2.5 2.5 0 0 0 5 0V4.5A2.5 2.5 0 0 0 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.6A3 3 0 0 1 19.4 8a3 3 0 0 1 .6 5.4A3 3 0 0 1 17 19a2.5 2.5 0 0 1-5 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 14 3.5-4 3 3L20 6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  scale: '<path d="M12 3v18M5 7h14M7 7l-3 6h6zM17 7l-3 6h6z"/><path d="M8 21h8"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2 2 0 0 0-2.9-.1z"/><path d="M12 15 9 12a15 15 0 0 1 9-9c1.7 0 3 1.3 3 3a15 15 0 0 1-9 9z"/><path d="M9 12H5s.5-2.2 1.5-3 4-1 4-1"/><path d="M12 15v4s2.2-.5 3-1.5.9-4 .9-4"/>',
  sprout: '<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12C12 8 9 5 5 5c0 4 3 7 7 7z"/><path d="M12 12c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gauge: '<path d="M12 14 16 9"/><path d="M3.5 18a9 9 0 1 1 17 0"/>',
  wave: '<path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 4-3 5-1"/><path d="M2 17c2.5-4 5-4 7.5 0s5 4 7.5 0 4-3 5-1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
  fog: '<path d="M4 8h10M6 12h12M4 16h9"/><path d="M17 8h3M19 12h1M16 16h4"/>',
  heart: '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/>',
  flask: '<path d="M9 2h6"/><path d="M10 2v6.5L4.8 17a2.5 2.5 0 0 0 2.1 3.9h10.2a2.5 2.5 0 0 0 2.1-3.9L14 8.5V2"/><path d="M7 15h10"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.1-1.4 8.4 5.2-3 5.2 3-1.4-8.4"/>',
  check: '<path d="m5 13 4 4L19 7"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
};

export function icon(name, size = 22) {
  const stroke = ["play"].includes(name) ? "none" : "currentColor";
  const fill = name === "play" ? "currentColor" : "none";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="${stroke}"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;
}

/* ---------- Theme ---------- */
const THEME_KEY = "investiq-theme";

export function initTheme() {
  let saved = null;
  try { saved = sessionStorage.getItem(THEME_KEY); } catch { /* private mode */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (prefersDark ? "dark" : "light"), false);
}

export function setTheme(mode, announce = true) {
  document.documentElement.setAttribute("data-theme", mode);
  try { sessionStorage.setItem(THEME_KEY, mode); } catch { /* ignore */ }
  qsa(".theme-toggle").forEach((b) => {
    b.setAttribute("aria-label", mode === "dark" ? "Switch to light theme" : "Switch to dark theme");
    b.setAttribute("aria-pressed", String(mode === "dark"));
  });
  if (announce) document.dispatchEvent(new CustomEvent("investiq:themechange", { detail: { mode } }));
}

export function toggleTheme() {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
}

/* ---------- Navbar component ---------- */
const NAV_ITEMS = [
  { label: "Learn", href: "learn.html" },
  { label: "Simulator", href: "simulator.html" },
  { label: "How It Works", href: "index.html#how-it-works" },
  { label: "About", href: "index.html#about" },
];

export function renderNav(active = "") {
  const host = qs("[data-nav]");
  if (!host) return;

  const links = NAV_ITEMS.map(
    (i) => `<li><a href="${i.href}"${active === i.label ? ' aria-current="page"' : ""}>${i.label}</a></li>`
  ).join("");

  host.outerHTML = `
    <header class="nav" id="siteNav">
      <nav class="nav-inner" aria-label="Main">
        <a class="logo" href="index.html">
          <span class="logo-mark" aria-hidden="true">IQ</span>Invest<span class="iq">IQ</span>
        </a>
        <ul class="nav-links">${links}</ul>
        <div class="nav-actions">
          <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch theme">
            <span class="icon-moon">${icon("moon", 19)}</span><span class="icon-sun">${icon("sun", 19)}</span>
          </button>
          <a class="btn btn-ghost btn-sm" href="signin.html">Sign In</a>
          <a class="btn btn-primary btn-sm" href="profile.html">Get Started</a>
          <button class="nav-burger" type="button" data-burger aria-label="Open menu"
                  aria-expanded="false" aria-controls="mobileMenu">${icon("menu", 22)}</button>
        </div>
      </nav>
    </header>
    <div class="mobile-menu" id="mobileMenu">
      ${NAV_ITEMS.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
      <a href="dashboard.html">Dashboard</a>
      <a href="admin.html">Admin</a>
      <a class="btn btn-secondary" href="signin.html">Sign In</a>
      <a class="btn btn-primary" href="profile.html">Get Started</a>
    </div>`;

  const nav = qs("#siteNav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = qs("[data-burger]");
  const menu = qs("#mobileMenu");
  burger?.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.innerHTML = icon(open ? "close" : "menu", 22);
  });
  qsa("#mobileMenu a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.innerHTML = icon("menu", 22);
    })
  );
}

/* ---------- Footer component ---------- */
export function renderFooter() {
  const host = qs("[data-footer]");
  if (!host) return;
  host.outerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div style="max-width:320px">
            <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true">IQ</span>Invest<span class="iq">IQ</span></a>
            <p style="margin-top:12px">We don't tell you what to invest in. We teach you how to think about investing.</p>
          </div>
          <nav class="footer-links" aria-label="Footer">
            <a href="learn.html">Learn</a>
            <a href="simulator.html">Simulator</a>
            <a href="company.html">Company Analysis</a>
            <a href="profile.html">Investor Profile</a>
            <a href="dashboard.html">Dashboard</a>
            <a href="admin.html">Admin</a>
          </nav>
        </div>
        <p class="footer-note">
          © 2026 InvestIQ — a static educational prototype. Every company, price, chart and
          portfolio on this site is fictional and generated for teaching purposes.
          Educational simulation only. No real money is involved. Nothing here constitutes financial advice.
        </p>
      </div>
    </footer>`;
}

/* ---------- Scroll reveal ---------- */
export function initReveal() {
  const items = qsa(".reveal:not(.in)");
  if (!items.length) return;
  if (reducedMotion()) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }

  /* Geometry check is the source of truth: an IntersectionObserver that never
     fires (background tab, no compositing) must not leave content invisible. */
  const sweep = () => {
    let remaining = 0;
    items.forEach((i) => {
      if (i.classList.contains("in")) return;
      const r = i.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94 && r.bottom > 0) i.classList.add("in");
      else remaining++;
    });
    if (!remaining) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  };

  const onScroll = throttle(sweep, 90);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  sweep();
  setTimeout(sweep, 300);
}

/* Time-based, not rAF-based: a starved animation frame must never stall reveals. */
function throttle(fn, ms) {
  let last = 0, timer;
  return () => {
    const now = Date.now();
    clearTimeout(timer);
    if (now - last >= ms) { last = now; fn(); }
    else timer = setTimeout(() => { last = Date.now(); fn(); }, ms - (now - last));
  };
}

/* ---------- Number counters ---------- */
export function countUp(node, to, { duration = 1400, format = (v) => Math.round(v).toLocaleString("en-IN") } = {}) {
  if (reducedMotion()) { node.textContent = format(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = format(to * eased);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Run `fn(node)` once, the first time each node is on screen.
   Geometry-based for the same reason initReveal is. */
export function whenInView(nodes, fn, ratio = 0.9) {
  const pending = nodes.filter((n) => !n.dataset.seen);
  if (!pending.length) return;
  const sweep = () => {
    let remaining = 0;
    pending.forEach((n) => {
      if (n.dataset.seen) return;
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight * ratio && r.bottom > 0) {
        n.dataset.seen = "1";
        fn(n);
      } else remaining++;
    });
    if (!remaining) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  };
  const onScroll = throttle(sweep, 90);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  sweep();
  setTimeout(sweep, 300);
}

/* Animate [data-count] elements the first time they scroll into view */
export function initCounters() {
  const nodes = qsa("[data-count]");
  if (!nodes.length) return;
  const run = (n) => {
    const to = parseFloat(n.dataset.count);
    const prefix = n.dataset.prefix || "";
    const suffix = n.dataset.suffix || "";
    const decimals = parseInt(n.dataset.decimals || "0", 10);
    countUp(n, to, {
      format: (v) => prefix + v.toLocaleString("en-IN", {
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      }) + suffix,
    });
  };
  whenInView(nodes, run);
}

/* ---------- Progress bars: fill when scrolled into view ---------- */
export function initProgressBars(root = document) {
  whenInView(qsa("[data-progress]", root), (b) => { b.style.width = b.dataset.progress + "%"; });
}

/* ---------- Toast (for demo-only actions) ---------- */
let toastNode;
export function toast(message) {
  if (!toastNode) {
    toastNode = document.createElement("div");
    toastNode.setAttribute("role", "status");
    toastNode.setAttribute("aria-live", "polite");
    toastNode.style.cssText = `
      position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);z-index:300;
      background:var(--text);color:var(--bg);padding:12px 20px;border-radius:999px;
      font-size:.9rem;font-weight:600;box-shadow:var(--shadow-lg);opacity:0;
      transition:opacity .22s ease,transform .22s ease;pointer-events:none;max-width:calc(100% - 40px);text-align:center`;
    document.body.appendChild(toastNode);
  }
  toastNode.textContent = message;
  setTimeout(() => {
    toastNode.style.opacity = "1";
    toastNode.style.transform = "translate(-50%,0)";
  }, 20);
  clearTimeout(toastNode._t);
  toastNode._t = setTimeout(() => {
    toastNode.style.opacity = "0";
    toastNode.style.transform = "translate(-50%,20px)";
  }, 2600);
}

/* ---------- CSV download ----------
   A static page can absolutely produce a file; it needs no server. */
export function downloadCSV(filename, rows) {
  const escape = (v) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = rows.map((r) => r.map(escape).join(",")).join("\r\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Boot ---------- */
export function boot({ active = "" } = {}) {
  initTheme();
  renderNav(active);
  renderFooter();
  qsa("[data-theme-toggle]").forEach((b) => b.addEventListener("click", toggleTheme));
  initReveal();
  initCounters();
  initProgressBars();
  wireDemoButtons();
}

/* Any element marked demo-only just confirms the click. Safe to call again
   after injecting more markup — already-wired nodes are skipped. */
export function wireDemoButtons(root = document) {
  qsa("[data-demo]", root).forEach((b) => {
    if (b.dataset.wired) return;
    b.dataset.wired = "1";
    b.addEventListener("click", () => toast(b.dataset.demo || "Demo only — this prototype uses mock data."));
  });
}
