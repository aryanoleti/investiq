# InvestIQ

**Learn to Invest. Think Like an Investor.**

A static front-end prototype for an investing *education* platform. It takes a complete
beginner through a structured journey — understand yourself, learn, analyze, practice,
simulate, reflect, improve — using fictional companies, simulated markets and an AI mentor
that questions the reasoning behind every decision.

> **This is not a trading platform.** No real money, no brokerage, no live market data, no
> financial advice. Every company, price, chart, portfolio and learner record on the site is
> invented for teaching purposes.

The site is **permanently static** — there is no backend planned. Everything that needs to
remember something uses the browser's own storage.

## Pages

| Page | File | What it shows |
|---|---|---|
| Landing | `index.html` | Hero with animated dashboard, the problem, five-step process, seven-level pathway, AI mentor conversation, virtual portfolio, market events, final CTA |
| Learn | `learn.html` | Full curriculum with expandable levels, real per-lesson progress, plain-language glossary |
| Lesson player | `lesson.html#<id>` | Plays a lesson step by step: prose, charts, statement tables, and a gated question after each idea |
| Simulator | `simulator.html` | A working simulation: advance months, prices move, events fire, trade and rebalance, mentor questions your actual portfolio |
| Company analysis | `company.html` | Nova Energy (fictional): financials, four charts, peer comparison, "What do you notice?" exercise, saved notes |
| Investor profile | `profile.html` | Six-question onboarding wizard producing a simulated investor profile |
| Learner dashboard | `dashboard.html` | Current level, continue-learning card, portfolio, skill score, mentor nudge, achievements |
| Admin | `admin.html` | Sidebar app: overview, learners (search + filter), courses (publish toggle), simulations, AI mentor stats, analytics |
| Sign in | `signin.html` | Prototype screen with deliberately disabled inputs and demo entry points |

## The curriculum

**All 27 lessons are written and playable**, about 250 minutes of content across seven levels:

| Level | Lessons | Covers |
|---|---|---|
| 1 — Financial Foundations | 5 | What a share is, why companies issue them, how prices form, risk, diversification |
| 2 — Understanding Companies | 4 | Income statement, revenue vs profit vs cash, what debt does, the balance sheet |
| 3 — Reading the Numbers | 6 | What ratios are for, EPS, P/E, ROE, debt-to-equity, when ratios mislead |
| 4 — Analyzing Companies | 3 | Comparison tables, reading five years, evidence vs narrative |
| 5 — Build Your Portfolio | 3 | Position sizing, concentration, writing your reason down first |
| 6 — Survive the Market | 3 | Drawdowns, news vs loss, rebalancing |
| 7 — Think Like an Investor | 3 | Defending a decision, finding repeated mistakes, an investment policy |

Each lesson is a sequence of steps — explanation, a chart or a financial-statement table, and a
multiple-choice question that must be answered before continuing. Every option carries an
explanation of *why* it works or doesn't, including the wrong ones.

A level can be marked `written: false` in `js/curriculum.js`, which makes the UI list its planned
lesson titles instead of links — so the site never claims a lesson exists before its content does.

## Architecture

```
index.html … signin.html   page markup
lesson.html                the lesson player
css/styles.css             design tokens + all component styles
js/content/level1–7.js     the 27 written lessons — prose, charts, tables, questions
js/curriculum.js           assembles lessons, describes levels, computes totals
js/progress.js             learner progress — one of two modules that touch localStorage
js/simulation.js           the market engine — seeded price walk, events, trades
js/data.js                 static fictional reference data (companies, admin figures)
js/app.js                  theme, navbar, footer, reveals, counters, toasts, icons, CSV
js/charts.js               dependency-free SVG charts (line, bar, h-bar, donut, sparkline)
js/<page>.js               per-page wiring
```

No build step, no framework, no runtime dependencies. Open `index.html` or serve the folder.

### Progress is real, and local

Lesson completion, the furthest step reached in each lesson, and first-attempt quiz answers are
stored in `localStorage` under one key. The Learn page, the dashboard and the landing pathway all
read from it, so an untouched browser genuinely shows 0% and a 0 skill score — nothing is
asserted that hasn't been earned. Clearing site data resets it; there is no account and nothing
is uploaded anywhere.

### The simulation is real too

`js/simulation.js` runs a seeded random walk over the four fictional companies. Each company has
its own drift and volatility; advancing a month draws a normal return for each, fires an event
from a fixed pool roughly half the time, applies its per-company shocks, and revalues the
portfolio. Because the RNG is seeded from `seed × step`, the same seed always produces the same
market — a scenario is reproducible and shareable by its seed number.

Buying, selling and rebalancing move real units at current simulated prices. The diversification
score, risk label, mentor question and reasoning metrics are all computed from the resulting
portfolio and decision history, not hardcoded. There is no language model behind the mentor — its
question is selected by explicit rules over your actual positions, and the page says so.

Things a static page turns out to do perfectly well, all implemented here rather than deferred:
the simulation engine, CSV export of the filtered learner table, saved research notes, and every
progress calculation.

### Adding a lesson

Append an object to the relevant `js/content/level*.js` array. Step types are `read`, `chart`,
`table`, `quiz` and `recap`; the player and every progress calculation pick it up with no other
changes. To open a level that is currently marked as unwritten, add its lessons and flip
`written: true` in `js/curriculum.js`.

## Design system

All colour, spacing, radius and shadow values are CSS custom properties in `:root`
(`css/styles.css`), with a `[data-theme="dark"]` block overriding them. Retheming the whole
product means editing those two blocks.

The five chart series colours were validated for colour-vision deficiency separation,
lightness band, chroma and contrast against both the light (`#f7f8fb`) and dark (`#0b1120`)
surfaces — series colour is never the only way information is conveyed.

## Accessibility

Semantic landmarks and heading order, skip link, keyboard-operable custom controls
(radiogroup arrow keys, accordions, checkbox-style options), visible focus rings, ARIA labels
and live regions, 44px touch targets on small screens, `prefers-reduced-motion` support, and
a print stylesheet that never hides content behind an entrance animation.

## Running locally

```bash
npx serve .
```

Then open the printed URL. Any static file server works; the pages use ES modules, so open
them over HTTP rather than as `file://`.

---

Educational simulation only. No real money is involved. Nothing in this project constitutes
financial advice.
