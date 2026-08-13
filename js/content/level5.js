/* ============================================================
   Level 5 — Build Your Portfolio
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "5-1",
    level: 5,
    title: "Position sizing with simulated money",
    mins: 10,
    goal: "Decide how much to put in something, which matters more than what you pick.",
    steps: [
      {
        type: "read",
        title: "The decision most people skip",
        body: [
          "Beginners spend almost all their effort on what to buy and almost none on how much. This is backwards. Being right about a company that makes up 3% of your money changes very little; being wrong about one that makes up 40% changes everything.",
          "Position size is where your analysis meets your risk tolerance. It is the number that decides whether a mistake is a lesson or a disaster.",
        ],
      },
      {
        type: "table",
        title: "The same mistake at three different sizes",
        columns: ["Position size", "If it falls 50%", "Portfolio impact", "Recovery needed"],
        rows: [
          ["5% of portfolio", "−₹25,000", "−2.5%", "2.6%"],
          ["20% of portfolio", "−₹1,00,000", "−10.0%", "11.1%"],
          ["40% of portfolio", "−₹2,00,000", "−20.0%", "25.0%"],
        ],
        body: [
          "On a ₹10,00,000 simulated portfolio, the identical error produces a survivable dent or a hole that takes years to fill. Nothing about the company changed between those three rows — only the size of the bet.",
        ],
        aside: {
          title: "Losses are asymmetric",
          text: "A 50% fall requires a 100% gain to get back to where you were. This asymmetry is why limiting the size of any single position matters more than being clever about which one.",
        },
      },
      {
        type: "read",
        title: "Size by confidence, and be honest about confidence",
        body: [
          "A sensible rule: the size of a position should reflect how much you actually know, not how excited you are. A company you have studied across five years of statements earns more room than one you read about last week.",
          "For someone still learning, honest confidence in any single company is low — which argues for many small positions rather than a few large ones. That is not timidity; it is an accurate reflection of what you currently know.",
        ],
      },
      {
        type: "quiz",
        question: "You are confident about Nova Energy after reading its statements carefully. How much of a ₹10,00,000 simulated portfolio is defensible?",
        options: [
          { text: "40% — conviction should be expressed in size", correct: false, why: "Conviction from one analysis is not the same as knowledge. At 40%, being wrong once costs 20% of everything and needs a 25% gain to undo." },
          { text: "A capped share — enough to matter, small enough that being wrong is survivable", correct: true, why: "Correct. The purpose of a cap is to make each decision informative rather than decisive, which is exactly what you want while learning." },
          { text: "100% — if it is the best idea, why own anything else?", correct: false, why: "This is the reasoning that makes a single mistake permanent. It also assumes your ranking of ideas is reliable, which is the thing least likely to be true early on." },
        ],
      },
      {
        type: "read",
        title: "Cash is a position too",
        body: [
          "Holding 25% in cash is a decision, not the absence of one. It caps your upside and it guarantees you can act when something changes, without being forced to sell at a bad moment.",
          "In the simulator, learners who keep some cash consistently score better on risk awareness — not because cash earns anything, but because it means no simulated event ever forces their hand.",
        ],
      },
      {
        type: "recap",
        points: [
          "How much you invest matters more than what you invest in.",
          "The same mistake is a dent or a disaster depending only on size.",
          "Losses are asymmetric: a 50% fall needs a 100% gain to recover.",
          "Size by honest confidence, and treat cash as a deliberate position.",
        ],
      },
    ],
  },

  {
    id: "5-2",
    level: 5,
    title: "Concentration and its cost",
    mins: 8,
    goal: "Spot concentration that is hiding behind a respectable-looking number of holdings.",
    steps: [
      {
        type: "read",
        title: "Concentration hides inside diversification",
        body: [
          "Level 1 made the point that holdings responding to the same forces are one bet written several times. This lesson is about finding that in a portfolio that looks fine at a glance.",
          "The tell is rarely the number of holdings. It is what they have in common — an industry, a customer, a commodity, an interest rate.",
        ],
      },
      {
        type: "chart",
        title: "A fictional portfolio that looks diversified",
        chart: {
          kind: "donut",
          centerValue: "5",
          centerLabel: "holdings",
          data: [
            { label: "Nova Energy", value: 25, series: 1 },
            { label: "Atlas Technologies", value: 20, series: 2 },
            { label: "Terra Foods", value: 15, series: 3 },
            { label: "BlueWave Finance", value: 15, series: 4 },
            { label: "Cash", value: 25, series: 5 },
          ],
        },
        caption: "Fictional. No holding exceeds 25% and there is a quarter in cash.",
        body: [
          "This is the demo portfolio used throughout the simulator, and by the usual measures it is reasonable. But Atlas Technologies, despite the name, derives most of its revenue from software sold to energy companies.",
          "So an energy downturn hits Nova directly and Atlas indirectly: 45% of the portfolio, not 25%. The donut cannot show you that, and no allocation percentage will.",
        ],
      },
      {
        type: "read",
        title: "The single-event test",
        body: [
          "Pick the most plausible bad event for your largest holding. Then go through every other holding and ask honestly whether it would be affected too.",
          "Add up the percentages. That total — not your largest position — is your real concentration. Most portfolios that feel diversified have one event that touches 40% or more of them.",
        ],
        aside: {
          title: "Diversification is about causes, not counts",
          text: "Two holdings driven by unrelated causes provide more protection than eight driven by the same one.",
        },
      },
      {
        type: "quiz",
        question: "Applying the single-event test to the portfolio above, what is the real exposure to an energy downturn?",
        options: [
          { text: "25% — only Nova Energy is an energy company", correct: false, why: "This counts by label rather than by cause. Atlas sells to energy companies, so its revenue moves with the same event." },
          { text: "About 45% — Nova plus Atlas, whose customers are energy companies", correct: true, why: "Correct. Exposure follows the source of revenue, not the industry name on the holding. This is exactly what the mentor flags in the simulator." },
          { text: "75% — everything except cash is exposed to a downturn", correct: false, why: "Too broad. Terra Foods and BlueWave have their own drivers; a general market fall would hit them, but an energy-specific event would not." },
        ],
      },
      {
        type: "read",
        title: "When concentration is a choice",
        body: [
          "Concentration is not automatically a mistake. Someone with deep knowledge of one industry may reasonably hold more of it, having genuinely earned that confidence.",
          "The mistake is concentration you did not notice. Deliberate concentration comes with a plan for the bad case; accidental concentration is discovered on the day the bad case arrives.",
        ],
      },
      {
        type: "recap",
        points: [
          "Concentration hides behind a respectable number of holdings.",
          "Exposure follows the source of revenue, not the industry label.",
          "Run the single-event test and add up everything it touches.",
          "Deliberate concentration has a plan; accidental concentration has a surprise.",
        ],
      },
    ],
  },

  {
    id: "5-3",
    level: 5,
    title: "Writing down your reason before you act",
    mins: 6,
    goal: "Build the one habit that makes every later decision reviewable.",
    steps: [
      {
        type: "read",
        title: "Memory rewrites reasons",
        body: [
          "Ask someone why they bought something two years ago and you will get a reason shaped by what happened since. If it went up, the reason will sound prescient. If it went down, they will remember having had doubts.",
          "This is not dishonesty; it is how memory works. The only defence is writing the reason down at the moment of the decision, before the outcome exists to contaminate it.",
        ],
      },
      {
        type: "read",
        title: "What a usable reason contains",
        body: [
          "Three things. What you expect to happen, the specific numbers that support it, and the observation that would tell you that you were wrong.",
          "\"I expect Nova's free cash flow to turn positive within two years because the solar capacity comes online in FY26. If FY27 free cash flow is still below ₹100 crore, my reasoning was wrong.\" That is reviewable in a way that \"clean energy is the future\" never will be.",
        ],
        aside: {
          title: "The exit condition is the important part",
          text: "Most people write the first two and skip the third. The third is the only one that protects you from holding a broken thesis for years while quietly changing the story.",
        },
      },
      {
        type: "quiz",
        question: "Which recorded reason would be most useful to review in two years?",
        options: [
          { text: "\"Bought Nova because the energy transition is accelerating.\"", correct: false, why: "In two years this will still be arguable either way, so reviewing it teaches you nothing about your own judgement." },
          { text: "\"Bought Nova expecting FCF above ₹100 Cr by FY27 as capacity comes online; wrong if FCF stays below that.\"", correct: true, why: "Correct. In two years the number either cleared ₹100 crore or it did not, and you learn something about your forecasting either way." },
          { text: "\"Bought Nova because it looked cheap relative to peers.\"", correct: false, why: "Closer — it references something checkable — but with no expectation and no exit condition, there is still nothing to grade in two years." },
        ],
      },
      {
        type: "read",
        title: "This is what the mentor reads",
        body: [
          "In the simulator, every action you take can carry a recorded reason. The AI mentor's questions are generated by comparing what you said with what you then did across many decisions.",
          "Contradictions between stated strategy and actual behaviour — saying you want balance and then holding 45% in one sector — are the most common thing it finds, and they are invisible without written reasons.",
        ],
      },
      {
        type: "recap",
        points: [
          "Memory quietly edits your reasons to match outcomes.",
          "A usable reason has an expectation, supporting numbers, and an exit condition.",
          "The exit condition is the part most people skip and the part that protects you.",
          "Written reasons are what make contradictions in your own behaviour visible.",
        ],
      },
    ],
  },
];
