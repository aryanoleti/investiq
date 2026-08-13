/* ============================================================
   Level 2 — Understanding Companies
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "2-1",
    level: 2,
    title: "Reading an income statement",
    mins: 11,
    goal: "Read a company's income statement from the top line to the bottom and know what each step removed.",
    steps: [
      {
        type: "read",
        title: "One page, one question",
        body: [
          "An income statement answers a single question: over some period, did more value come in than went out? It starts with everything the company sold and subtracts, in order, what it cost to run the place.",
          "The order matters more than the arithmetic. Each subtraction removes a different kind of cost, and the number you have left after each step tells you something the final number cannot.",
        ],
      },
      {
        type: "table",
        title: "Terra Foods, FY25 (fictional, ₹ crore)",
        columns: ["Line", "Amount", "What just happened"],
        rows: [
          ["Revenue", "2,400", "Everything sold this year"],
          ["Cost of goods sold", "(1,560)", "Ingredients, packaging, factory labour"],
          ["Gross profit", "840", "What making the product actually leaves behind"],
          ["Operating expenses", "(520)", "Salaries, marketing, offices, distribution"],
          ["Operating profit", "320", "Profit from running the business itself"],
          ["Interest", "(74)", "Owed to lenders regardless of results"],
          ["Tax", "(62)", "Owed to the government"],
          ["Net income", "184", "What is left for the owners"],
        ],
        body: [
          "₹2,400 crore came in and ₹184 crore reached the owners. Everything between those two numbers is the story.",
        ],
      },
      {
        type: "read",
        title: "Gross profit: is the product any good as a business?",
        body: [
          "Terra Foods keeps ₹840 crore of every ₹2,400 crore it sells, before running costs — a gross margin of 35%. This is a fact about the product itself: what it costs to make versus what people will pay.",
          "A high gross margin means the company has room to make mistakes elsewhere. A thin one means everything downstream must be run tightly, because there is very little cushion.",
        ],
      },
      {
        type: "read",
        title: "Operating profit: is the company any good at running it?",
        body: [
          "Take out salaries, marketing and offices and Terra Foods has ₹320 crore. This is the cleanest measure of the business as a business, because it excludes how the company is financed and how it is taxed.",
          "Two companies with identical products can have very different operating profits. That difference is management — pricing, cost control, how much is spent chasing each rupee of revenue.",
        ],
        aside: {
          title: "Why exclude interest here",
          text: "Interest depends on how much the company borrowed, which is a financing decision, not a statement about whether making and selling food works. Separating the two lets you judge each on its own.",
        },
      },
      {
        type: "quiz",
        question: "Terra Foods' operating profit rose 12% but its net income fell 5%. What is the most likely explanation?",
        options: [
          { text: "The company sold less product", correct: false, why: "Selling less would show up above operating profit, which improved. The problem is below that line." },
          { text: "Interest or tax rose sharply — most likely more debt", correct: true, why: "Correct. Only interest and tax sit between operating profit and net income, so a divergence between them points there. Rising interest usually means more borrowing." },
          { text: "The gross margin collapsed", correct: false, why: "A collapsing gross margin would drag operating profit down with it. Operating profit went up, so the squeeze happened further down." },
        ],
      },
      {
        type: "read",
        title: "Reading the direction, not the level",
        body: [
          "A single year tells you very little. ₹184 crore of net income is neither good nor bad without knowing what it was last year and how much capital was tied up to produce it.",
          "The habit worth building is to line up three to five years and read each margin as a trend. Revenue rising while gross margin falls is a specific, diagnosable story — the company is buying growth by cutting price — and it is invisible in any single year.",
        ],
      },
      {
        type: "recap",
        points: [
          "Revenue minus costs, in order, with each subtraction telling you something different.",
          "Gross profit judges the product; operating profit judges the running of the company.",
          "Interest and tax sit between operating profit and net income — divergence points there.",
          "Read three to five years of margins as a trend, never one year alone.",
        ],
      },
    ],
  },

  {
    id: "2-2",
    level: 2,
    title: "Revenue vs profit vs cash",
    mins: 9,
    goal: "Understand why a profitable company can run out of money, and which number is hardest to manipulate.",
    steps: [
      {
        type: "read",
        title: "Three different questions",
        body: [
          "Revenue asks: how much did we sell? Profit asks: after accounting for the costs of selling it, what was left? Cash asks: how much money actually moved into the bank?",
          "Most beginners assume these are the same number in different clothes. They routinely disagree, and understanding why is one of the highest-value things in this whole course.",
        ],
      },
      {
        type: "read",
        title: "How profit and cash come apart",
        body: [
          "Terra Foods sells ₹40 crore of biscuits to a distributor in March on 90-day payment terms. Revenue records ₹40 crore in March. Profit records the margin on it in March. The bank account sees nothing until June.",
          "Meanwhile Terra Foods has already paid for the ingredients, the factory shift and the packaging. Real money went out; the incoming money is a promise. On paper the company looks more profitable than it has ever been, and its bank balance is falling.",
        ],
        aside: {
          title: "This is how profitable companies die",
          text: "Insolvency is not caused by unprofitability. It is caused by running out of cash on a day when something is due. A company can be profitable every single year and still fail on a Tuesday.",
        },
      },
      {
        type: "chart",
        title: "Terra Foods: profit and cash, five fictional years",
        chart: {
          kind: "bar",
          seriesIndex: 3,
          label: "Free cash flow (₹ Cr)",
          valueFormat: "int",
          data: [
            { label: "FY21", value: 142 }, { label: "FY22", value: 138 }, { label: "FY23", value: 96 },
            { label: "FY24", value: 61 }, { label: "FY25", value: 24 },
          ],
        },
        caption: "Free cash flow, fictional. Reported net income over the same five years rose steadily from ₹120 Cr to ₹184 Cr.",
        body: [
          "Profit rising every year, cash collapsing every year. This divergence is one of the loudest warning signs in company analysis, and it is completely invisible if you only read the profit line.",
          "Something is absorbing the cash: customers paying later, inventory piling up, or spending that is being capitalised rather than expensed. Any of those is worth understanding before buying.",
        ],
      },
      {
        type: "quiz",
        question: "Which of these numbers is hardest for a company to flatter through accounting choices?",
        options: [
          { text: "Revenue, because it is the simplest line", correct: false, why: "Revenue is simple to state but has real discretion in it — when a sale is recognised, what counts as delivered, how returns are treated." },
          { text: "Net income, because auditors check it", correct: false, why: "Net income is the output of the most estimates: depreciation schedules, provisions, write-down timing. Audits constrain it; they do not make it objective." },
          { text: "Cash flow, because money either arrived or it did not", correct: true, why: "Correct. Cash is the most stubborn of the three. Judgement calls change reported profit far more easily than they change the bank balance." },
        ],
      },
      {
        type: "read",
        title: "What to do with this",
        body: [
          "Whenever you look at a company, read profit and cash flow side by side over several years. If they move together, the profit is likely real. If profit rises while cash falls, you have found the single question worth asking about that business.",
          "Sometimes the answer is benign — a fast-growing company genuinely funding more inventory. Sometimes it is not. Either way, you now know what to ask.",
        ],
      },
      {
        type: "recap",
        points: [
          "Revenue, profit and cash answer three different questions and often disagree.",
          "Sales on credit create profit today and cash much later, or never.",
          "Companies fail from running out of cash, not from being unprofitable.",
          "Rising profit with falling cash is the divergence most worth investigating.",
        ],
      },
    ],
  },

  {
    id: "2-3",
    level: 2,
    title: "What debt does to a business",
    mins: 10,
    goal: "See how borrowing magnifies results in both directions, and where the danger point sits.",
    steps: [
      {
        type: "read",
        title: "Debt is a magnifier",
        body: [
          "Debt does not make a business better or worse. It makes it more of whatever it already was. Good years become better, bad years become worse, and the range of outcomes widens in both directions.",
          "The reason is simple: the interest payment is fixed. When profits rise, the payment stays the same and everything extra flows to owners. When profits fall, the payment still stays the same and the shortfall comes entirely out of the owners' share.",
        ],
      },
      {
        type: "table",
        title: "Two identical fictional companies, one good year and one bad",
        columns: ["", "No debt — good yr", "No debt — bad yr", "Heavy debt — good yr", "Heavy debt — bad yr"],
        rows: [
          ["Operating profit", "₹200 Cr", "₹80 Cr", "₹200 Cr", "₹80 Cr"],
          ["Interest owed", "₹0", "₹0", "₹70 Cr", "₹70 Cr"],
          ["Profit to owners", "₹200 Cr", "₹80 Cr", "₹130 Cr", "₹10 Cr"],
          ["Owners' capital", "₹1,000 Cr", "₹1,000 Cr", "₹400 Cr", "₹400 Cr"],
          ["Return on that capital", "20%", "8%", "32.5%", "2.5%"],
        ],
        body: [
          "Same business, same two years. Borrowing turned a 20%/8% pair of outcomes into 32.5%/2.5%. The good year looks far better and the bad year looks far worse — that is leverage doing exactly what it does.",
        ],
      },
      {
        type: "read",
        title: "Where it stops being a magnifier and becomes a threat",
        body: [
          "In the bad year above, operating profit was ₹80 crore against ₹70 crore of interest. The company survived with ₹10 crore to spare. Now imagine a slightly worse year — ₹60 crore of operating profit — and the interest cannot be paid from operations at all.",
          "At that point the company must sell something, borrow more, or issue shares at a bad moment. All three destroy value for existing owners, and they happen precisely when the company has the least negotiating power.",
        ],
        aside: {
          title: "Interest cover",
          text: "Operating profit divided by interest owed. Above about 4× there is room for a bad year. Near 1× a single disappointing quarter becomes an emergency. It is a crude number and one of the most informative you can compute.",
        },
      },
      {
        type: "quiz",
        question: "Nova Energy has operating profit of ₹450 Cr and owes ₹390 Cr in interest. What does this tell you?",
        options: [
          { text: "It is comfortable — profit exceeds interest", correct: false, why: "It exceeds it by 15%. Interest cover of about 1.15× means a modest bad year leaves nothing for owners and possibly nothing for the lender." },
          { text: "Interest cover is around 1.15×, so a small downturn becomes a crisis", correct: true, why: "Correct. There is almost no margin for error. A 15% fall in operating profit wipes out the entire buffer." },
          { text: "Nothing, without knowing the interest rate", correct: false, why: "The rate would tell you how the debt was priced, but the cover ratio already tells you what matters: how much room there is before the payment cannot be made." },
        ],
      },
      {
        type: "read",
        title: "Debt is not the villain",
        body: [
          "A utility with contracted revenue for twenty years can carry debt that would destroy a fashion retailer. Predictable cash flow can service predictable payments; unpredictable cash flow cannot.",
          "So the question is never 'is there debt?' but 'how well does the reliability of this company's cash match the rigidity of its obligations?' That framing will serve you better than any threshold rule.",
        ],
      },
      {
        type: "recap",
        points: [
          "Debt magnifies both good and bad years because the payment is fixed.",
          "Leverage can turn a 20%/8% outcome pair into 32.5%/2.5% on the same business.",
          "Interest cover shows how much room exists before payments cannot be met.",
          "Judge debt against the predictability of the company's cash, not against a fixed limit.",
        ],
      },
    ],
  },

  {
    id: "2-4",
    level: 2,
    title: "The balance sheet, one line at a time",
    mins: 12,
    goal: "Read what a company owns, what it owes, and what is genuinely left for owners.",
    steps: [
      {
        type: "read",
        title: "A photograph, not a film",
        body: [
          "The income statement covers a period — a year of activity. The balance sheet is a single moment: what the company owned and owed on one specific date.",
          "It always balances, by construction: everything the company owns was funded either by borrowing or by owners. Assets equal liabilities plus equity, always, in every company that has ever published one.",
        ],
      },
      {
        type: "table",
        title: "BlueWave Finance, 31 March FY25 (fictional, ₹ crore)",
        columns: ["Assets", "Amount", "Liabilities & equity", "Amount"],
        rows: [
          ["Cash", "310", "Short-term borrowings", "480"],
          ["Receivables", "620", "Payables", "290"],
          ["Inventory", "180", "Long-term debt", "1,140"],
          ["Property & equipment", "1,850", "Total liabilities", "1,910"],
          ["Intangibles & goodwill", "440", "Shareholders' equity", "1,490"],
          ["Total assets", "3,400", "Total liabilities & equity", "3,400"],
        ],
        body: [
          "Both sides come to ₹3,400 crore. The left is what exists; the right is who has a claim on it.",
        ],
      },
      {
        type: "read",
        title: "Equity is a leftover, not a pile of money",
        body: [
          "Shareholders' equity here is ₹1,490 crore. It is tempting to read that as the company's worth, or as money sitting somewhere. It is neither. It is simply assets minus liabilities — an arithmetic remainder.",
          "It is also recorded at historical cost, not current value. That factory carried at ₹1,850 crore might fetch far more or far less today. Equity is a bookkeeping figure, useful for comparison and dangerous if mistaken for market value.",
        ],
        aside: {
          title: "Goodwill deserves suspicion",
          text: "Goodwill appears when a company pays more for an acquisition than the acquired assets are worth. It is an asset representing optimism. When the optimism proves wrong it is written off, and equity falls with no cash having moved.",
        },
      },
      {
        type: "read",
        title: "The question the balance sheet answers best",
        body: [
          "Can this company meet what is due soon, with what it has available soon? BlueWave has ₹310 crore of cash against ₹480 crore of short-term borrowings due within the year.",
          "That gap has to be closed by collecting receivables, refinancing, or selling something. Usually it is refinanced without drama. In a year when lenders are nervous, that assumption is exactly the one that fails.",
        ],
      },
      {
        type: "quiz",
        question: "A company writes off ₹300 Cr of goodwill. What actually happened?",
        options: [
          { text: "It paid ₹300 Cr to someone", correct: false, why: "No cash moved. The write-off admits that money spent in an earlier year bought less than was hoped." },
          { text: "It admitted an earlier acquisition was worth less than it paid; assets and equity both fall, with no cash movement", correct: true, why: "Correct. It is an accounting acknowledgement of a past mistake. The cash left the building years ago." },
          { text: "Its debt increased by ₹300 Cr", correct: false, why: "Liabilities are untouched. Assets fall and equity absorbs the fall — which does make the company look more indebted relative to equity, without any new borrowing." },
        ],
      },
      {
        type: "read",
        title: "Reading it against the income statement",
        body: [
          "The two statements are most useful together. Revenue growing 20% while receivables grow 60% means customers are taking much longer to pay — visible only by reading one number from each statement.",
          "Similarly, profits rising while inventory balloons suggests goods are being produced faster than they are sold. Neither insight exists inside a single statement; both are obvious the moment you put them side by side.",
        ],
      },
      {
        type: "recap",
        points: [
          "The balance sheet is one moment: assets equal liabilities plus equity, always.",
          "Equity is a leftover at historical cost, not the company's worth or a pot of cash.",
          "Goodwill records optimism about an acquisition and can be written off without cash moving.",
          "The sharpest insights come from reading balance sheet lines against income statement lines.",
        ],
      },
    ],
  },
];
