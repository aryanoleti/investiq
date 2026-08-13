/* ============================================================
   InvestIQ — market simulation engine
   A seeded random walk over fictional companies. Deterministic:
   the same seed and the same number of steps always produce the
   same market, so a scenario can be shared or replayed.
   No server involved — state lives in localStorage.
   ============================================================ */

const KEY = "investiq-sim-v1";
export const START_CASH = 1000000;

/* ---------- Deterministic RNG (mulberry32) ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Box–Muller: normal draws from the uniform generator */
function gauss(rand) {
  let u = 0, v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/* ---------- The fictional universe ---------- */
export const COMPANIES = [
  { ticker: "NOVA", name: "Nova Energy",        sector: "Energy",     series: 1, start: 453, drift: 0.011, vol: 0.075 },
  { ticker: "ATLS", name: "Atlas Technologies", sector: "Technology", series: 2, start: 594, drift: 0.014, vol: 0.088 },
  { ticker: "TERA", name: "Terra Foods",        sector: "Consumer",   series: 3, start: 268, drift: 0.005, vol: 0.038 },
  { ticker: "BLUE", name: "BlueWave Finance",   sector: "Financials", series: 4, start: 341, drift: 0.007, vol: 0.055 },
];

/* Events the simulation can deliver. `hits` maps ticker → extra return. */
const EVENT_POOL = [
  {
    tag: "Earnings", title: "Atlas Technologies announces unexpectedly strong earnings",
    body: "Quarterly revenue came in well above the company's own guidance, driven by renewals in its enterprise software division.",
    hits: { ATLS: 0.072 },
    prompt: "The result was good. Does it change what Atlas is worth over ten years?",
  },
  {
    tag: "Supply", title: "Global supply disruption affects energy markets",
    body: "A shipping bottleneck has raised input costs across the energy sector for at least two quarters.",
    hits: { NOVA: -0.058, ATLS: -0.018 },
    prompt: "Atlas is not an energy company. Why did it move at all?",
  },
  {
    tag: "Regulation", title: "Regulator caps consumer tariffs for two years",
    body: "The change limits how quickly energy companies can pass costs to customers.",
    hits: { NOVA: -0.044 },
    prompt: "Is this a temporary squeeze on margins or a permanent change to the business?",
  },
  {
    tag: "Credit", title: "Nova Energy refinances at a higher interest rate",
    body: "Nova's interest cover falls to roughly 1.05×, leaving almost no room for a weak quarter.",
    hits: { NOVA: -0.067 },
    prompt: "Nothing about revenue changed. Why might this still be the most serious event so far?",
  },
  {
    tag: "Demand", title: "Terra Foods reports a slow quarter on soft demand",
    body: "Volumes fell in two of its three categories. Management calls the effect seasonal.",
    hits: { TERA: -0.031 },
    prompt: "How would you check whether 'seasonal' is accurate rather than convenient?",
  },
  {
    tag: "Litigation", title: "BlueWave Finance loses a regulatory case",
    body: "The ruling reduces the fee income BlueWave can charge on a major product line.",
    hits: { BLUE: -0.089 },
    prompt: "This changes the business itself. Does your original reason for holding it still hold?",
  },
  {
    tag: "Expansion", title: "Nova Energy's new solar capacity comes online early",
    body: "The installation is generating ahead of schedule, though the debt used to build it remains.",
    hits: { NOVA: 0.061 },
    prompt: "Good news on operations. Has anything changed about the balance sheet?",
  },
  {
    tag: "Rates", title: "Interest rates rise across the market",
    body: "Borrowing costs increase for every company, and most affected are those carrying the most debt.",
    hits: { NOVA: -0.052, BLUE: -0.028, ATLS: -0.02, TERA: -0.011 },
    prompt: "Which of your holdings should this worry you about most, and why?",
  },
  {
    tag: "Contract", title: "Atlas Technologies signs a multi-year energy-sector contract",
    body: "The deal is large, and it further ties Atlas's revenue to the health of energy companies.",
    hits: { ATLS: 0.055 },
    prompt: "Your energy exposure just rose without you buying any energy. By how much?",
  },
  {
    tag: "Recovery", title: "Consumer demand rebounds across staples",
    body: "Terra Foods sees volumes recover across all categories after two soft quarters.",
    hits: { TERA: 0.043 },
    prompt: "Was the earlier weakness seasonal after all? What would confirm it?",
  },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* ---------- State ---------- */
function freshState(seed = Date.now() % 100000) {
  const prices = {};
  COMPANIES.forEach((c) => (prices[c.ticker] = c.start));

  /* Opening allocation: the demo portfolio, expressed as real unit counts */
  const opening = { NOVA: 0.25, ATLS: 0.20, TERA: 0.15, BLUE: 0.15 };
  const positions = {};
  let spent = 0;
  for (const [t, w] of Object.entries(opening)) {
    const rupees = START_CASH * w;
    positions[t] = rupees / prices[t];
    spent += rupees;
  }

  return {
    seed,
    month: 0,
    cash: START_CASH - spent,
    positions,
    prices,
    startPrices: { ...prices },
    history: [{ label: "Start", value: START_CASH }],
    events: [],
    decisions: [],
  };
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* fall through */ }
  const s = freshState();
  save(s);
  return s;
}

function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* best effort */ }
  document.dispatchEvent(new CustomEvent("investiq:sim", { detail: state }));
  return state;
}

export function reset(seed) {
  return save(freshState(seed));
}

/* ---------- Derived values ---------- */
export function holdingsValue(state) {
  return Object.entries(state.positions)
    .reduce((sum, [t, units]) => sum + units * state.prices[t], 0);
}

export function totalValue(state) {
  return holdingsValue(state) + state.cash;
}

export function returnPct(state) {
  return ((totalValue(state) - START_CASH) / START_CASH) * 100;
}

export function holdings(state) {
  const total = totalValue(state);
  const rows = COMPANIES.map((c) => {
    const value = (state.positions[c.ticker] || 0) * state.prices[c.ticker];
    return {
      ...c,
      units: state.positions[c.ticker] || 0,
      price: state.prices[c.ticker],
      value,
      allocation: total ? (value / total) * 100 : 0,
      performance: ((state.prices[c.ticker] - state.startPrices[c.ticker]) / state.startPrices[c.ticker]) * 100,
    };
  });
  rows.push({
    ticker: "CASH", name: "Cash", sector: "—", series: 5,
    units: 0, price: 1, value: state.cash,
    allocation: total ? (state.cash / total) * 100 : 0,
    performance: null,
  });
  return rows;
}

/* Diversification: 100 minus a concentration penalty, plus credit for holding
   more than one distinct sector. Deliberately crude and explainable. */
export function diversification(state) {
  const rows = holdings(state).filter((h) => h.ticker !== "CASH" && h.allocation > 0.5);
  if (!rows.length) return 0;
  const herfindahl = rows.reduce((s, h) => s + Math.pow(h.allocation / 100, 2), 0);
  const sectors = new Set(rows.map((h) => h.sector)).size;
  const spread = Math.max(0, 100 - herfindahl * 220);
  const sectorBonus = Math.min(20, sectors * 5);
  return Math.max(0, Math.min(100, Math.round(spread + sectorBonus)));
}

export function riskLabel(state) {
  const d = diversification(state);
  const equity = 100 - holdings(state).find((h) => h.ticker === "CASH").allocation;
  if (equity < 45 || d >= 75) return "Conservative";
  if (equity > 85 && d < 55) return "Aggressive";
  return "Moderate";
}

/* ---------- Stepping time ---------- */
export function advance(state) {
  const step = state.month + 1;
  /* Seed per step so replaying from any point gives the same market */
  const rand = rng(state.seed * 7919 + step * 104729);

  let event = null;
  if (step > 1 && rand() < 0.55) {
    const used = new Set(state.events.map((e) => e.title));
    const available = EVENT_POOL.filter((e) => !used.has(e.title));
    const pool = available.length ? available : EVENT_POOL;
    event = pool[Math.floor(rand() * pool.length)];
  }

  const moves = {};
  for (const c of COMPANIES) {
    const shock = event?.hits?.[c.ticker] || 0;
    const r = c.drift + c.vol * gauss(rand) + shock;
    moves[c.ticker] = r;
    state.prices[c.ticker] = Math.max(5, +(state.prices[c.ticker] * (1 + r)).toFixed(2));
  }

  state.month = step;
  const label = MONTHS[(step - 1) % 12];
  state.history.push({ label, value: Math.round(totalValue(state)) });

  if (event) {
    const impact = Object.entries(event.hits)
      .reduce((worst, [t, v]) => (Math.abs(v) > Math.abs(worst[1]) ? [t, v] : worst), ["", 0]);
    state.events.unshift({
      month: step, monthLabel: label, tag: event.tag, title: event.title, body: event.body,
      prompt: event.prompt,
      impact: impact[1] * 100,
      affects: COMPANIES.find((c) => c.ticker === impact[0])?.name || "Market",
      response: null,
    });
  }

  save(state);
  return { state, event: state.events[0] || null, moves };
}

/* ---------- Actions the learner can take ---------- */
export function trade(state, ticker, rupees, reason = "") {
  const price = state.prices[ticker];
  if (!price) return state;

  if (rupees > 0) {
    const spend = Math.min(rupees, state.cash);
    if (spend <= 0) return state;
    state.positions[ticker] = (state.positions[ticker] || 0) + spend / price;
    state.cash -= spend;
    state.decisions.unshift({ month: state.month, action: "Buy", ticker, rupees: Math.round(spend), reason });
  } else {
    const held = (state.positions[ticker] || 0) * price;
    const sell = Math.min(-rupees, held);
    if (sell <= 0) return state;
    state.positions[ticker] -= sell / price;
    state.cash += sell;
    state.decisions.unshift({ month: state.month, action: "Sell", ticker, rupees: Math.round(sell), reason });
  }
  return save(state);
}

/* Restore the opening weights at current prices */
export function rebalance(state, reason = "") {
  const target = { NOVA: 0.25, ATLS: 0.20, TERA: 0.15, BLUE: 0.15 };
  const total = totalValue(state);
  for (const [t, w] of Object.entries(target)) {
    state.positions[t] = (total * w) / state.prices[t];
  }
  state.cash = total * 0.25;
  state.decisions.unshift({ month: state.month, action: "Rebalance", ticker: "—", rupees: 0, reason });
  return save(state);
}

export function recordResponse(state, eventIndex, response) {
  if (!state.events[eventIndex]) return state;
  state.events[eventIndex].response = response;
  return save(state);
}

export { save };
