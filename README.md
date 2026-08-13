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
| Simulator | `simulator.html` | Virtual portfolio, allocation, holdings, simulated market events with Buy/Sell/Hold/Rebalance, mentor prompt |
| Company analysis | `company.html` | Nova Energy (fictional): financials, four charts, peer comparison, "What do you notice?" exercise with feedback |
| Investor profile | `profile.html` | Six-question onboarding wizard producing a simulated investor profile |
| Learner dashboard | `dashboard.html` | Current level, continue-learning card, portfolio, skill score, mentor nudge, achievements |
| Admin | `admin.html` | Sidebar app: overview, learners (search + filter), courses (publish toggle), simulations, AI mentor stats, analytics |
| Sign in | `signin.html` | Prototype screen with deliberately disabled inputs and demo entry points |

## The curriculum

**15 lessons are fully written and playable**, about 130 minutes of content across three levels:

| Level | Lessons | Covers |
|---|---|---|
| 1 — Financial Foundations | 5 | What a share is, why companies issue them, how prices form, risk, diversification |
| 2 — Understanding Companies | 4 | Income statement, revenue vs profit vs cash, what debt does, the balance sheet |
| 3 — Reading the Numbers | 6 | What ratios are for, EPS, P/E, ROE, debt-to-equity, when ratios mislead |

Each lesson is a sequence of steps — explanation, a chart or a financial-statement table, and a
multiple-choice question that must be answered before continuing. Every option carries an
explanation of *why* it works or doesn't, including the wrong ones.

Levels 4–7 are honestly labelled "being written" in the UI, with their planned lesson titles
listed and a link to where that skill can already be practised (the company-analysis page and
the simulator).

## Architecture

```
index.html … signin.html   page markup
lesson.html                the lesson player
css/styles.css             design tokens + all component styles
js/content/level{1,2,3}.js the written lessons — prose, charts, tables, questions
js/curriculum.js           assembles lessons, describes levels, computes totals
js/progress.js             the only module that touches localStorage
js/data.js                 simulator-side mock data (portfolio, events, companies, admin)
js/app.js                  theme, navbar, footer, reveals, counters, toasts, icons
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
