/**
 * Shared "Case Studies" and "Insights" blocks on the service pages. Case studies come from the
 * backend only (components/service/live-data.ts): there is no static copy. INSIGHTS below is the
 * blog fallback, used only when the backend has no posts to show.
 */

/** Filter tabs, in this order; categories the backend adds later are appended. */
export const CASE_CATEGORIES: string[] = ["AI/ML", "DevOps", "Blockchain"];

export type CaseCard = {
  title: string;
  text: string;
  category?: string;
  slug?: string;
  image?: string;
  imageAlt?: string;
  /** Tech stack chips (the backend's `chips`). */
  tech?: string[];
};
export type Insight = { title: string; date: string; slug?: string };

export const CASE_STUDIES_INTRO = {
  title: "Case Studies",
  text: "Dive into our recent case studies to explore our AI & ML expertise",
};

/** Latest posts from the live "Insights" block (as of 2026-11-26). */
export const INSIGHTS: Insight[] = [
  { title: "How to Test AI Agents Before Enterprise Deployment: A Practical Quality Checklist", date: "November 11, 2026" },
  { title: "AI Evaluation in Production: Metrics That Determine LLM Reliability", date: "November 2, 2026" },
  {
    title: "AI Governance for Multi-Agent Systems: Identity, Permissions, Audit Trails, and Accountability",
    date: "October 27, 2026",
  },
  { title: "Agentic AI for Data Science: Build Models, Not Cleanup Scripts", date: "October 22, 2026" },
];
