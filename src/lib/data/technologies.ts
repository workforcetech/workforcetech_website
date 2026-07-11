export type TechnologyCategory = "Cloud" | "Data & Analytics" | "AI" | "Engineering & DevOps" | "Database";

export type Technology = {
  name: string;
  category: TechnologyCategory;
};

export const technologies: Technology[] = [
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Google Cloud", category: "Cloud" },
  { name: "Snowflake", category: "Data & Analytics" },
  { name: "Databricks", category: "Data & Analytics" },
  { name: "Microsoft Fabric", category: "Data & Analytics" },
  { name: "Power BI", category: "Data & Analytics" },
  { name: "Apache Spark", category: "Data & Analytics" },
  { name: "Python", category: "Engineering & DevOps" },
  { name: "SQL", category: "Database" },
  { name: "Terraform", category: "Engineering & DevOps" },
  { name: "Docker", category: "Engineering & DevOps" },
  { name: "Kubernetes", category: "Engineering & DevOps" },
  { name: "GitHub", category: "Engineering & DevOps" },
  { name: "CI/CD", category: "Engineering & DevOps" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "OpenAI", category: "AI" },
];

export const technologyCategories: TechnologyCategory[] = [
  "Cloud",
  "Data & Analytics",
  "AI",
  "Engineering & DevOps",
  "Database",
];