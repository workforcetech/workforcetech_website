export type InsightCategory = "Blog" | "Guide" | "News" | "Whitepaper";

export type Insight = {
  slug: string;
  title: string;
  category: InsightCategory;
  summary: string;
  content: string[];
  publishedDate: string;
  readTime: string;
  tags: string[];
};

export const insights: Insight[] = [
  {
    slug: "choosing-between-snowflake-and-databricks",
    title: "Choosing between Snowflake and Databricks for your data platform",
    category: "Guide",
    summary:
      "A practical framework for deciding between Snowflake and Databricks based on workload, team skills and cost structure — not vendor marketing.",
    content: [
      "The Snowflake vs Databricks decision is rarely as clean as vendor comparison sheets suggest. Both platforms have converged significantly over recent releases, and the right choice depends more on your workload mix and team skills than on any single feature comparison.",
      "If your primary workload is BI and analytics with a SQL-first team, Snowflake's simplicity and elasticity tends to win on time-to-value. If you have heavy data science and ML workloads alongside analytics, Databricks' unified lakehouse approach usually reduces platform sprawl.",
      "Cost structure matters as much as capability. Snowflake's per-second compute billing suits spiky, unpredictable workloads well, while Databricks' cluster-based model can be more cost-effective for sustained, high-throughput processing.",
      "Our recommendation: run a two-week proof of concept against your actual workloads and cost profile before committing. The right answer is workload-specific, not universal.",
    ],
    publishedDate: "2026-06-02",
    readTime: "6 min read",
    tags: ["Data Engineering", "Snowflake", "Databricks"],
  },
  {
    slug: "ai-agents-in-production-what-actually-works",
    title: "AI agents in production: what actually works in 2026",
    category: "Blog",
    summary:
      "Beyond the demos — what we've learned deploying AI agents into real enterprise workflows over the last two years.",
    content: [
      "Most AI agent failures we see in enterprise deployments aren't model failures — they're scope failures. Agents given too much autonomy over too many workflows tend to compound small errors into large ones.",
      "The deployments that work well share a pattern: narrow, well-defined scope; clear escalation paths to a human; and evaluation frameworks that run continuously in production, not just at launch.",
      "Retrieval-augmented generation remains the most reliable way to ground agent responses in your actual business data, but the quality of the retrieval layer matters more than the choice of underlying model.",
      "If you're evaluating AI agents for a workflow, start by asking what a wrong answer costs you. That answer should determine how much autonomy the agent is given before a human reviews its output.",
    ],
    publishedDate: "2026-06-20",
    readTime: "7 min read",
    tags: ["AI", "AI Agents", "Generative AI"],
  },
  {
    slug: "skilled-worker-sponsorship-guide-for-employers",
    title: "A UK employer's guide to Skilled Worker sponsorship",
    category: "Guide",
    summary:
      "What UK employers need to know about sponsoring technology talent under the Skilled Worker route.",
    content: [
      "Sponsoring a Skilled Worker requires a valid sponsor licence, a genuine vacancy that meets the relevant skill and salary thresholds, and a Certificate of Sponsorship issued to the candidate before they apply for their visa.",
      "Salary thresholds and eligible occupation codes are updated periodically, so employers should confirm current requirements before assuming a role qualifies.",
      "Processing timelines vary, but employers should generally plan for several weeks between issuing a Certificate of Sponsorship and a candidate being able to start work, once visa processing is included.",
      "We support employers through the sponsorship process end-to-end — from licence guidance to candidate placement — but this guide is not a substitute for advice from the Home Office or a qualified immigration adviser for your specific situation.",
    ],
    publishedDate: "2026-05-15",
    readTime: "8 min read",
    tags: ["Recruitment", "Visa Sponsorship", "Skilled Worker"],
  },
  {
    slug: "cloud-migration-cost-overruns",
    title: "Why cloud migrations go over budget — and how to avoid it",
    category: "Whitepaper",
    summary:
      "Analysis of the most common causes of cloud migration cost overruns, drawn from enterprise migration engagements.",
    content: [
      "Cloud migration cost overruns are rarely caused by the migration itself — they're usually caused by underestimated dependency mapping and unplanned re-architecture discovered mid-migration.",
      "The single biggest predictor of an on-budget migration is the quality of the discovery phase. Migrations that skip or rush application dependency mapping consistently run over budget and timeline.",
      "FinOps discipline needs to start before migration, not after. Establishing cost visibility and tagging standards during migration prevents the common pattern of 'lift, shift, and lose track of spend'.",
      "Our recommendation for any migration over 50 workloads: budget discovery as its own funded phase, with a go/no-go decision point before full migration begins.",
    ],
    publishedDate: "2026-04-28",
    readTime: "9 min read",
    tags: ["Cloud Engineering", "FinOps", "Migration"],
  },
  {
    slug: "workforce-tech-launches-ai-automation-practice",
    title: "Workforce Tech launches dedicated AI & Automation practice",
    category: "News",
    summary:
      "Workforce Tech expands its consulting capability with a dedicated practice for generative AI, AI agents and intelligent automation.",
    content: [
      "Workforce Tech today announced the launch of a dedicated AI & Automation practice, bringing together specialists in generative AI, AI agent development and intelligent document processing.",
      "The new practice will focus on production-grade AI deployments for enterprise clients across financial services, insurance, retail and manufacturing.",
      "This expansion builds on Workforce Tech's existing data engineering and cloud engineering capability, reflecting growing client demand for AI solutions grounded in well-governed data platforms.",
    ],
    publishedDate: "2026-03-10",
    readTime: "3 min read",
    tags: ["Company News", "AI"],
  },
  {
    slug: "resume-guidance-for-technology-candidates",
    title: "What actually gets technology candidates shortlisted",
    category: "Guide",
    summary:
      "Practical, specific resume guidance for engineers, data professionals and architects based on what hiring managers actually screen for.",
    content: [
      "Hiring managers spend seconds, not minutes, on a first resume pass. Lead with outcomes and scale — systems supported, data volumes handled, team size — not just a list of technologies.",
      "List technologies you've used in production, not everything you've ever touched in a tutorial. Recruiters and hiring managers can tell the difference in the interview within minutes.",
      "For contract roles, lead with the specific engagements and outcomes from your last two to three contracts. For permanent roles, show progression and depth within fewer, more detailed roles.",
      "If you're applying for a visa-sponsored role, be upfront about your visa status and timeline early in the process — it saves everyone time and doesn't count against you with employers who sponsor.",
    ],
    publishedDate: "2026-02-18",
    readTime: "5 min read",
    tags: ["Careers", "Resume Guidance"],
  },
];

export const insightCategories: InsightCategory[] = ["Blog", "Guide", "News", "Whitepaper"];

export function getInsightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}