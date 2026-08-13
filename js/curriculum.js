/* ============================================================
   InvestIQ — curriculum index
   Assembles the written lessons and describes the levels that
   are still being written. Nothing here claims a lesson exists
   before its content does.
   ============================================================ */

import level1 from "./content/level1.js";
import level2 from "./content/level2.js";
import level3 from "./content/level3.js";

/* Every lesson that has real content, in teaching order */
export const allLessons = [...level1, ...level2, ...level3];

export const lessonById = Object.fromEntries(allLessons.map((l) => [l.id, l]));

export const lessonsForLevel = (n) => allLessons.filter((l) => l.level === n);

export function neighbours(id) {
  const i = allLessons.findIndex((l) => l.id === id);
  return {
    index: i,
    prev: i > 0 ? allLessons[i - 1] : null,
    next: i >= 0 && i < allLessons.length - 1 ? allLessons[i + 1] : null,
  };
}

/* Levels. `written: true` means every lesson in it is playable today. */
export const levelMeta = [
  {
    n: 1, title: "Financial Foundations",
    desc: "Stocks, shares, markets, risk, return and diversification.",
    written: true,
  },
  {
    n: 2, title: "Understanding Companies",
    desc: "Revenue, profit, debt, cash flow and financial statements.",
    written: true,
  },
  {
    n: 3, title: "Reading the Numbers",
    desc: "P/E, EPS, ROE, debt-to-equity and other financial ratios.",
    written: true,
  },
  {
    n: 4, title: "Analyzing Companies",
    desc: "Compare fictional companies and make evidence-based decisions.",
    written: false,
    preview: [
      "Building a comparison table",
      "Reading five years, not one quarter",
      "Evidence vs narrative",
    ],
    /* This level's skill is already practisable on the company page. */
    practiceHref: "company.html",
    practiceLabel: "Practise it now on Nova Energy",
  },
  {
    n: 5, title: "Build Your Portfolio",
    desc: "Allocate virtual money across simulated investments.",
    written: false,
    preview: [
      "Position sizing with simulated money",
      "Concentration and its cost",
      "Writing down your reason before you act",
    ],
    practiceHref: "simulator.html",
    practiceLabel: "Practise it now in the simulator",
  },
  {
    n: 6, title: "Survive the Market",
    desc: "Respond to unexpected simulated market events.",
    written: false,
    preview: [
      "What a drawdown feels like",
      "Reacting to news vs reacting to loss",
      "Rebalancing without panicking",
    ],
    practiceHref: "simulator.html",
    practiceLabel: "Practise it now in the simulator",
  },
  {
    n: 7, title: "Think Like an Investor",
    desc: "Defend decisions, review mistakes and improve strategy.",
    written: false,
    preview: [
      "Defending a decision to the mentor",
      "Finding your repeated mistakes",
      "Writing an investment policy for yourself",
    ],
  },
];

export const writtenLevels = levelMeta.filter((l) => l.written);

export const totals = {
  lessons: allLessons.length,
  minutes: allLessons.reduce((sum, l) => sum + l.mins, 0),
  levels: writtenLevels.length,
  /* Every quiz across the written curriculum */
  questions: allLessons.reduce(
    (sum, l) => sum + l.steps.filter((s) => s.type === "quiz").length, 0
  ),
};
