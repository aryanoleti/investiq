# InvestIQ

**Learn to Invest. Think Like an Investor.**

A static front-end prototype for an investing *education* platform. It takes a complete
beginner through a structured journey — understand yourself, learn, analyze, practice,
simulate, reflect, improve — using fictional companies, simulated markets and an AI mentor
that questions the reasoning behind every decision.

> **This is not a trading platform.** No real money, no brokerage, no live market data, no
> financial advice. Every company, price, chart, portfolio and learner record on the site is
> invented for teaching purposes.

## Pages

| Page | File | What it shows |
|---|---|---|
| Landing | `index.html` | Hero with animated dashboard, the problem, five-step process, seven-level pathway, AI mentor conversation, virtual portfolio, market events, final CTA |
| Learn | `learn.html` | Full curriculum with expandable levels, per-lesson progress, plain-language glossary |
| Simulator | `simulator.html` | Virtual portfolio, allocation, holdings, simulated market events with Buy/Sell/Hold/Rebalance, mentor prompt |
| Company analysis | `company.html` | Nova Energy (fictional): financials, four charts, peer comparison, "What do you notice?" exercise with feedback |
| Investor profile | `profile.html` | Six-question onboarding wizard producing a simulated investor profile |
| Learner dashboard | `dashboard.html` | Current level, continue-learning card, portfolio, skill score, mentor nudge, achievements |
| Admin | `admin.html` | Sidebar app: overview, learners (search + filter), courses (publish toggle), simulations, AI mentor stats, analytics |
| Sign in | `signin.html` | Prototype screen with deliberately disabled inputs and demo entry points |

## Architecture

```
index.html … signin.html   page markup
css/styles.css             design tokens + all component styles
js/data.js                 every mock value on the site — the whole data layer
js/app.js                  theme, navbar, footer, reveals, counters, toasts, icons
js/charts.js               dependency-free SVG charts (line, bar, h-bar, donut, sparkline)
js/<page>.js               per-page wiring
```

No build step, no framework, no runtime dependencies. Open `index.html` or serve the folder.

### Connecting a backend later

`js/data.js` is the single source of every number on the site. Each export maps to a future
API response, so swapping the module for `fetch` calls is the whole migration:

| Export | Future endpoint |
|---|---|
| `learner`, `levels`, `lessons` | `GET /me`, `GET /curriculum` |
| `portfolio`, `marketEvents` | `GET /simulation/:id` |
| `company`, `peers` | `GET /companies/:ticker` |
| `mentorScript`, `reasoningScores` | `POST /mentor/review` |
| `admin*` | `GET /admin/*` |

Planned services: authentication, a database for progress and decisions, a simulation engine
that generates prices and events, the AI mentor that analyzes reasoning, and analytics that
produce personalized recommendations.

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
