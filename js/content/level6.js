/* ============================================================
   Level 6 — Survive the Market
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "6-1",
    level: 6,
    title: "What a drawdown feels like",
    mins: 9,
    goal: "Understand the shape of a decline, and why the middle of one is where plans die.",
    steps: [
      {
        type: "read",
        title: "A drawdown is the fall from a peak",
        body: [
          "If a portfolio goes from ₹10,00,000 to ₹12,00,000 and then back to ₹9,00,000, the drawdown is 25% — measured from the peak, not from where you started. That distinction matters because the peak is the number people anchor to.",
          "Having been up ₹2,00,000 and then being down ₹1,00,000 feels like losing ₹3,00,000. Arithmetically you are down 10% from your starting point. Emotionally you are down 25%, and it is the emotional number that drives decisions.",
        ],
      },
      {
        type: "chart",
        title: "A fictional portfolio through a 12-month drawdown",
        chart: {
          kind: "line",
          seriesIndex: 5,
          label: "Portfolio value",
          valueFormat: "rupee0",
          data: [
            { label: "M1", value: 1200000 }, { label: "M2", value: 1164000 }, { label: "M3", value: 1092000 },
            { label: "M4", value: 1140000 }, { label: "M5", value: 1020000 }, { label: "M6", value: 948000 },
            { label: "M7", value: 900000 }, { label: "M8", value: 936000 }, { label: "M9", value: 912000 },
            { label: "M10", value: 984000 }, { label: "M11", value: 1056000 }, { label: "M12", value: 1128000 },
          ],
        },
        caption: "Fictional. Peak ₹12,00,000 in month 1, trough ₹9,00,000 in month 7 — a 25% drawdown.",
        body: [
          "Notice month 4 and month 8. Both are recoveries that did not hold. These false dawns are what make a drawdown psychologically expensive: each one restores hope, and each reversal costs more conviction than the original fall did.",
          "By month 9, an investor has watched two recoveries fail. That is the point at which most people sell — not at the bottom in month 7, but after the second disappointment.",
        ],
      },
      {
        type: "read",
        title: "The recovery arithmetic",
        body: [
          "From the trough at ₹9,00,000, getting back to the ₹12,00,000 peak requires a 33% gain. From a 50% drawdown it takes 100%. The deeper the hole, the more disproportionate the climb.",
          "This is the case for limiting drawdowns through position sizing and diversification, rather than planning to be brave during them. Bravery is unreliable; a portfolio that never falls 50% never needs it.",
        ],
        aside: {
          title: "Know your number before you need it",
          text: "Decide in advance what decline you could hold through without selling. If that number is 15%, a portfolio capable of falling 40% is not suitable for you, regardless of what its long-term return might be.",
        },
      },
      {
        type: "quiz",
        question: "In the chart above, when did the investor most likely sell?",
        options: [
          { text: "Month 7, at the bottom", correct: false, why: "The bottom is where selling is most damaging, but it is not usually where it happens — at that point the first recovery has not yet failed." },
          { text: "Month 9, after the second failed recovery", correct: true, why: "Correct. Capitulation typically follows repeated disappointment rather than the largest single fall. Each failed recovery costs more conviction than the drop itself." },
          { text: "Month 3, on the way down", correct: false, why: "Early declines are usually rationalised as temporary. Conviction is still largely intact at that stage." },
        ],
      },
      {
        type: "read",
        title: "What to do about it",
        body: [
          "Two things, both decided before the decline. Size positions so that a bad outcome in one is survivable, and write down in advance what would make you sell — a change in the business, not a change in the price.",
          "A pre-written exit condition converts an emotional decision into a check against a rule. It does not make the decline pleasant, but it stops the decline from doing the deciding.",
        ],
      },
      {
        type: "recap",
        points: [
          "Drawdown is measured from the peak, which is also what you emotionally anchor to.",
          "Failed recoveries cost more conviction than the original fall.",
          "Recovery arithmetic is asymmetric: −25% needs +33%, −50% needs +100%.",
          "Limit drawdowns by sizing and diversification rather than planning to be brave.",
        ],
      },
    ],
  },

  {
    id: "6-2",
    level: 6,
    title: "Reacting to news vs reacting to loss",
    mins: 11,
    goal: "Separate a genuine change in the business from a change in your account balance.",
    steps: [
      {
        type: "read",
        title: "Two very different triggers",
        body: [
          "There are two reasons to sell something. Either the business changed, or the price changed. Only the first is a reason; the second is a feeling that arrives dressed as one.",
          "The difficulty is that they usually happen together. Bad news arrives and the price falls the same morning, so it is easy to believe you are responding to the news when you are actually responding to the loss.",
        ],
      },
      {
        type: "table",
        title: "Same fictional company, four events",
        columns: ["Event", "Price move", "Changes the business?"],
        rows: [
          ["Nova loses its largest customer, 18% of revenue", "−12%", "Yes — permanently smaller"],
          ["Energy sector falls on interest-rate news", "−9%", "No — Nova's operations unchanged"],
          ["Nova's interest cover falls to 1.05×", "−4%", "Yes — solvency risk rises"],
          ["A large fund exits its position", "−7%", "No — a seller, not a signal"],
        ],
        body: [
          "Rows two and four produced meaningful price falls with no change in what Nova earns or owes. Row three produced the smallest fall and is by far the most serious item on the list.",
          "The size of the price move carries almost no information about the seriousness of the event.",
        ],
      },
      {
        type: "read",
        title: "The test to apply in the moment",
        body: [
          "Ask one question: has anything changed about this company's ability to earn money over the next five years? Not this quarter — five years.",
          "If the answer is no, the price move is information about other investors, not about your holding. If the answer is yes, then the question becomes whether your original reason still holds, which is why you wrote it down.",
        ],
        aside: {
          title: "The reversed version",
          text: "This applies to gains too. A price that has risen sharply on no change in the business is not evidence that you were right — and it is a common reason people add to positions at exactly the wrong moment.",
        },
      },
      {
        type: "quiz",
        question: "Nova falls 9% because interest rates rose across the whole energy sector. What is the defensible response?",
        options: [
          { text: "Sell — a 9% fall is a clear signal", correct: false, why: "Nothing about Nova's operations changed. Selling here is responding to the balance, not to the business." },
          { text: "Check whether higher rates affect Nova's specific debt burden, then decide", correct: true, why: "Correct. Nova carries heavy debt and weak interest cover, so rates plausibly do affect it — but that is a business question to be checked, not inferred from the price move." },
          { text: "Buy more — a 9% discount on an unchanged business", correct: false, why: "Tempting and sometimes right, but it treats the price fall as automatically an opportunity without checking whether the rate change alters Nova's specific situation." },
        ],
      },
      {
        type: "read",
        title: "Why this is the hardest lesson",
        body: [
          "Everything in this level can be understood in ten minutes and is extremely difficult to apply while watching your own money fall. The gap between knowing and doing is where most investing outcomes are actually decided.",
          "The simulator exists for this reason: to let you practise the distinction with fictional money, so that the first time you face it, it is not the first time you have faced it.",
        ],
      },
      {
        type: "recap",
        points: [
          "Sell because the business changed, never because the price did.",
          "The size of a price move says little about the seriousness of the cause.",
          "Ask whether five-year earning power changed — not this quarter's number.",
          "The same discipline applies to gains, where it is even easier to skip.",
        ],
      },
    ],
  },

  {
    id: "6-3",
    level: 6,
    title: "Rebalancing without panicking",
    mins: 10,
    goal: "Use a mechanical rule to restore your intended allocation, and know its limits.",
    steps: [
      {
        type: "read",
        title: "Portfolios drift",
        body: [
          "You start with 25% in each of four holdings. One doubles, one halves, and eighteen months later you hold 40%, 12%, 24% and 24% without having made a single decision.",
          "Your allocation has changed, your risk has changed, and nothing about it reflects a choice. Rebalancing is the act of returning to the allocation you actually chose.",
        ],
      },
      {
        type: "table",
        title: "A fictional portfolio, drifted and rebalanced",
        columns: ["Holding", "Target", "Drifted to", "Action"],
        rows: [
          ["Nova Energy", "25%", "40%", "Sell 15%"],
          ["Atlas Technologies", "25%", "24%", "Hold"],
          ["Terra Foods", "25%", "24%", "Hold"],
          ["BlueWave Finance", "25%", "12%", "Buy 13%"],
        ],
        body: [
          "Rebalancing means selling what has done well and buying what has done badly, which feels wrong every single time. That discomfort is the mechanism working: it forces you to trim what has grown expensive and add to what has grown cheap.",
        ],
        aside: {
          title: "Use a threshold, not a calendar",
          text: "Rebalancing whenever a holding drifts more than, say, 10 percentage points from target is more useful than doing it on a fixed date, because it responds to actual drift rather than the arbitrary passage of time.",
        },
      },
      {
        type: "read",
        title: "What rebalancing is not",
        body: [
          "It is not a way to improve returns — over long periods it usually slightly reduces them, because it trims your winners. What it buys is control over risk, and control is the thing that keeps you in the market at all.",
          "It is also not a response to news. If a holding has fallen because the business is genuinely impaired, rebalancing into it means buying more of a deteriorating company on autopilot. The rule assumes your original analysis still holds.",
        ],
      },
      {
        type: "quiz",
        question: "BlueWave has fallen to 12% because it lost a major regulatory case that halves its future profit. Should you rebalance into it?",
        options: [
          { text: "Yes — the rule says buy to restore 25%", correct: false, why: "Applying the rule mechanically here means buying more of a business that has genuinely changed. Rebalancing assumes the original analysis still holds." },
          { text: "No — the business changed, so revisit the analysis before restoring the weight", correct: true, why: "Correct. Rebalancing corrects for price drift, not for impairment. When the business itself has changed, the target weight is what needs re-examining." },
          { text: "Yes, but only half way", correct: false, why: "Splitting the difference avoids the actual question, which is whether BlueWave still deserves a place at all now that its profit outlook has halved." },
        ],
      },
      {
        type: "read",
        title: "The habit worth keeping",
        body: [
          "Set target weights when you are calm, write a drift threshold that triggers a review, and when it triggers, check whether each holding's original reason still holds before restoring the weight.",
          "That sequence — a rule to prompt the review, judgement inside the review — is the balance between mechanical discipline and paying attention. Neither alone works.",
        ],
      },
      {
        type: "recap",
        points: [
          "Portfolios drift away from your chosen allocation without any decisions.",
          "Rebalancing sells winners and buys losers; the discomfort is the mechanism working.",
          "It controls risk rather than improving returns.",
          "It assumes the original analysis holds — check for impairment before restoring a weight.",
        ],
      },
    ],
  },
];
