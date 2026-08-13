/* ============================================================
   InvestIQ — Mock data layer
   Every value here is fictional and for education/demo only.
   Swap these exports for API calls when a backend is added;
   nothing else in the app reads data from anywhere but here.
   ============================================================ */

export const CURRENCY = "₹";

export const fmtINR = (n, opts = {}) =>
  CURRENCY + n.toLocaleString("en-IN", { maximumFractionDigits: 0, ...opts });

/* ---------- Learner ---------- */
export const learner = {
  name: "Alex",
  level: 3,
  levelTitle: "Reading the Numbers",
  levelProgress: 68,
  skillScore: 82,
  currentLesson: { title: "Understanding P/E Ratios", progress: 72 },
  streakDays: 12,
  lessonsDone: 34,
};

/* ---------- Learning pathway ---------- */
export const levels = [
  { n: 1, title: "Financial Foundations", desc: "Stocks, shares, markets, risk, return and diversification.", state: "done", progress: 100 },
  { n: 2, title: "Understanding Companies", desc: "Revenue, profit, debt, cash flow and financial statements.", state: "done", progress: 100 },
  { n: 3, title: "Reading the Numbers", desc: "P/E, EPS, ROE, debt-to-equity and other financial ratios.", state: "active", progress: 68 },
  { n: 4, title: "Analyzing Companies", desc: "Compare fictional companies and make evidence-based decisions.", state: "locked", progress: 0 },
  { n: 5, title: "Build Your Portfolio", desc: "Allocate virtual money across simulated investments.", state: "locked", progress: 0 },
  { n: 6, title: "Survive the Market", desc: "Respond to unexpected simulated market events.", state: "locked", progress: 0 },
  { n: 7, title: "Think Like an Investor", desc: "Defend decisions, review mistakes and improve strategy.", state: "locked", progress: 0 },
];

/* Lessons inside each level — used by the Learn page */
export const lessons = {
  1: [
    { title: "What a share actually is", mins: 6, done: true },
    { title: "Why companies sell shares", mins: 7, done: true },
    { title: "How a market sets a price", mins: 9, done: true },
    { title: "Risk, return and the trade-off", mins: 8, done: true },
    { title: "Diversification in plain terms", mins: 7, done: true },
  ],
  2: [
    { title: "Reading an income statement", mins: 11, done: true },
    { title: "Revenue vs profit vs cash", mins: 9, done: true },
    { title: "What debt does to a business", mins: 10, done: true },
    { title: "The balance sheet, one line at a time", mins: 12, done: true },
  ],
  3: [
    { title: "What a ratio is for", mins: 5, done: true },
    { title: "Earnings per share (EPS)", mins: 8, done: true },
    { title: "Understanding P/E ratios", mins: 10, done: false, current: true, progress: 72 },
    { title: "Return on equity (ROE)", mins: 9, done: false },
    { title: "Debt-to-equity", mins: 8, done: false },
    { title: "When ratios mislead you", mins: 11, done: false },
  ],
  4: [
    { title: "Building a comparison table", mins: 10, done: false },
    { title: "Reading five years, not one quarter", mins: 12, done: false },
    { title: "Evidence vs narrative", mins: 9, done: false },
  ],
  5: [
    { title: "Position sizing with simulated money", mins: 10, done: false },
    { title: "Concentration and its cost", mins: 8, done: false },
    { title: "Writing down your reason before you act", mins: 6, done: false },
  ],
  6: [
    { title: "What a drawdown feels like", mins: 9, done: false },
    { title: "Reacting to news vs reacting to loss", mins: 11, done: false },
    { title: "Rebalancing without panicking", mins: 10, done: false },
  ],
  7: [
    { title: "Defending a decision to the mentor", mins: 12, done: false },
    { title: "Finding your repeated mistakes", mins: 10, done: false },
    { title: "Writing an investment policy for yourself", mins: 14, done: false },
  ],
};

/* Glossary shown on the Learn page */
export const glossary = [
  { term: "P/E ratio", def: "Share price divided by earnings per share. It says how much you pay for each ₹1 of annual profit — not whether that profit will continue." },
  { term: "EPS", def: "Earnings per share: net profit divided by the number of shares. Rising EPS can come from real growth or from buying back shares." },
  { term: "ROE", def: "Return on equity: profit as a percentage of shareholders' money in the business. High ROE built on heavy debt is a different thing from high ROE without it." },
  { term: "Debt-to-equity", def: "How much the company has borrowed relative to what shareholders own. It magnifies both good years and bad ones." },
  { term: "Free cash flow", def: "Cash left after running and maintaining the business. Profit is an opinion shaped by accounting rules; cash is harder to dress up." },
  { term: "Diversification", def: "Spreading money so no single outcome decides everything. It reduces the range of results — it does not remove risk." },
  { term: "Volatility", def: "How much a value moves up and down over time. Volatility is not the same as losing money, though it often feels like it." },
  { term: "Drawdown", def: "The fall from a peak to a low point. The number that most often makes people abandon a plan they had thought through." },
];

/* ---------- Virtual portfolio (simulated money) ---------- */
export const portfolio = {
  value: 1068000,
  invested: 1000000,
  returnPct: 6.8,
  riskScore: "Moderate",
  diversification: 78,
  holdings: [
    { name: "Nova Energy",        sector: "Energy",     allocation: 25, performance: 8.4,  series: 1 },
    { name: "Atlas Technologies", sector: "Technology", allocation: 20, performance: 12.1, series: 2 },
    { name: "Terra Foods",        sector: "Consumer",   allocation: 15, performance: 3.2,  series: 3 },
    { name: "BlueWave Finance",   sector: "Financials", allocation: 15, performance: -2.4, series: 4 },
    { name: "Cash",               sector: "Cash",       allocation: 25, performance: null, series: 5 },
  ],
  /* 12 simulated months of virtual portfolio value, in ₹ */
  history: [
    { label: "Sep", value: 1000000 }, { label: "Oct", value: 1012000 },
    { label: "Nov", value: 1004000 }, { label: "Dec", value: 1031000 },
    { label: "Jan", value: 1046000 }, { label: "Feb", value: 1022000 },
    { label: "Mar", value: 1039000 }, { label: "Apr", value: 1058000 },
    { label: "May", value: 1041000 }, { label: "Jun", value: 1054000 },
    { label: "Jul", value: 1072000 }, { label: "Aug", value: 1068000 },
  ],
  activity: [
    { when: "2 days ago",  action: "Bought",     detail: "Atlas Technologies · 4% allocation", tone: "up" },
    { when: "5 days ago",  action: "Rebalanced", detail: "Trimmed Nova Energy from 29% to 25%", tone: "flat" },
    { when: "1 week ago",  action: "Held",       detail: "BlueWave Finance through earnings dip", tone: "flat" },
    { when: "2 weeks ago", action: "Sold",       detail: "Meridian Logistics · exited fully", tone: "down" },
  ],
};

/* ---------- Simulated market events ---------- */
export const marketEvents = [
  {
    tag: "Earnings",
    title: "Atlas Technologies announces unexpectedly strong earnings",
    body: "Quarterly revenue came in 18% above the simulated analyst estimate, driven by a fictional enterprise software contract.",
    impact: 7.2,
    affects: "Atlas Technologies",
    prompt: "You hold 20% here. Does a single strong quarter change the long-term thesis?",
  },
  {
    tag: "Macro",
    title: "Global supply disruption affects energy markets",
    body: "A simulated shipping bottleneck pushes input costs up across the fictional energy sector for at least two quarters.",
    impact: -5.8,
    affects: "Nova Energy",
    prompt: "Is this a temporary shock or a change in the business? What evidence would tell you?",
  },
  {
    tag: "Regulation",
    title: "New lending rules tighten margins for fictional banks",
    body: "Simulated regulators raise capital requirements, compressing near-term profitability at BlueWave Finance.",
    impact: -3.1,
    affects: "BlueWave Finance",
    prompt: "Your position is already down 2.4%. Are you reacting to news, or to the loss?",
  },
];

/* ---------- Fictional company for analysis ---------- */
export const company = {
  name: "Nova Energy",
  ticker: "NOVA",
  sector: "Renewable Energy · Fictional",
  blurb:
    "Nova Energy is a fictional company created for practice. It builds and operates simulated solar and wind capacity, selling power under long-term contracts. All figures below are invented for teaching purposes.",
  metrics: [
    { label: "Revenue (FY)",   value: "₹4,820 Cr", sub: "+14.2% YoY",     tone: "up" },
    { label: "Net income",     value: "₹512 Cr",   sub: "+6.1% YoY",      tone: "up" },
    { label: "EPS",            value: "₹18.40",    sub: "+5.8% YoY",      tone: "up" },
    { label: "P/E ratio",      value: "24.6×",     sub: "Sector avg 21.2×", tone: "flat" },
    { label: "ROE",            value: "13.8%",     sub: "Down from 15.1%", tone: "down" },
    { label: "Debt-to-equity", value: "1.42×",     sub: "Up from 0.98×",  tone: "down" },
    { label: "Free cash flow", value: "₹308 Cr",   sub: "+22% YoY",       tone: "up" },
    { label: "Net margin",     value: "10.6%",     sub: "Down from 11.4%", tone: "down" },
  ],
  revenue:   [{ label: "FY21", value: 2980 }, { label: "FY22", value: 3410 }, { label: "FY23", value: 3860 }, { label: "FY24", value: 4220 }, { label: "FY25", value: 4820 }],
  netIncome: [{ label: "FY21", value: 352 },  { label: "FY22", value: 401 },  { label: "FY23", value: 455 },  { label: "FY24", value: 483 },  { label: "FY25", value: 512 }],
  debt:      [{ label: "FY21", value: 0.71 }, { label: "FY22", value: 0.84 }, { label: "FY23", value: 0.92 }, { label: "FY24", value: 0.98 }, { label: "FY25", value: 1.42 }],
  cashFlow:  [{ label: "FY21", value: 168 },  { label: "FY22", value: 194 },  { label: "FY23", value: 231 },  { label: "FY24", value: 252 },  { label: "FY25", value: 308 }],
  observations: [
    { text: "Revenue is increasing steadily", correct: true,  why: "Correct — revenue has grown every year, from ₹2,980 Cr to ₹4,820 Cr." },
    { text: "Debt is increasing",             correct: true,  why: "Correct — debt-to-equity jumped from 0.98× to 1.42× in the latest year." },
    { text: "Profit margins are falling",     correct: true,  why: "Correct — net margin slipped from 11.4% to 10.6% even as revenue grew." },
    { text: "Cash flow is improving",         correct: true,  why: "Correct — free cash flow rose 22% to ₹308 Cr." },
    { text: "The company is losing money",    correct: false, why: "Not supported — Nova Energy reported ₹512 Cr in net income." },
    { text: "The shares are cheap",           correct: false, why: "Not a fact you can read off these numbers — 24.6× is above the sector average of 21.2×, and 'cheap' depends on assumptions about the future." },
  ],
};

/* Peer comparison — fictional companies */
export const peers = [
  { name: "Nova Energy",        pe: 24.6, roe: 13.8, de: 1.42, growth: 14.2 },
  { name: "Helios Power",       pe: 19.8, roe: 16.2, de: 0.62, growth: 9.4 },
  { name: "Meridian Utilities", pe: 15.1, roe: 10.4, de: 1.05, growth: 4.1 },
];

/* ---------- AI mentor ---------- */
export const mentorScript = [
  { who: "ai",      text: "You allocated 40% of your portfolio to Company A." },
  { who: "ai",      text: "Why did you choose such a large allocation?" },
  { who: "learner", text: "Its revenue has grown rapidly." },
  { who: "ai",      text: "That's one factor. What did you find when you examined its debt and cash flow?" },
  { who: "learner", text: "Its debt is increasing." },
  { who: "ai",      text: "How does that change your original reasoning?" },
];

export const reasoningScores = [
  { label: "Financial reasoning", value: 82 },
  { label: "Risk awareness",      value: 74 },
  { label: "Diversification",     value: 91 },
  { label: "Emotional discipline", value: 68 },
];

export const mentorNudge =
  "You have been consistently choosing high-growth companies. Let's examine whether your portfolio is becoming too concentrated.";

/* ---------- Investor profile questionnaire ---------- */
export const profileQuestions = [
  {
    q: "What is your investment goal?",
    help: "There is no right answer — this shapes the lessons you see first.",
    options: [
      { icon: "shield", title: "Protect what I have", desc: "Keep the money safe ahead of growing it." },
      { icon: "sprout", title: "Grow steadily",       desc: "Build value over years without big swings." },
      { icon: "rocket", title: "Grow aggressively",   desc: "Accept larger swings for higher potential growth." },
      { icon: "book",   title: "Just learning",       desc: "I want to understand how investing works first." },
    ],
  },
  {
    q: "What is your expected time horizon?",
    help: "How long before you would need this money back?",
    options: [
      { icon: "clock", title: "Under 2 years",  desc: "Short-term goals." },
      { icon: "clock", title: "2–5 years",      desc: "Medium-term goals." },
      { icon: "clock", title: "5–10 years",     desc: "Long-term goals." },
      { icon: "clock", title: "More than 10 years", desc: "Very long-term goals." },
    ],
  },
  {
    q: "How comfortable are you with volatility?",
    help: "Volatility means the value moving up and down along the way.",
    options: [
      { icon: "wave", title: "Very uncomfortable", desc: "A 10% drop would worry me a lot." },
      { icon: "wave", title: "Somewhat uneasy",    desc: "I'd be nervous but would hold." },
      { icon: "wave", title: "Fairly comfortable", desc: "I expect drops as part of investing." },
      { icon: "wave", title: "Completely fine",    desc: "Large swings don't change my plan." },
    ],
  },
  {
    q: "How much risk are you willing to take?",
    help: "In a simulated portfolio, risk means a wider range of outcomes.",
    options: [
      { icon: "gauge", title: "Low",       desc: "Prefer predictable, smaller outcomes." },
      { icon: "gauge", title: "Moderate",  desc: "A balance of stability and growth." },
      { icon: "gauge", title: "High",      desc: "Willing to lose more to gain more." },
      { icon: "gauge", title: "Not sure",  desc: "I'd like the platform to help me find out." },
    ],
  },
  {
    q: "How much do you already know about investing?",
    help: "Be honest — this only decides where your lessons start.",
    options: [
      { icon: "book", title: "Complete beginner", desc: "I don't know the terminology yet." },
      { icon: "book", title: "Some basics",       desc: "I know what a stock is." },
      { icon: "book", title: "Intermediate",      desc: "I can read a basic financial statement." },
      { icon: "book", title: "Advanced",          desc: "I analyze companies regularly." },
    ],
  },
  {
    q: "What matters more: stability, growth, or a balance?",
    help: "This becomes the starting point for your simulated portfolio.",
    options: [
      { icon: "shield", title: "Stability", desc: "Smoother ride, smaller expected growth." },
      { icon: "scale",  title: "Balance",   desc: "A mix of both." },
      { icon: "rocket", title: "Growth",    desc: "Bigger swings, higher potential." },
      { icon: "sprout", title: "Undecided", desc: "Show me what each looks like." },
    ],
  },
];

export const profileResult = {
  title: "Balanced Growth",
  summary:
    "You are comfortable with moderate ups and downs in exchange for long-term growth, and you would rather understand a decision than move quickly.",
  traits: [
    { label: "Risk tolerance", value: "Moderate" },
    { label: "Time horizon",   value: "Long-term" },
    { label: "Knowledge",      value: "Beginner" },
  ],
};

/* ---------- Admin mock data ---------- */
export const adminStats = [
  { label: "Total learners",     value: 12480, sub: "+412 this month" },
  { label: "Active learners",    value: 3126,  sub: "Last 7 days" },
  { label: "Courses completed",  value: 8734,  sub: "All time" },
  { label: "Simulations running", value: 941,  sub: "Live right now" },
  { label: "Avg learner score",  value: 76,    sub: "Out of 100", suffix: "/100" },
];

export const adminLearners = [
  { name: "Alex Menon",     email: "alex.m@example.com",   level: 3, progress: 68, score: 82, sim: "live",   active: "2 min ago" },
  { name: "Priya Raghavan", email: "priya.r@example.com",  level: 5, progress: 41, score: 88, sim: "live",   active: "18 min ago" },
  { name: "Daniel Osei",    email: "daniel.o@example.com", level: 2, progress: 93, score: 71, sim: "paused", active: "3 hours ago" },
  { name: "Mei Lin Chow",   email: "mei.c@example.com",    level: 6, progress: 22, score: 91, sim: "live",   active: "1 hour ago" },
  { name: "Tomas Álvarez",  email: "tomas.a@example.com",  level: 1, progress: 56, score: 58, sim: "idle",   active: "2 days ago" },
  { name: "Sara Haddad",    email: "sara.h@example.com",   level: 4, progress: 77, score: 79, sim: "live",   active: "26 min ago" },
  { name: "Ifeoma Nwosu",   email: "ifeoma.n@example.com", level: 7, progress: 12, score: 94, sim: "live",   active: "5 min ago" },
  { name: "Jonas Weber",    email: "jonas.w@example.com",  level: 2, progress: 34, score: 64, sim: "idle",   active: "6 days ago" },
];

export const adminCourses = [
  { title: "Financial Foundations",    level: 1, lessons: 12, enrolled: 12480, completion: 84, status: "Published" },
  { title: "Understanding Companies",  level: 2, lessons: 14, enrolled: 9840,  completion: 71, status: "Published" },
  { title: "Reading the Numbers",      level: 3, lessons: 16, enrolled: 7215,  completion: 58, status: "Published" },
  { title: "Analyzing Companies",      level: 4, lessons: 11, enrolled: 4390,  completion: 46, status: "Published" },
  { title: "Build Your Portfolio",     level: 5, lessons: 9,  enrolled: 2870,  completion: 38, status: "Published" },
  { title: "Survive the Market",       level: 6, lessons: 8,  enrolled: 1420,  completion: 24, status: "Draft" },
  { title: "Think Like an Investor",   level: 7, lessons: 10, enrolled: 640,   completion: 17, status: "Draft" },
];

export const adminSimulations = {
  active: [
    { id: "SIM-2041", learners: 312, scenario: "Steady Growth Market",  started: "12 days ago", status: "live" },
    { id: "SIM-2042", learners: 208, scenario: "High Volatility",       started: "6 days ago",  status: "live" },
    { id: "SIM-2043", learners: 164, scenario: "Sector Rotation",       started: "3 days ago",  status: "live" },
    { id: "SIM-2044", learners: 257, scenario: "Recession Simulation",  started: "1 day ago",   status: "paused" },
  ],
  upcoming: [
    { when: "In 2 days",  event: "Atlas Technologies earnings release", impact: "±8%" },
    { when: "In 5 days",  event: "Simulated interest-rate decision",    impact: "±4%" },
    { when: "In 9 days",  event: "Energy supply disruption",            impact: "−6%" },
    { when: "In 14 days", event: "Terra Foods product recall",          impact: "−9%" },
  ],
  companies: [
    { name: "Nova Energy",        sector: "Energy",     volatility: "Medium", trend: "Up" },
    { name: "Atlas Technologies", sector: "Technology", volatility: "High",   trend: "Up" },
    { name: "Terra Foods",        sector: "Consumer",   volatility: "Low",    trend: "Flat" },
    { name: "BlueWave Finance",   sector: "Financials", volatility: "Medium", trend: "Down" },
    { name: "Helios Power",       sector: "Energy",     volatility: "Medium", trend: "Flat" },
    { name: "Meridian Utilities", sector: "Utilities",  volatility: "Low",    trend: "Flat" },
  ],
};

export const adminMentorStats = {
  questionsAsked: 184920,
  avgReasoningScore: 74,
  mistakes: [
    { label: "Over-concentration", value: 34 },
    { label: "Chasing past returns", value: 27 },
    { label: "Ignoring debt levels", value: 21 },
    { label: "Panic selling", value: 12 },
    { label: "Ignoring fees", value: 6 },
  ],
  hardestConcepts: [
    { label: "Free cash flow", value: 62 },
    { label: "Debt-to-equity", value: 58 },
    { label: "P/E vs growth", value: 54 },
    { label: "Diversification", value: 41 },
    { label: "Compounding", value: 29 },
  ],
};

export const adminAnalytics = {
  progression: [
    { label: "Wk 1", value: 100 }, { label: "Wk 2", value: 128 }, { label: "Wk 3", value: 141 },
    { label: "Wk 4", value: 176 }, { label: "Wk 5", value: 194 }, { label: "Wk 6", value: 231 },
    { label: "Wk 7", value: 248 }, { label: "Wk 8", value: 289 },
  ],
  completionByLevel: [
    { label: "L1", value: 84 }, { label: "L2", value: 71 }, { label: "L3", value: 58 },
    { label: "L4", value: 46 }, { label: "L5", value: 38 }, { label: "L6", value: 24 }, { label: "L7", value: 17 },
  ],
  scoreDistribution: [
    { label: "0–20", value: 3 }, { label: "21–40", value: 9 }, { label: "41–60", value: 22 },
    { label: "61–80", value: 41 }, { label: "81–100", value: 25 },
  ],
};
