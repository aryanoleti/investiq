/* ============================================================
   Level 4 — Analyzing Companies
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "4-1",
    level: 4,
    title: "Building a comparison table",
    mins: 10,
    goal: "Turn three companies into one table you can actually reason from.",
    steps: [
      {
        type: "read",
        title: "One company alone tells you almost nothing",
        body: [
          "Nova Energy earns a 13.8% return on equity. Is that good? The number is meaningless in isolation — it needs something to sit next to. Comparison is not a nicety in company analysis; it is the mechanism by which numbers acquire meaning.",
          "The discipline is to pick companies facing the same economic forces, gather the same handful of measures for each, and put them in one place before forming any opinion at all.",
        ],
      },
      {
        type: "table",
        title: "Three fictional energy companies, FY25",
        columns: ["Measure", "Nova", "Helios", "Meridian"],
        rows: [
          ["Revenue growth (5yr avg)", "14.2%", "9.4%", "4.1%"],
          ["Operating margin", "18.4%", "21.2%", "16.8%"],
          ["Return on equity", "13.8%", "17.1%", "11.2%"],
          ["Debt-to-equity", "1.42×", "0.48×", "0.61×"],
          ["Interest cover", "1.15×", "6.80×", "4.20×"],
          ["Free cash flow", "₹96 Cr", "₹412 Cr", "₹268 Cr"],
          ["P/E ratio", "24.6×", "19.8×", "15.1×"],
        ],
        body: [
          "Seven rows, three columns. Everything you need to form a first opinion about these businesses is on this page, and none of it required a spreadsheet or a model.",
        ],
      },
      {
        type: "read",
        title: "Read down the columns, then across the rows",
        body: [
          "Down a column gives you a portrait. Nova grows fastest, carries the most debt, produces the least cash and costs the most per rupee of earnings. That is a coherent picture: a company spending heavily and borrowing to grow.",
          "Across a row gives you a ranking on one dimension. Helios wins on margin, ROE, debt, interest cover and cash. It loses on growth. Meridian is cheapest and dullest on every measure.",
        ],
        aside: {
          title: "Resist the urge to score",
          text: "There is a temptation to count wins and declare Helios the answer. Comparison tables are for understanding differences, not for producing a verdict. The verdict depends on what you are trying to do.",
        },
      },
      {
        type: "quiz",
        question: "Looking at the table, which single row would most change your view of Nova Energy if it got worse?",
        options: [
          { text: "Revenue growth, because growth is why anyone owns Nova", correct: false, why: "Slowing growth would hurt the investment case, but it would not threaten the company's existence. It is the reason to own it, not the thing that could break it." },
          { text: "Interest cover at 1.15×, because there is no room for a bad year", correct: true, why: "Correct. At 1.15× a modest fall in operating profit means the interest cannot be paid from operations. Every other weakness on this table is survivable; that one is not." },
          { text: "P/E of 24.6×, because it is the most expensive", correct: false, why: "A falling P/E would mean a lower price, which affects your return but not the business. It is an outcome, not a cause." },
        ],
      },
      {
        type: "read",
        title: "What the table cannot show",
        body: [
          "Every row here is historical, and all three companies could be facing a regulatory change next year that none of these numbers anticipate. The table is a starting point that tells you which questions to ask, not a substitute for asking them.",
          "It also cannot tell you what is already reflected in the price. Meridian's low P/E and low growth may be exactly right; nothing in the table says whether the market has over- or under-reacted.",
        ],
      },
      {
        type: "recap",
        points: [
          "Numbers acquire meaning only next to comparable numbers.",
          "Choose peers facing the same forces and gather identical measures for each.",
          "Read down columns for a portrait, across rows for a ranking.",
          "A table generates the right questions; it does not produce a verdict.",
        ],
      },
    ],
  },

  {
    id: "4-2",
    level: 4,
    title: "Reading five years, not one quarter",
    mins: 12,
    goal: "Separate a trend from a blip, and see what a single period always hides.",
    steps: [
      {
        type: "read",
        title: "One period is a data point, not a direction",
        body: [
          "A company reports a quarter with profits down 18% and the shares fall. Whether that matters depends entirely on what the previous eight quarters looked like, and that context is exactly what the headline omits.",
          "Businesses are seasonal, lumpy, and subject to one-off events. A single period contains all of that noise with none of the signal.",
        ],
      },
      {
        type: "chart",
        title: "Terra Foods: quarterly revenue, three fictional years",
        chart: {
          kind: "bar",
          seriesIndex: 3,
          label: "Revenue (₹ Cr)",
          valueFormat: "int",
          data: [
            { label: "Q1", value: 480 }, { label: "Q2", value: 402 }, { label: "Q3", value: 610 }, { label: "Q4", value: 508 },
            { label: "Q1", value: 512 }, { label: "Q2", value: 430 }, { label: "Q3", value: 652 }, { label: "Q4", value: 546 },
            { label: "Q1", value: 548 }, { label: "Q2", value: 461 }, { label: "Q3", value: 698 }, { label: "Q4", value: 584 },
          ],
        },
        caption: "Fictional. Every Q2 is the weakest quarter of its year; every Q3 is the strongest.",
        body: [
          "Q2 falls every single year, and every single year somebody could write that revenue has declined. It is a seasonal pattern, not a deterioration — and comparing Q2 with the Q2 before it (402 → 430 → 461) shows steady growth.",
          "This is why the correct comparison for a seasonal business is the same period a year earlier, never the period immediately before.",
        ],
      },
      {
        type: "read",
        title: "Five years is where trends become visible",
        body: [
          "Over five years the noise averages out and the direction of the business emerges. A margin that drifts from 22% to 16% over five years is a real change in competitive position, and no single year would have made it obvious.",
          "Five years also usually spans at least one difficult period, which tells you how the company behaves when conditions are unfavourable — information you simply cannot get from a good year.",
        ],
        aside: {
          title: "What to line up",
          text: "Revenue, operating margin, net income, free cash flow, debt-to-equity and share count. Six rows, five columns. Most of what is knowable about a company's recent history fits on that grid.",
        },
      },
      {
        type: "quiz",
        question: "A fictional company's Q3 profit fell 30% versus Q2. What should you check first?",
        options: [
          { text: "Whether the share price has fallen too", correct: false, why: "The price reaction tells you what other people did, not what happened in the business. It is the least informative thing you could look at first." },
          { text: "The same quarter last year, and the four years before it", correct: true, why: "Correct. Only prior-year comparison separates seasonality from deterioration, and only several years show whether the pattern is stable." },
          { text: "Whether competitors also fell", correct: false, why: "A useful second step — but if the drop is seasonal, the whole industry falls every year and the comparison confirms nothing." },
        ],
      },
      {
        type: "read",
        title: "The two-speed check",
        body: [
          "When you have five years lined up, ask two questions. Is the trend improving or deteriorating? And is the most recent year consistent with that trend, or a break from it?",
          "A break from a long trend is the single most interesting thing you can find. It is either the start of something new or a one-off — and distinguishing between those two is most of what company analysis actually is.",
        ],
      },
      {
        type: "recap",
        points: [
          "A single period contains seasonality and one-offs with almost no signal.",
          "For seasonal businesses, compare with the same period a year earlier.",
          "Five years reveals trends and shows how the company handles a bad stretch.",
          "A recent break from a long trend is the most valuable thing to investigate.",
        ],
      },
    ],
  },

  {
    id: "4-3",
    level: 4,
    title: "Evidence vs narrative",
    mins: 9,
    goal: "Tell the difference between a reason and a story that feels like one.",
    steps: [
      {
        type: "read",
        title: "Stories are easier to hold than numbers",
        body: [
          "\"Nova Energy is the future of clean power in India\" is memorable, emotionally satisfying, and compatible with almost any set of financial results. That is precisely the problem: a claim that nothing could contradict tells you nothing.",
          "\"Nova's revenue grew 14.2% a year for five years while debt-to-equity rose from 0.71 to 1.42\" is duller and far more useful, because it is checkable and it could have come out differently.",
        ],
      },
      {
        type: "read",
        title: "The falsifiability test",
        body: [
          "For any reason you give yourself for a decision, ask: what would I have to observe for this to be wrong? If you cannot answer, you are holding a narrative rather than evidence.",
          "\"The sector has tailwinds\" fails the test — there is no result that would disprove it. \"Free cash flow will turn positive within two years\" passes, because in two years you will know.",
        ],
        aside: {
          title: "Write it down before you act",
          text: "A reason recorded before the outcome is evidence about your thinking. A reason recalled afterwards has been quietly edited by what happened. This is why the simulator asks you to state a reason first.",
        },
      },
      {
        type: "quiz",
        question: "Which of these is evidence rather than narrative?",
        options: [
          { text: "\"Management is excellent and has a clear vision\"", correct: false, why: "There is no observation that would disprove this, and it would be said about the same company after either a good or a bad year." },
          { text: "\"Interest cover fell from 4.1× to 1.15× over three years while debt rose\"", correct: true, why: "Correct. It is specific, checkable, and could have been otherwise. It also implies a testable consequence: another weak year creates a financing problem." },
          { text: "\"This company is a market leader in a growing industry\"", correct: false, why: "Both halves are vague enough to survive almost any result, and neither says anything about the price you would pay." },
        ],
      },
      {
        type: "read",
        title: "Narratives are not useless — they are unranked",
        body: [
          "A story about why a business should do well can be a perfectly good hypothesis. The error is treating it as a conclusion, and skipping the step where you check whether the numbers are consistent with it.",
          "When narrative and evidence disagree, the evidence is the thing that will show up in your returns. A compelling story about a company whose cash flow is collapsing has been the shape of most expensive investing mistakes.",
        ],
      },
      {
        type: "read",
        title: "What to do with a strong opinion",
        body: [
          "Write the opinion as a sentence, then write underneath it the two or three numbers that would have to be true for it to hold, and the observation that would make you abandon it.",
          "If you cannot produce that second list, the opinion is not ready to act on. This is the habit the AI mentor is built to enforce, and it is the whole content of Level 7.",
        ],
      },
      {
        type: "recap",
        points: [
          "A claim compatible with every outcome carries no information.",
          "Ask what observation would prove you wrong; if there is none, it is narrative.",
          "Record reasons before outcomes — memory edits them afterwards.",
          "Narratives are hypotheses. Evidence decides whether to act on them.",
        ],
      },
    ],
  },
];
