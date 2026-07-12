/**
 * Placeholder leadership profiles. Replace with real leadership names,
 * bios and photography before launch.
 */
export type TeamMember = {
  role: string;
  bio: string;
  initials: string;
};

export const leadership: TeamMember[] = [
  {
    role: "Chief Executive Officer",
    bio: "20+ years leading technology consulting and delivery organisations across financial services and retail.",
    initials: "CE",
  },
  {
    role: "Chief Technology Officer",
    bio: "Deep expertise in cloud architecture and platform engineering at enterprise scale.",
    initials: "CT",
  },
  {
    role: "Head of Data & AI",
    bio: "Leads data engineering and AI delivery, with a background in enterprise data platform architecture.",
    initials: "DA",
  },
  {
    role: "Head of Talent & Recruitment",
    bio: "Oversees permanent, contract and international placement across the technology practice.",
    initials: "HT",
  },
];

export const values = [
  {
    title: "Outcomes over output",
    description: "We measure success by the business result achieved, not the hours logged or lines shipped.",
  },
  {
    title: "Technical honesty",
    description: "We tell clients what we actually think — including when the answer isn't what they hoped to hear.",
  },
  {
    title: "People, not just placements",
    description: "Every candidate we place and every consultant we deploy is someone we'd be proud to work alongside.",
  },
  {
    title: "Built to last",
    description: "We design systems and teams that our clients can run independently, long after we've left.",
  },
];

export const journey = [
  { year: "2023", title: "Workforce Tech founded", description: "Founded in London with a focus on cloud and data engineering consulting." },
  { year: "2024", title: "Recruitment practice launched", description: "Expanded into permanent and contract recruitment across engineering and data roles." },
  { year: "2025", title: "AI & Automation practice launched", description: "Built a dedicated practice for generative AI, AI agents and intelligent automation." },
  { year: "2026", title: "International talent placement", description: "Extended into Skilled Worker sponsorship and international talent placement." },
];