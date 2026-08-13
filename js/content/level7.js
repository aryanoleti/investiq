/* ============================================================
   Level 7 — Think Like an Investor
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "7-1",
    level: 7,
    title: "Defending a decision to the mentor",
    mins: 12,
    goal: "Hold a reason up to questioning and find out whether it survives.",
    steps: [
      {
        type: "read",
        title: "The point is not to win the argument",
        body: [
          "When the AI mentor asks why you allocated 35% to a company, it is not accusing you of anything. It is doing the thing you cannot easily do for yourself: applying pressure to a reason you already believe.",
          "A reason that survives three or four honest follow-up questions is worth acting on. One that dissolves into \"it just seems like a good company\" has told you something valuable about itself.",
        ],
      },
      {
        type: "read",
        title: "How Socratic questioning works on you",
        body: [
          "The method is simple: each answer generates the next question, and the questions move steadily from the claim towards its foundations. You are rarely told you are wrong. You are asked what you meant, until either the reason is firm or it is not.",
          "This is uncomfortable by design. The discomfort is the sensation of discovering that a belief you held confidently was resting on less than you assumed.",
        ],
        aside: {
          title: "Why an AI rather than a person",
          text: "A person gets bored, or polite, or wants to move on. Automated questioning does not soften after the second follow-up — which is usually where the interesting part starts.",
        },
      },
      {
        type: "table",
        title: "A reason under pressure",
        columns: ["Question", "Weak answer", "Strong answer"],
        rows: [
          ["Why this allocation?", "It's my best idea", "It's capped at 20% because one analysis isn't enough for more"],
          ["What supports it?", "Revenue is growing fast", "14.2% five-year revenue growth, margins stable at 18%"],
          ["What did you find in the debt?", "I didn't look closely", "D/E rose 0.71 → 1.42; interest cover is only 1.15×"],
          ["Does that change your reasoning?", "Not really", "Yes — it caps my size and gives me an exit condition"],
        ],
        body: [
          "The right-hand column is not smarter. It is simply the result of having looked at more before deciding, and of being willing to let a finding change the conclusion.",
        ],
      },
      {
        type: "quiz",
        question: "The mentor asks about debt and you realise you never checked it. What is the best response?",
        options: [
          { text: "Defend the decision on the strength of the growth figures", correct: false, why: "This is the instinct the exercise is designed to expose. Defending a position you have just discovered a gap in is how a weak reason survives." },
          { text: "Acknowledge the gap, go and check, and let the finding change the size or the exit condition", correct: true, why: "Correct. The value of the question is the gap it revealed. Acting on it is the entire point of the exercise." },
          { text: "Reduce the position immediately to be safe", correct: false, why: "Reacting without checking is as unreasoned as ignoring the question. First find out what the debt actually looks like." },
        ],
      },
      {
        type: "read",
        title: "What good defence looks like",
        body: [
          "A strong defence is specific, refers to numbers you have actually seen, acknowledges what you do not know, and states what would change your mind. It is allowed to end with \"and I might be wrong about this\".",
          "A weak defence restates the conclusion in different words, appeals to how the company feels, or treats a rising price as evidence.",
        ],
      },
      {
        type: "recap",
        points: [
          "Questioning applies pressure you cannot apply to your own reasoning.",
          "Each answer generates the next question, moving towards the foundations.",
          "A gap revealed is the value of the exercise, not a failure in it.",
          "Strong defences cite specific numbers and admit what is unknown.",
        ],
      },
    ],
  },

  {
    id: "7-2",
    level: 7,
    title: "Finding your repeated mistakes",
    mins: 10,
    goal: "Look across many decisions for the error you make more than once.",
    steps: [
      {
        type: "read",
        title: "Single mistakes are cheap; patterns are expensive",
        body: [
          "Being wrong about one company costs you one position. Being wrong about the same thing in the same way across fifteen decisions costs you a decade.",
          "Individual mistakes are visible immediately. Patterns are only visible when you look at many decisions together, which is why almost nobody finds them without a record.",
        ],
      },
      {
        type: "chart",
        title: "One fictional learner's flagged decisions, by type",
        chart: {
          kind: "bar",
          seriesIndex: 2,
          label: "Share of flagged decisions",
          valueFormat: "pct1",
          data: [
            { label: "Chasing\ngrowth", value: 34 },
            { label: "Ignoring\ndebt", value: 26 },
            { label: "Over-\nconcentrating", value: 21 },
            { label: "Selling on\nprice", value: 19 },
          ],
        },
        caption: "Fictional demo data. A third of this learner's flagged decisions share one cause.",
        body: [
          "This learner does not have four problems. They have one — a bias towards high-growth companies — which then produces the other three: growth companies carry more debt, they concentrate into the same sector, and they sell when the price falls.",
          "Fixing the root removes most of the rest. Treating them as four separate faults would mean four separate fixes and no improvement.",
        ],
      },
      {
        type: "read",
        title: "How to run the review yourself",
        body: [
          "Take your last ten or fifteen recorded decisions and, for each, write the reason you gave and what actually happened. Then look only at the reasons for the ones that went badly.",
          "You are not looking for bad luck. You are looking for the same sentence appearing more than twice.",
        ],
        aside: {
          title: "Outcomes are not the filter",
          text: "Sort by reasoning quality, not by result. A decision that worked out for a reason you had not considered is a warning, not a success — it will not repeat.",
        },
      },
      {
        type: "quiz",
        question: "Reviewing your decisions, four of your five worst outcomes were companies you called \"fast-growing\". What is the useful conclusion?",
        options: [
          { text: "Avoid fast-growing companies", correct: false, why: "Too blunt. The problem is not the category — it is whatever you are systematically failing to check about companies in it." },
          { text: "Find what you consistently skip when growth is present — most likely debt or price paid", correct: true, why: "Correct. Growth is not the error; it is the condition under which your analysis gets shorter. Naming the skipped check is the fix." },
          { text: "The sample is too small to conclude anything", correct: false, why: "Four out of five sharing a description is worth investigating. You would not bet on it, but you would certainly look." },
        ],
      },
      {
        type: "read",
        title: "The uncomfortable part",
        body: [
          "Most repeated mistakes are not knowledge gaps. They are places where your analysis gets shorter because you already want the answer — excitement about a story, reluctance to sell something you have defended publicly, reaching for a bigger position after a good run.",
          "That is why the record matters more than the reading. You cannot study your way out of a pattern you have not noticed.",
        ],
      },
      {
        type: "recap",
        points: [
          "One mistake costs a position; a repeated one costs years.",
          "Patterns are invisible without a record of your reasons.",
          "Several apparent faults often share one root cause — fix the root.",
          "Sort by reasoning quality, not outcome; lucky results are warnings.",
        ],
      },
    ],
  },

  {
    id: "7-3",
    level: 7,
    title: "Writing an investment policy for yourself",
    mins: 14,
    goal: "Turn everything in this course into a short document you decide by.",
    steps: [
      {
        type: "read",
        title: "Decide the rules when nothing is happening",
        body: [
          "Every difficult investing decision happens under pressure — a price falling, a story spreading, a position that has grown too large. Pressure is the worst possible condition for deciding what your principles are.",
          "So you write them down beforehand. An investment policy is one page, written calmly, that your future self consults when calm is unavailable.",
        ],
      },
      {
        type: "table",
        title: "What the page contains",
        columns: ["Section", "What you write", "Example"],
        rows: [
          ["Objective", "What the money is for and when", "Growth over 10+ years, no withdrawals before then"],
          ["Risk limit", "The decline you can hold through", "Can tolerate a 30% drawdown without selling"],
          ["Position cap", "Maximum in any one holding", "No more than 20% in one company"],
          ["Concentration cap", "Maximum exposed to one cause", "No more than 35% affected by any single event"],
          ["Buy criteria", "What must be true before buying", "Five years of statements read; debt and cash checked"],
          ["Sell criteria", "What triggers a sale", "Original reason invalidated, or breach of a cap"],
          ["Review cadence", "When you re-read this page", "Quarterly, and after any 15% drawdown"],
        ],
        body: [
          "Seven lines. Every one of them is a decision this course has already asked you to think about, moved from your head onto paper where it can be checked.",
        ],
      },
      {
        type: "read",
        title: "The sell criteria are the hard part",
        body: [
          "Buy criteria are pleasant to write — they describe a version of you who does thorough work. Sell criteria require admitting in advance that you will be wrong, and specifying what wrong will look like.",
          "Note that \"the price fell 20%\" is not a sell criterion; that is Level 6. A sell criterion refers to the business: the reason you recorded is no longer true, or a cap has been breached.",
        ],
        aside: {
          title: "A policy you override is still useful",
          text: "If you break your own rule, you have learned something specific about the gap between your intentions and your behaviour. That is more useful than never having written the rule down.",
        },
      },
      {
        type: "quiz",
        question: "Which of these belongs in the sell criteria section?",
        options: [
          { text: "\"Sell if the position falls more than 20%\"", correct: false, why: "This is a price trigger. It guarantees selling into every ordinary drawdown regardless of whether the business changed." },
          { text: "\"Sell if free cash flow stays negative through FY27, invalidating my original reason\"", correct: true, why: "Correct. It refers to the business, connects to the reason recorded at purchase, and is checkable on a specific date." },
          { text: "\"Sell if I find a better opportunity\"", correct: false, why: "Unfalsifiable and available at any moment. In practice it becomes a licence to churn whenever something else looks exciting." },
        ],
      },
      {
        type: "read",
        title: "Where this course ends",
        body: [
          "You began by learning what a share is. You can now read a company's statements, compute and distrust its ratios, compare it with peers, size a position, survive a decline and defend a decision under questioning.",
          "None of that tells you what to buy, and it was never meant to. What it gives you is the ability to tell the difference between a reason and a story — which is the only durable advantage available to an ordinary investor.",
        ],
      },
      {
        type: "recap",
        points: [
          "Write your rules when calm, so pressure never gets to set them.",
          "One page: objective, risk limit, caps, buy and sell criteria, review cadence.",
          "Sell criteria must refer to the business, never to the price.",
          "Breaking your own rule teaches you something — as long as it was written down.",
        ],
      },
    ],
  },
];
