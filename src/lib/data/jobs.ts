export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  remote: "On-site" | "Hybrid" | "Remote";
  type: "Permanent" | "Contract";
  visaSponsorship: boolean;
  salaryMin: number;
  salaryMax: number;
  technologies: string[];
  postedDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  {
    slug: "senior-data-engineer-snowflake",
    title: "Senior Data Engineer (Snowflake)",
    department: "Data Engineering",
    location: "London, UK",
    remote: "Hybrid",
    type: "Permanent",
    visaSponsorship: true,
    salaryMin: 70000,
    salaryMax: 90000,
    technologies: ["Snowflake", "Python", "SQL", "Apache Spark"],
    postedDate: "2026-06-30",
    summary:
      "Join a client-facing data engineering team building lakehouse platforms for enterprise clients across financial services and retail.",
    responsibilities: [
      "Design and build ETL/ELT pipelines into Snowflake for enterprise clients",
      "Partner with client data teams to define data models and governance standards",
      "Mentor mid-level engineers on pipeline design and testing practices",
    ],
    requirements: [
      "4+ years of data engineering experience, including Snowflake or a comparable cloud warehouse",
      "Strong SQL and Python skills",
      "Experience working directly with enterprise clients",
    ],
  },
  {
    slug: "cloud-engineer-aws-contract",
    title: "Cloud Engineer (AWS) — Contract",
    department: "Cloud Engineering",
    location: "Manchester, UK",
    remote: "Remote",
    type: "Contract",
    visaSponsorship: false,
    salaryMin: 450,
    salaryMax: 550,
    technologies: ["AWS", "Terraform", "Kubernetes", "Docker"],
    postedDate: "2026-07-02",
    summary:
      "6-month initial contract supporting a landing zone build and workload migration for a retail client.",
    responsibilities: [
      "Build and maintain AWS landing zone infrastructure using Terraform",
      "Support migration of containerised workloads to Amazon EKS",
      "Implement cost governance and monitoring across environments",
    ],
    requirements: [
      "Proven experience building AWS landing zones and infrastructure as code",
      "Hands-on Kubernetes and Docker experience",
      "Comfortable working to day-rate contract terms",
    ],
  },
  {
    slug: "ai-engineer-llm-integration",
    title: "AI Engineer — LLM Integration",
    department: "AI & Automation",
    location: "London, UK",
    remote: "Hybrid",
    type: "Permanent",
    visaSponsorship: true,
    salaryMin: 75000,
    salaryMax: 100000,
    technologies: ["OpenAI", "Python", "PostgreSQL"],
    postedDate: "2026-06-25",
    summary:
      "Build production AI agents and retrieval-augmented generation systems for enterprise clients across regulated industries.",
    responsibilities: [
      "Design and build LLM-powered agents and RAG pipelines using OpenAI and Azure OpenAI",
      "Implement evaluation, monitoring and guardrail frameworks for production AI systems",
      "Work directly with client stakeholders to translate use cases into shipped features",
    ],
    requirements: [
      "3+ years building production AI/ML systems, with recent LLM integration experience",
      "Strong Python skills and comfort working with vector databases and retrieval systems",
      "Experience deploying AI systems in regulated or enterprise environments is a plus",
    ],
  },
  {
    slug: "devops-engineer-permanent",
    title: "DevOps Engineer",
    department: "Software Development",
    location: "Birmingham, UK",
    remote: "Hybrid",
    type: "Permanent",
    visaSponsorship: true,
    salaryMin: 55000,
    salaryMax: 72000,
    technologies: ["Docker", "Kubernetes", "GitHub", "CI/CD", "Terraform"],
    postedDate: "2026-06-18",
    summary:
      "Own CI/CD pipelines and deployment infrastructure for client engineering teams delivering enterprise software.",
    responsibilities: [
      "Design and maintain CI/CD pipelines across client engagements",
      "Support containerisation and Kubernetes deployment for client applications",
      "Improve build, test and release reliability across delivery teams",
    ],
    requirements: [
      "3+ years in a DevOps or platform engineering role",
      "Strong experience with GitHub Actions or equivalent CI/CD tooling",
      "Working knowledge of Kubernetes in production environments",
    ],
  },
  {
    slug: "business-analyst-financial-services",
    title: "Business Analyst — Financial Services",
    department: "Technology Consulting",
    location: "Edinburgh, UK",
    remote: "On-site",
    type: "Contract",
    visaSponsorship: false,
    salaryMin: 350,
    salaryMax: 425,
    technologies: ["SQL", "Power BI"],
    postedDate: "2026-07-05",
    summary:
      "3-month contract supporting requirements gathering and process mapping for a core banking modernisation programme.",
    responsibilities: [
      "Run requirements workshops with banking operations and technology stakeholders",
      "Document current and target-state process maps",
      "Support UAT planning and execution alongside the delivery team",
    ],
    requirements: [
      "Proven business analysis experience within banking or financial services",
      "Strong stakeholder management and documentation skills",
      "Familiarity with Power BI reporting is a plus",
    ],
  },
  {
    slug: "solutions-architect-enterprise",
    title: "Solutions Architect",
    department: "Technology Consulting",
    location: "London, UK",
    remote: "Hybrid",
    type: "Permanent",
    visaSponsorship: true,
    salaryMin: 95000,
    salaryMax: 120000,
    technologies: ["AWS", "Azure", "Kubernetes", "Terraform"],
    postedDate: "2026-06-10",
    summary:
      "Lead solution architecture for enterprise cloud and data transformation engagements across multiple client accounts.",
    responsibilities: [
      "Own end-to-end solution architecture across client cloud and data programmes",
      "Present architecture recommendations directly to client technology leadership",
      "Set technical standards and review designs across delivery teams",
    ],
    requirements: [
      "8+ years in solutions or enterprise architecture roles",
      "Deep experience across at least one hyperscaler cloud platform",
      "Strong client-facing communication and presentation skills",
    ],
  },
];

export const jobLocations = Array.from(new Set(jobs.map((job) => job.location)));
export const jobTechnologies = Array.from(new Set(jobs.flatMap((job) => job.technologies))).sort();

export function getJobBySlug(slug: string) {
  return jobs.find((job) => job.slug === slug);
}