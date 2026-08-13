/* ============================================================
   Level 3 — Reading the Numbers
   Real lesson content. Every company and figure is fictional.
   ============================================================ */

export default [
  {
    id: "3-1",
    level: 3,
    title: "What a ratio is for",
    mins: 5,
    goal: "Understand why ratios exist and what they can never tell you.",
    steps: [
      {
        type: "read",
        title: "Ratios make different-sized things comparable",
        body: [
          "Nova Energy earned ₹512 crore last year. Helios Power earned ₹98 crore. Which did better? The question is unanswerable as stated, because the two companies are nothing like the same size.",
          "A ratio fixes this by dividing one number by another, turning an absolute amount into a rate. Profit per rupee of sales, profit per rupee of owners' capital, price per rupee of earnings. Suddenly a small company and a large one can be held next to each other.",
        ],
      },
      {
        type: "read",
        title: "Every ratio is two decisions",
        body: [
          "When you compute a ratio you are choosing a numerator and a denominator, and both choices carry assumptions. 'Profit' might mean operating profit or net income. 'Capital' might include debt or only equity.",
          "This is why the same company can be described as having a 32% return or a 14% return, honestly, by two different people. Neither is lying; they picked different denominators. Always know which one you are looking at.",
        ],
        aside: {
          title: "The habit that protects you",
          text: "Before believing any ratio, say out loud what is on top and what is on the bottom. If you cannot, you do not yet know what the number means.",
        },
      },
      {
        type: "read",
        title: "What ratios cannot do",
        body: [
          "A ratio is a compression of a company into one number, and compression loses information. It cannot tell you whether the customers are loyal, whether the factory is about to need replacing, or whether the chief executive is honest.",
          "It also cannot tell you the future, which is the only thing that actually determines your return. Ratios describe what already happened, efficiently. Treat them as a way to generate good questions, not as answers.",
        ],
      },
      {
        type: "quiz",
        question: "Two fictional companies both report a net margin of 11%. What have you learned?",
        options: [
          { text: "They are equally good investments", correct: false, why: "A margin says nothing about price, growth, debt or durability. Two businesses with identical margins can be wildly different investments." },
          { text: "They keep the same share of each rupee of sales as profit — and nothing else", correct: true, why: "Correct. That is precisely the claim the ratio makes, no more. Everything else requires other information." },
          { text: "They operate in the same industry", correct: false, why: "Margins vary hugely within industries and coincide across unrelated ones. The number carries no information about what the company does." },
        ],
      },
      {
        type: "recap",
        points: [
          "Ratios turn absolute amounts into rates so different-sized companies can be compared.",
          "Every ratio embeds two choices — always know the numerator and the denominator.",
          "The same company can be described very differently by changing the denominator.",
          "Ratios describe the past and generate questions; they do not supply answers.",
        ],
      },
    ],
  },

  {
    id: "3-2",
    level: 3,
    title: "Earnings per share (EPS)",
    mins: 8,
    goal: "Compute EPS, and recognise when a rising EPS is not good news.",
    steps: [
      {
        type: "read",
        title: "Profit, divided by the number of slices",
        body: [
          "Nova Energy earned ₹512 crore and has 27.8 crore shares outstanding. Divide one by the other and each share earned ₹18.42. That is earnings per share.",
          "It exists because total profit is meaningless to you as a part-owner unless you know how many other part-owners there are. A company doubling its profit while tripling its share count has made each owner worse off.",
        ],
      },
      {
        type: "chart",
        title: "Nova Energy: net income and EPS, five fictional years",
        chart: {
          kind: "line",
          seriesIndex: 1,
          label: "EPS",
          valueFormat: "rupee2",
          zeroBase: true,
          data: [
            { label: "FY21", value: 15.30 }, { label: "FY22", value: 16.12 }, { label: "FY23", value: 17.02 },
            { label: "FY24", value: 17.41 }, { label: "FY25", value: 18.42 },
          ],
        },
        caption: "EPS, fictional. Net income over the same period rose from ₹352 Cr to ₹512 Cr — a 45% increase.",
        body: [
          "Net income rose 45% over five years. EPS rose only 20%. The gap is the share count creeping up — Nova has been issuing shares, and existing owners' claims have been diluted along the way.",
          "Reading only the profit line, this company looks like it grew 45%. From the perspective of somebody who held one share throughout, it grew 20%.",
        ],
      },
      {
        type: "read",
        title: "The other direction: buybacks",
        body: [
          "The same arithmetic runs in reverse. A company that buys back and cancels its own shares raises EPS without earning a single extra rupee, because the same profit is divided among fewer slices.",
          "This can be genuinely good — spending spare cash to concentrate each remaining owner's claim. It can also be cosmetic: borrowing money to buy shares, boosting EPS while quietly raising the risk of the business. The EPS line looks identical in both cases.",
        ],
        aside: {
          title: "Basic vs diluted EPS",
          text: "Diluted EPS assumes every outstanding option and convertible becomes a share. It is the more conservative figure and the one worth using. A large gap between basic and diluted tells you a lot of future dilution is already promised.",
        },
      },
      {
        type: "quiz",
        question: "A fictional company reports EPS up 14% while net income was flat. What happened?",
        options: [
          { text: "The company became more profitable", correct: false, why: "Net income was flat — the company earned exactly what it earned before. Profitability did not change." },
          { text: "The share count fell, most likely a buyback", correct: true, why: "Correct. With profit unchanged, EPS can only rise if the denominator shrank. The next question is how the buyback was funded." },
          { text: "It sold new shares to investors", correct: false, why: "Issuing shares raises the denominator, which would push EPS down, not up." },
        ],
      },
      {
        type: "read",
        title: "How to use it",
        body: [
          "Track EPS and net income together over several years. When they diverge, the share count is doing something worth understanding, and it is always worth knowing whether owners are being diluted or concentrated.",
          "EPS is also the denominator of the ratio most people quote about shares — the P/E — which is the next lesson.",
        ],
      },
      {
        type: "recap",
        points: [
          "EPS is net income divided by shares outstanding: profit per slice.",
          "Profit growing faster than EPS means owners are being diluted.",
          "Buybacks raise EPS without raising profit — sometimes healthy, sometimes cosmetic.",
          "Use diluted EPS, and always read it alongside total net income.",
        ],
      },
    ],
  },

  {
    id: "3-3",
    level: 3,
    title: "Understanding P/E ratios",
    mins: 10,
    goal: "Interpret a P/E honestly, including why a low one is not a bargain signal.",
    steps: [
      {
        type: "read",
        title: "What you pay for each rupee of profit",
        body: [
          "Nova Energy's share price is ₹453 and it earned ₹18.42 per share. Divide the price by the earnings and you get 24.6. That is the price-to-earnings ratio.",
          "Read it as a sentence: you are paying ₹24.60 for every ₹1 of annual profit the company currently produces. Said that way, the number stops being jargon and becomes a price tag you can actually think about.",
        ],
      },
      {
        type: "read",
        title: "The payback framing",
        body: [
          "There is a second reading that many people find clearer. If profits never grew and were all handed to you, a P/E of 24.6 means it takes about 24.6 years of earnings to get your money back.",
          "That is obviously a simplification — profits do change and are not all distributed — but it makes the number visceral. A P/E of 60 means six decades of current profits. That is not automatically wrong, but it tells you exactly how much growth the price is assuming.",
        ],
        aside: {
          title: "The P/E is a question, not a verdict",
          text: "It asks: what do future profits have to do, to justify this price? A high P/E demands strong growth. A low one demands only that things do not get worse.",
        },
      },
      {
        type: "chart",
        title: "Three fictional energy companies",
        chart: {
          kind: "bar",
          seriesIndex: 1,
          label: "P/E ratio",
          valueFormat: "mult1",
          data: [
            { label: "Nova", value: 24.6 }, { label: "Helios", value: 19.8 }, { label: "Meridian", value: 15.1 },
          ],
        },
        caption: "Fictional. Revenue growth over the same period: Nova 14.2%, Helios 9.4%, Meridian 4.1%.",
        body: [
          "Meridian is the 'cheapest' on this measure and is also growing slowest. Nova is the most expensive and growing fastest. This is the normal pattern, and it is why comparing P/Es without comparing growth tells you almost nothing.",
          "The real question is not which number is lowest. It is whether Nova's extra growth is worth the extra 9.5 turns of earnings you are paying for it — and whether that growth is durable.",
        ],
      },
      {
        type: "quiz",
        question: "A fictional company's P/E falls from 20 to 9 in six months. What is the most likely explanation?",
        options: [
          { text: "It has become a bargain", correct: false, why: "Sometimes, but this is the assumption that costs people money. The ratio fell — you still need to know which half of it moved and why." },
          { text: "Either the price fell or earnings jumped, and you cannot tell which without checking", correct: true, why: "Correct. A P/E is two numbers. A falling P/E can mean a collapsing price on bad news, or a one-off spike in earnings that will not repeat." },
          { text: "The company reduced its debt", correct: false, why: "Debt affects the P/E only indirectly through earnings. It is not what the ratio measures." },
        ],
      },
      {
        type: "read",
        title: "Why a low P/E is often a warning",
        body: [
          "Markets are not generous. When a company trades at 9 times earnings while its peers trade at 20, the usual reason is that a lot of people expect those earnings to fall. The low ratio is a forecast, not a discount.",
          "This is called a value trap: the ratio looks cheap against last year's profit, the profit then declines, and the ratio quietly climbs back to normal without the share price ever recovering. The number was accurate; the assumption that it would stay put was not.",
        ],
      },
      {
        type: "read",
        title: "When the P/E is useless",
        body: [
          "If a company loses money, EPS is negative and the P/E is meaningless — you cannot pay a multiple of a loss. It is usually just left blank.",
          "It is also unreliable for cyclical businesses. At the peak of a cycle profits are unusually high, which makes the P/E look low exactly when the shares are most expensive relative to normal conditions. For those companies the P/E inverts its usual signal.",
        ],
      },
      {
        type: "recap",
        points: [
          "P/E is price divided by earnings per share: what you pay per ₹1 of annual profit.",
          "It states how much future growth the current price is assuming.",
          "Comparing P/Es without comparing growth and durability is close to meaningless.",
          "A low P/E is frequently a forecast of falling earnings, not a discount.",
          "It is meaningless for loss-making companies and inverted for cyclical ones.",
        ],
      },
    ],
  },

  {
    id: "3-4",
    level: 3,
    title: "Return on equity (ROE)",
    mins: 9,
    goal: "Judge how well a company turns owners' capital into profit, and spot borrowed ROE.",
    steps: [
      {
        type: "read",
        title: "Profit per rupee of owners' money",
        body: [
          "Nova Energy earned ₹512 crore on shareholders' equity of ₹3,710 crore. That is a return on equity of 13.8% — for every ₹100 of owners' capital in the business, it produced ₹13.80 of profit last year.",
          "This is arguably the most important single ratio in company analysis, because it measures the thing you actually care about: how effectively your money is being put to work inside the business.",
        ],
      },
      {
        type: "read",
        title: "Why high ROE compounds",
        body: [
          "A company earning 20% on equity that reinvests its profit has 20% more capital working next year, earning 20% again. Left alone, that is how a modest business becomes a large one.",
          "A company earning 6% grows slowly no matter how hard it works. This is why sustained high ROE is the closest thing to a fingerprint of a genuinely good business — it is very hard to fake for a decade.",
        ],
        aside: {
          title: "Reinvestment is the catch",
          text: "High ROE only compounds if the company can deploy new capital at the same rate. A business earning 30% on its existing capital but with nowhere to put new money is better off paying dividends.",
        },
      },
      {
        type: "read",
        title: "The trap: ROE can be borrowed",
        body: [
          "Equity is the denominator, and debt shrinks it. A company can raise ROE without improving its operations at all, simply by borrowing money and buying back shares.",
          "Recall the leverage table from Level 2: the same business showed 20% ROE debt-free and 32.5% with heavy debt in an identical good year. The higher number came entirely from a smaller denominator, and the same structure produced 2.5% in a bad year.",
        ],
      },
      {
        type: "quiz",
        question: "Two fictional companies both report 22% ROE. One has no debt, the other has debt of twice its equity. What should you conclude?",
        options: [
          { text: "They are equally profitable businesses", correct: false, why: "The identical ratio hides very different businesses. One earns 22% on its own capital; the other needs substantial borrowed money to reach the same figure." },
          { text: "The debt-free company has the stronger underlying business", correct: true, why: "Correct. Achieving 22% without leverage means the operations themselves produce that return — and the result is far more durable in a bad year." },
          { text: "The indebted company is more efficient with capital", correct: false, why: "It is more leveraged, which is a financing choice, not efficiency. Its ROE will fall much further than the other's when profits dip." },
        ],
      },
      {
        type: "read",
        title: "How to check whether the ROE is real",
        body: [
          "Look at debt-to-equity alongside ROE, every time. If ROE is high and debt is low, the operations are genuinely strong. If ROE is high and debt is high, at least part of the return is borrowed and will reverse in a downturn.",
          "Also watch for a shrinking equity base. Large write-offs and aggressive buybacks both reduce the denominator, which flatters ROE while the business itself is unchanged or worse.",
        ],
      },
      {
        type: "recap",
        points: [
          "ROE is net income divided by shareholders' equity: profit per rupee of owners' capital.",
          "Sustained high ROE compounds and is hard to fake over long periods.",
          "Debt shrinks the denominator, so ROE can be raised without improving operations.",
          "Always read ROE and debt-to-equity together; high ROE with high debt is borrowed.",
        ],
      },
    ],
  },

  {
    id: "3-5",
    level: 3,
    title: "Debt-to-equity",
    mins: 8,
    goal: "Measure how much of the business is funded by lenders, and judge whether that is safe.",
    steps: [
      {
        type: "read",
        title: "Who funded this business?",
        body: [
          "Everything a company owns was paid for by lenders or by owners. Debt-to-equity states the mix: total debt divided by shareholders' equity.",
          "Nova Energy has ₹5,270 crore of debt against ₹3,710 crore of equity — a ratio of 1.42. Lenders have put in about ₹1.42 for every ₹1 the owners have.",
        ],
      },
      {
        type: "chart",
        title: "Nova Energy's debt-to-equity, five fictional years",
        chart: {
          kind: "line",
          seriesIndex: 3,
          label: "Debt-to-equity",
          valueFormat: "mult2",
          zeroBase: true,
          data: [
            { label: "FY21", value: 0.71 }, { label: "FY22", value: 0.84 }, { label: "FY23", value: 0.92 },
            { label: "FY24", value: 0.98 }, { label: "FY25", value: 1.42 },
          ],
        },
        caption: "Fictional. Note the jump in the final year — that shape is what matters, not the level.",
        body: [
          "A steady climb from 0.71 to 0.98, then a jump to 1.42 in a single year. Something specific happened in FY25 — a large acquisition, a major project, or a bad year that shrank equity.",
          "The trend line asks a much better question than the level does. 'Is 1.42 high?' has no universal answer. 'Why did this rise 45% in one year?' has a findable one.",
        ],
      },
      {
        type: "read",
        title: "There is no universal safe level",
        body: [
          "A utility with twenty-year contracted revenue can carry 2.0 comfortably. A fashion retailer at 1.0 may be in real danger, because its revenue can halve in a season while the payments do not.",
          "The right comparison is against companies facing the same forces, and against the company's own history. A number that is normal for the industry and stable over time is rarely the thing that hurts you.",
        ],
        aside: {
          title: "Pair it with interest cover",
          text: "Debt-to-equity shows how much is owed. Interest cover shows whether the company can currently pay for it. High debt with strong cover is a choice; high debt with weak cover is a countdown.",
        },
      },
      {
        type: "quiz",
        question: "A fictional retailer's debt-to-equity rises from 0.9 to 1.6 with no new borrowing. How?",
        options: [
          { text: "Impossible — the ratio can only rise if debt rises", correct: false, why: "The ratio has two sides. It rises if debt grows or if equity shrinks." },
          { text: "Equity fell — most likely losses or a large write-off", correct: true, why: "Correct. A loss or an impairment reduces equity, so the same debt now represents a much larger multiple of a smaller base." },
          { text: "It paid a large dividend, which counts as debt", correct: false, why: "A dividend does reduce equity and would push the ratio up — but it is not debt. The mechanism is the shrinking denominator, not new borrowing." },
        ],
      },
      {
        type: "read",
        title: "What to actually do with it",
        body: [
          "Read five years of debt-to-equity, note the direction, and explain any sharp move before doing anything else. Then check interest cover to see whether the current level is affordable.",
          "If the ratio is rising while operating profit is flat, the company is taking on obligations without the earnings to service them. That is the specific combination worth being cautious about.",
        ],
      },
      {
        type: "recap",
        points: [
          "Debt-to-equity is total debt divided by shareholders' equity: the funding mix.",
          "The trend and any sharp jump matter far more than the absolute level.",
          "Safe levels depend entirely on how predictable the company's revenue is.",
          "The ratio can rise from shrinking equity, with no new borrowing at all.",
        ],
      },
    ],
  },

  {
    id: "3-6",
    level: 3,
    title: "When ratios mislead you",
    mins: 11,
    goal: "Recognise the situations where a correctly-calculated ratio points the wrong way.",
    steps: [
      {
        type: "read",
        title: "The number is right and the conclusion is wrong",
        body: [
          "Everything in this level has been arithmetic you can check. The danger is not miscalculation — it is that a perfectly accurate ratio can lead you confidently to the wrong conclusion.",
          "This lesson is a catalogue of the ways that happens. Each one is common, and each has cost real investors real money.",
        ],
      },
      {
        type: "read",
        title: "One: the one-off year",
        body: [
          "Terra Foods sells a factory for ₹180 crore. That gain lands in net income, so EPS jumps, the P/E drops, and ROE spikes. Every ratio improves and the food business is exactly as good as it was yesterday.",
          "Next year there is no factory to sell, all the ratios revert, and the company appears to have deteriorated. It did not. It just had one unusual year that the ratios faithfully reported.",
        ],
        aside: {
          title: "The defence",
          text: "Look for the phrase 'exceptional', 'one-time' or 'discontinued operations' in the statements, and compute your ratios on profit excluding those items.",
        },
      },
      {
        type: "read",
        title: "Two: the shrinking denominator",
        body: [
          "ROE, debt-to-equity and book value all use equity on the bottom. A large write-off shrinks equity, which improves ROE and worsens debt-to-equity, both without any operating change.",
          "So a company that has just admitted a costly mistake can show a better return on equity the following year. The ratio is not lying; you are just reading the consequence of the write-off rather than a change in the business.",
        ],
      },
      {
        type: "read",
        title: "Three: the cycle",
        body: [
          "Cyclical companies — commodities, shipping, construction — earn a great deal at the peak and lose money at the trough. At the peak, high earnings make the P/E look low, exactly when the shares are most vulnerable.",
          "For these businesses the usual P/E signal is inverted: low P/E often marks the top and high P/E the bottom. Judging them requires averaging profits across a full cycle rather than using one year.",
        ],
      },
      {
        type: "quiz",
        question: "A fictional steel company trades at a P/E of 5 after a record year. What is the strongest reason for caution?",
        options: [
          { text: "A P/E of 5 always signals a failing company", correct: false, why: "Not always. The problem here is specific to cyclicality, not a rule about low multiples in general." },
          { text: "Cyclical earnings are at a peak, so the low P/E reflects unsustainable profits", correct: true, why: "Correct. Dividing today's price by peak-cycle earnings makes the shares look cheap precisely when the earnings are least likely to repeat." },
          { text: "Steel companies cannot be analysed with ratios", correct: false, why: "They can — using earnings averaged across a full cycle rather than a single peak year." },
        ],
      },
      {
        type: "read",
        title: "Four: comparing across industries",
        body: [
          "A software company with 80% gross margins and a supermarket with 4% net margins are not comparable on margins, and the comparison tells you nothing about which is the better business or the better investment.",
          "Ratios are only meaningful against peers facing the same economics, and against the company's own history. Cross-industry league tables of ratios are one of the most confidently misleading things in finance.",
        ],
      },
      {
        type: "read",
        title: "The discipline that survives all four",
        body: [
          "Never act on one ratio. Compute several, over at least five years, and look for the story they tell together. When two ratios disagree — rising ROE with rising debt, rising profit with falling cash — that disagreement is the most valuable signal you will get.",
          "The disagreement is where the real question lives. Ratios that all agree usually tell you what you already suspected; ratios that conflict tell you where to look.",
        ],
      },
      {
        type: "recap",
        points: [
          "One-off gains flatter every ratio for a year and then reverse.",
          "Write-offs shrink equity, improving ROE without any operating improvement.",
          "For cyclical companies a low P/E often marks the peak, not a bargain.",
          "Ratios are only comparable within an industry and against the company's own history.",
          "Conflicting ratios are the most valuable signal — that is where the question lives.",
        ],
      },
    ],
  },
];
