/* ============================================================
   Level 1 — Financial Foundations
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "1-1",
    level: 1,
    title: "What a share actually is",
    mins: 6,
    goal: "Understand what you own when you own a share, and what you do not.",
    steps: [
      {
        type: "read",
        title: "A share is a slice of a business",
        body: [
          "Terra Foods is a fictional company that makes packaged food. Suppose it has divided itself into 10,00,000 equal pieces. Each piece is called a share, and if you hold one, you own one ten-lakh-th of the business.",
          "That is the whole idea. Not a lottery ticket, not a number that goes up and down on a screen — a fractional claim on a real operating company: its factories, its brands, its contracts, and whatever profit is left after it pays everyone else.",
        ],
        aside: {
          title: "Why this framing matters",
          text: "People who think of shares as tickets watch the price. People who think of shares as slices of a business watch the business. The second habit is the one this course is trying to build.",
        },
      },
      {
        type: "read",
        title: "What ownership actually entitles you to",
        body: [
          "Owning a share gives you two things. First, a claim on profits the company chooses to distribute, called a dividend. Second, a vote on certain decisions — usually one vote per share, which for a small holder is close to symbolic.",
          "Note what it does not give you. You cannot walk into the factory and take a machine. You cannot demand your money back from the company. If you want out, you sell your share to somebody else — the company itself is not obliged to buy it from you.",
        ],
      },
      {
        type: "read",
        title: "Last in the queue",
        body: [
          "If Terra Foods earns money, a queue forms. Suppliers get paid, employees get paid, lenders get their interest, the government gets its tax. Shareholders are paid out of what remains.",
          "This is why shares are riskier than lending money to the same company. Being last in the queue means you absorb the disappointment first — and it is also why shareholders get the upside when things go well, since there is no cap on what 'whatever remains' can grow into.",
        ],
        aside: {
          title: "The trade-off in one line",
          text: "Lenders get paid first but get a fixed amount. Owners get paid last but get everything left over.",
        },
      },
      {
        type: "quiz",
        question: "Terra Foods has a very profitable year. Who has the strongest legal claim to be paid first?",
        options: [
          { text: "Shareholders, because they own the company", correct: false, why: "Ownership does not mean priority. Owning the business means you are paid out of what is left, not first." },
          { text: "The bank that lent Terra Foods money", correct: true, why: "Correct. Lenders are contractually owed interest and principal, and that obligation ranks ahead of any payment to owners." },
          { text: "Whoever bought their shares most recently", correct: false, why: "When you bought makes no difference. All ordinary shares of the same class rank equally." },
        ],
      },
      {
        type: "read",
        title: "Where the price comes from",
        body: [
          "A share price is not set by the company. It is set by the most recent transaction between two people who disagreed: one thought selling at that price was sensible, the other thought buying at that price was sensible.",
          "So a price tells you what one buyer and one seller agreed on a moment ago. It does not tell you what the business is worth. Those two numbers are related over long periods and can drift very far apart over short ones.",
        ],
      },
      {
        type: "recap",
        points: [
          "A share is a fractional ownership claim on a real business, not a ticket.",
          "It entitles you to a share of distributed profits and a vote — nothing more.",
          "Shareholders are paid last, which is the source of both the risk and the upside.",
          "The price reflects the last trade between two disagreeing people, not the company's worth.",
        ],
      },
    ],
  },

  {
    id: "1-2",
    level: 1,
    title: "Why companies sell shares",
    mins: 7,
    goal: "Understand what a company gets from issuing shares, and what it gives up.",
    steps: [
      {
        type: "read",
        title: "A company needs money it does not have",
        body: [
          "Nova Energy, our fictional power company, wants to build a solar installation that costs ₹800 crore. It has ₹200 crore in the bank. It needs ₹600 crore from somewhere.",
          "There are broadly two doors. It can borrow the money and promise to pay it back with interest. Or it can sell part of itself — issue new shares — and hand over a slice of all future profits instead.",
        ],
      },
      {
        type: "read",
        title: "Borrowing: cheaper, but unforgiving",
        body: [
          "If Nova borrows ₹600 crore at 9%, it owes ₹54 crore in interest every year. That number does not care whether the solar installation works. It is due in a good year and equally due in a bad one.",
          "The advantage is that once the loan is repaid, the lender is gone. Every rupee of profit the project ever earns after that belongs to the existing owners.",
        ],
      },
      {
        type: "read",
        title: "Issuing shares: safer, but permanent",
        body: [
          "If Nova instead sells new shares, there is no fixed payment and nothing to default on. In a bad year it simply pays no dividend, and nobody can force it into court over that.",
          "The cost is that the new shareholders own part of the company forever. If the solar installation turns out to be spectacular, they share in every year of that success — and the original owners' slice of the pie is permanently smaller.",
        ],
        aside: {
          title: "This is called dilution",
          text: "If Nova had 10 crore shares and issues 2 crore more, an existing owner's stake falls from 1/10th of a crore-share to 1/12th. Their claim is diluted, even though nothing was taken from them directly.",
        },
      },
      {
        type: "quiz",
        question: "Nova Energy is entering a business with unpredictable early cash flows. Which funding choice reduces the risk of the company failing outright?",
        options: [
          { text: "Borrowing, because interest is tax-deductible", correct: false, why: "The tax treatment is a genuine advantage, but it does not help in the scenario that kills companies — a year with no cash to pay the interest." },
          { text: "Issuing shares, because there is no fixed payment", correct: true, why: "Correct. Unpredictable cash flow plus a fixed obligation is the combination that causes insolvency. Equity has no fixed obligation." },
          { text: "Neither — the funding source has no effect on failure risk", correct: false, why: "It has a large effect. A company with no debt can survive a bad year that would bankrupt an identical company with heavy interest payments." },
        ],
      },
      {
        type: "read",
        title: "Why you should care as an investor",
        body: [
          "When you read that a company is raising money, the interesting question is not how much, but which door it used and why.",
          "A company that keeps issuing shares to fund ordinary running costs is quietly shrinking your slice each time. A company loading up on debt for a project with uncertain returns is raising the odds of a bad year turning into a fatal one. Neither is automatically wrong — but neither is neutral, either.",
        ],
      },
      {
        type: "recap",
        points: [
          "Companies fund themselves by borrowing or by selling ownership.",
          "Debt is cheaper and temporary, but the payments are due regardless of results.",
          "Shares carry no fixed obligation, but the new owners share the upside permanently.",
          "Repeated share issues dilute your slice; heavy debt raises the chance of failure.",
        ],
      },
    ],
  },

  {
    id: "1-3",
    level: 1,
    title: "How a market sets a price",
    mins: 9,
    goal: "Understand why prices move, and why movement is not the same as news.",
    steps: [
      {
        type: "read",
        title: "A price is an agreement, not a measurement",
        body: [
          "At any moment there is a queue of people willing to buy Atlas Technologies at various prices, and a queue willing to sell at various prices. The highest bid and the lowest offer sit next to each other, and when they meet, a trade happens at that price.",
          "That number then gets reported as 'the price of Atlas Technologies'. It is really just the price at which the last two people stopped disagreeing.",
        ],
      },
      {
        type: "chart",
        title: "The same company, twelve months of prices",
        chart: {
          kind: "line",
          seriesIndex: 2,
          label: "Share price",
          valueFormat: "rupee0",
          data: [
            { label: "Sep", value: 412 }, { label: "Oct", value: 446 }, { label: "Nov", value: 428 },
            { label: "Dec", value: 502 }, { label: "Jan", value: 541 }, { label: "Feb", value: 470 },
            { label: "Mar", value: 494 }, { label: "Apr", value: 556 }, { label: "May", value: 523 },
            { label: "Jun", value: 578 }, { label: "Jul", value: 612 }, { label: "Aug", value: 594 },
          ],
        },
        caption: "Atlas Technologies, fictional. Hover any point to read the value.",
        body: [
          "Atlas published financial results four times over this period. The price changed on roughly 250 trading days. Most of that movement was not caused by new information about the business — it was people changing their minds, needing cash, or reacting to each other.",
        ],
      },
      {
        type: "read",
        title: "Why prices move without news",
        body: [
          "A large fund rebalancing its portfolio has to sell regardless of what it thinks of Atlas. Somebody paying for a wedding sells regardless. An index adds the stock and dozens of funds must buy it, regardless.",
          "None of these people formed a new opinion about the solar business or the software contracts. They moved the price anyway. This is why treating every price move as a message about the company will mislead you most days.",
        ],
        aside: {
          title: "A useful test",
          text: "When a price moves sharply, ask: what specifically changed about this company's ability to earn money over the next decade? If you cannot name it, you may be watching noise.",
        },
      },
      {
        type: "quiz",
        question: "Atlas Technologies falls 4% on a day with no company announcement. What is the most defensible conclusion?",
        options: [
          { text: "The business has become 4% less valuable", correct: false, why: "The value of a business does not swing 4% in a day without a reason. The price did; the business almost certainly did not." },
          { text: "Sellers were more motivated than buyers that day, for reasons that may have nothing to do with Atlas", correct: true, why: "Correct. In the absence of new information about the company, a move tells you about supply and demand among traders, not about the business." },
          { text: "The market has spotted a problem that has not been announced yet", correct: false, why: "This is occasionally true and is the reason the move feels meaningful — but it is unfalsifiable on the day, and assuming it as the default will have you reacting to noise constantly." },
        ],
      },
      {
        type: "read",
        title: "What does move prices, eventually",
        body: [
          "Over years rather than days, one thing dominates: how much cash the business actually produces, and how much of it reaches owners. A company that steadily earns more will, eventually, be priced higher, however erratic the path.",
          "This is the reason the rest of this course is about reading financial statements rather than reading charts. The chart is the argument's conclusion. The statements are the evidence.",
        ],
      },
      {
        type: "recap",
        points: [
          "A price is the last agreement between a buyer and a seller, not a measurement of worth.",
          "Most daily movement comes from people's circumstances, not new information.",
          "Sharp moves deserve the question: what changed about future earning power?",
          "Over long periods, cash the business produces is what drives the price.",
        ],
      },
    ],
  },

  {
    id: "1-4",
    level: 1,
    title: "Risk, return and the trade-off",
    mins: 8,
    goal: "Define risk precisely enough to reason about it, rather than just fear it.",
    steps: [
      {
        type: "read",
        title: "Risk is a range, not a feeling",
        body: [
          "Ask most people what risk means and they will say 'losing money'. A more useful definition is: risk is how wide the range of possible outcomes is.",
          "A fixed deposit paying 7% has a narrow range — you get 7%, near enough. Shares in Nova Energy might return 40% or lose 30%. That width is the risk, and it is the reason the expected return is higher: nobody would accept the range without being paid for it.",
        ],
      },
      {
        type: "chart",
        title: "Two fictional investments, five years each",
        chart: {
          kind: "bar",
          seriesIndex: 4,
          label: "Annual return",
          valueFormat: "pct1",
          data: [
            { label: "Yr 1", value: 22 }, { label: "Yr 2", value: -14 }, { label: "Yr 3", value: 31 },
            { label: "Yr 4", value: -8 }, { label: "Yr 5", value: 19 },
          ],
        },
        caption: "Nova Energy, fictional. Average return 10% a year — but no single year was close to 10%.",
        body: [
          "The average hides the experience. An investor who needed their money at the end of Year 2 got a very different result from one who waited until Year 5, despite owning exactly the same thing.",
          "This is why time horizon and risk are the same conversation. A wide range of outcomes matters enormously if you must sell soon, and much less if you can wait.",
        ],
      },
      {
        type: "read",
        title: "Volatility is not the only risk",
        body: [
          "Price movement is the visible risk. There are quieter ones. A company can be permanently damaged — a product fails, debt becomes unpayable — and that loss never comes back, however long you wait.",
          "There is also the risk of being too safe. Money in a 4% account while prices rise 6% a year loses purchasing power every year with perfect steadiness. The account balance never falls, which is exactly why the loss goes unnoticed.",
        ],
        aside: {
          title: "Two different questions",
          text: "'Might this fall 20% next year?' and 'Might this be worth nothing in ten years?' are separate questions. The first is volatility; the second is permanent loss. Confusing them causes people to sell good businesses during ordinary dips.",
        },
      },
      {
        type: "quiz",
        question: "You will need your money in eighteen months. Which risk should weigh most heavily?",
        options: [
          { text: "Volatility — the range of outcomes over eighteen months", correct: true, why: "Correct. With a short horizon you have no time to recover from a bad stretch, so the width of the range is the binding constraint." },
          { text: "Inflation eroding purchasing power", correct: false, why: "Inflation is real but works slowly. Over eighteen months it is a minor consideration next to the chance of a 25% drawdown you cannot wait out." },
          { text: "Missing out on higher long-term returns", correct: false, why: "Long-term returns are not available to you here — you do not have the long term. Reaching for them with an eighteen-month horizon is how people are forced to sell at the worst moment." },
        ],
      },
      {
        type: "read",
        title: "Being paid for risk is not guaranteed",
        body: [
          "The relationship between risk and return is a tendency, not a promise. Taking more risk raises the range of outcomes in both directions; it does not entitle you to the good end.",
          "This is the single most important correction to the phrase 'high risk, high return'. The honest version is 'high risk, wider outcomes, and a higher average only if you are diversified and patient enough to actually experience the average'.",
        ],
      },
      {
        type: "recap",
        points: [
          "Risk is the width of the range of outcomes, not simply the chance of loss.",
          "Averages hide the experience; the year you need the money decides your result.",
          "Volatility and permanent loss are different risks and deserve different responses.",
          "Being too cautious is a real risk when inflation is quietly outrunning your return.",
        ],
      },
    ],
  },

  {
    id: "1-5",
    level: 1,
    title: "Diversification in plain terms",
    mins: 7,
    goal: "Understand what spreading money does, and the common ways it fails.",
    steps: [
      {
        type: "read",
        title: "Not putting the outcome on one event",
        body: [
          "If your entire portfolio is Nova Energy, then one regulatory decision about solar tariffs determines your financial year. Add Terra Foods and BlueWave Finance, and that same decision now affects a third of your money.",
          "That is all diversification is: arranging things so that no single event decides everything. It does not require sophistication, only the discipline to not concentrate.",
        ],
      },
      {
        type: "chart",
        title: "The same ₹10,00,000, spread across fictional holdings",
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
        caption: "A fictional allocation. Hover a segment for its share.",
        body: [
          "This portfolio looks diversified — five slices, none enormous. Whether it actually is depends on something the chart cannot show you.",
        ],
      },
      {
        type: "read",
        title: "The failure mode: things that fall together",
        body: [
          "Diversification only works when your holdings respond differently to the same event. Owning Nova Energy and Helios Power looks like two holdings, but both are fictional power companies. A rise in fuel costs hits both on the same morning.",
          "The question is never 'how many holdings do I have?' It is 'how many different things would have to go wrong?' Eight energy companies is one bet written eight times.",
        ],
        aside: {
          title: "Check your portfolio this way",
          text: "Name the single event that would hurt the largest share of your money. If that share is uncomfortably big, you are less diversified than the number of holdings suggests.",
        },
      },
      {
        type: "quiz",
        question: "An investor holds six companies: four fictional energy firms, one bank, one food company. What is the most accurate description?",
        options: [
          { text: "Well diversified — six separate companies", correct: false, why: "Counting holdings is the mistake. Four of the six respond to the same fuel prices, weather and energy regulation." },
          { text: "Concentrated in energy, with two smaller unrelated positions", correct: true, why: "Correct. The energy holdings behave as one large position when a sector-wide event arrives, whatever the share count says." },
          { text: "Impossible to say without knowing the rupee amounts", correct: false, why: "The amounts refine the picture, but the structural problem — four holdings exposed to one set of forces — is visible without them." },
        ],
      },
      {
        type: "read",
        title: "What it costs you",
        body: [
          "Diversification has a price, and it is worth stating plainly: it guarantees you will never make the return of your single best idea. If one holding triples, you own only a slice of that.",
          "You are buying a narrower range of outcomes with some of your upside. For someone still learning — whose confidence in any single company should be modest — that is close to the best trade available.",
        ],
      },
      {
        type: "recap",
        points: [
          "Diversification means no single event decides your outcome.",
          "It works only when holdings respond differently to the same shock.",
          "Count the distinct risks you are exposed to, not the number of holdings.",
          "The cost is real: you give up the upside of concentration to narrow the range.",
        ],
      },
    ],
  },
];
