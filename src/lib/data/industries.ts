export type Industry = {
  slug: string;
  name: string;
  summary: string;
  heroDescription: string;
  icon: string;
  challenges: string[];
  solutions: { title: string; description: string }[];
  relatedServices: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Secure, compliant technology for providers, payers and health-tech innovators.",
    heroDescription:
      "We help healthcare organisations modernise clinical and operational systems while maintaining strict standards for data protection, availability and patient safety.",
    icon: "HeartPulse",
    challenges: [
      "Legacy patient systems that can't scale with demand",
      "Fragmented data across clinical and operational platforms",
      "Rising pressure to adopt AI safely and responsibly",
    ],
    solutions: [
      { title: "Interoperable data platforms", description: "Unifying clinical and operational data into governed, accessible platforms." },
      { title: "Secure cloud migration", description: "Migrating sensitive workloads to cloud with strict access and audit controls." },
      { title: "AI-assisted operations", description: "Automating administrative workload so clinical teams focus on patients." },
    ],
    relatedServices: ["data-engineering", "cloud-engineering", "ai-solutions"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    summary: "Platforms and data that keep pace with peak trading and shifting customer expectations.",
    heroDescription:
      "From storefront to supply chain, we help retail and e-commerce businesses build resilient platforms and data foundations that convert traffic into revenue.",
    icon: "ShoppingBag",
    challenges: [
      "Platforms that can't handle peak trading events",
      "Disconnected customer data across channels",
      "Slow time-to-market for new digital experiences",
    ],
    solutions: [
      { title: "Elastic cloud infrastructure", description: "Auto-scaling architecture built to absorb seasonal and promotional spikes." },
      { title: "Unified customer data platforms", description: "A single view of the customer across web, app and in-store channels." },
      { title: "Rapid product engineering", description: "Agile software delivery that ships new commerce capability faster." },
    ],
    relatedServices: ["cloud-engineering", "software-development", "data-engineering"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    summary: "Modernised underwriting, claims and data platforms for a changing risk landscape.",
    heroDescription:
      "We support insurers in modernising core systems and data platforms to price risk more accurately, process claims faster and meet growing regulatory demands.",
    icon: "ShieldCheck",
    challenges: [
      "Legacy policy and claims administration systems",
      "Manual, document-heavy underwriting processes",
      "Increasing regulatory and reporting requirements",
    ],
    solutions: [
      { title: "Intelligent document processing", description: "Automating extraction and validation from claims and underwriting documents." },
      { title: "Data platform modernisation", description: "Cloud data platforms that support real-time risk and reporting analytics." },
      { title: "Core system integration", description: "APIs that connect legacy policy systems with modern digital experiences." },
    ],
    relatedServices: ["ai-solutions", "data-engineering", "technology-consulting"],
  },
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    summary: "Secure, compliant technology delivery for banks, lenders and financial platforms.",
    heroDescription:
      "We deliver technology consulting, cloud engineering and data platforms for banking and financial services organisations operating under strict regulatory scrutiny.",
    icon: "Landmark",
    challenges: [
      "Regulatory pressure on data governance and reporting",
      "Legacy core banking and payments infrastructure",
      "Demand for real-time data and fraud detection",
    ],
    solutions: [
      { title: "Regulated cloud architecture", description: "Cloud landing zones designed against financial services compliance requirements." },
      { title: "Real-time data platforms", description: "Streaming data architectures that support fraud detection and real-time reporting." },
      { title: "Core modernisation", description: "Incremental modernisation of core banking systems without disrupting operations." },
    ],
    relatedServices: ["data-engineering", "cloud-engineering", "digital-transformation"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Connected data and automation across the shop floor and supply chain.",
    heroDescription:
      "We help manufacturers connect operational and enterprise data, automate manual processes and build the digital foundation for smart, resilient operations.",
    icon: "Factory",
    challenges: [
      "Disconnected OT and IT systems",
      "Limited visibility across the supply chain",
      "Manual quality and compliance reporting",
    ],
    solutions: [
      { title: "OT/IT data integration", description: "Connecting shop-floor systems with enterprise data platforms for full visibility." },
      { title: "Supply chain analytics", description: "Data platforms that surface supply chain risk and performance in near real-time." },
      { title: "Process automation", description: "Automating manual quality, compliance and reporting workflows." },
    ],
    relatedServices: ["data-engineering", "digital-transformation", "ai-solutions"],
  },
  {
    slug: "government-public-sector",
    name: "Government & Public Sector",
    summary: "Trusted digital delivery for public bodies, built for accountability and scale.",
    heroDescription:
      "We support public sector organisations in delivering digital services that are secure, accessible and built to withstand public and regulatory scrutiny.",
    icon: "Building2",
    challenges: [
      "Ageing legacy systems supporting critical services",
      "High bar for accessibility and public accountability",
      "Constrained budgets alongside rising service demand",
    ],
    solutions: [
      { title: "Legacy modernisation", description: "Careful, risk-managed modernisation of citizen-facing and back-office systems." },
      { title: "Accessible digital services", description: "WCAG-compliant digital services designed around real citizen needs." },
      { title: "Secure cloud delivery", description: "Cloud architectures that meet public sector security and governance standards." },
    ],
    relatedServices: ["digital-transformation", "software-development", "cloud-engineering"],
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    summary: "Scalable platforms and data for content, audience and rights management.",
    heroDescription:
      "We help media and entertainment organisations scale content platforms, understand audiences through data, and adopt AI for content operations.",
    icon: "Clapperboard",
    challenges: [
      "Content platforms strained by growing audience demand",
      "Fragmented audience and engagement data",
      "Manual content tagging and rights management",
    ],
    solutions: [
      { title: "Scalable content platforms", description: "Cloud-native platforms built to handle unpredictable audience demand." },
      { title: "Audience data platforms", description: "Unified audience data that powers personalisation and monetisation." },
      { title: "AI content operations", description: "AI-assisted tagging, metadata and rights workflows that reduce manual effort." },
    ],
    relatedServices: ["ai-solutions", "cloud-engineering", "software-development"],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Digital platforms and data that support learners, educators and institutions.",
    heroDescription:
      "We work with education providers to modernise learning platforms, unify student data and introduce AI tools that support — not replace — educators.",
    icon: "GraduationCap",
    challenges: [
      "Disconnected student and learning management systems",
      "Limited data visibility into student outcomes",
      "Growing interest in AI with limited governance",
    ],
    solutions: [
      { title: "Unified student data platforms", description: "Bringing together learning, attendance and outcome data into one platform." },
      { title: "Learning platform modernisation", description: "Modern, accessible platforms that support hybrid and remote learning." },
      { title: "Responsible AI adoption", description: "AI tools for educators and administrators, deployed with clear governance." },
    ],
    relatedServices: ["data-engineering", "software-development", "ai-solutions"],
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    summary: "Real-time visibility and automation across complex logistics networks.",
    heroDescription:
      "We help logistics and supply chain businesses gain real-time visibility across their networks and automate the operational processes that slow them down.",
    icon: "Truck",
    challenges: [
      "Limited real-time visibility across the supply chain",
      "Manual, paper-based operational processes",
      "Legacy systems that can't integrate with partners",
    ],
    solutions: [
      { title: "Real-time tracking platforms", description: "Streaming data platforms that provide live visibility across the network." },
      { title: "Process automation", description: "Automating manual documentation, scheduling and exception handling." },
      { title: "Partner system integration", description: "APIs that connect carriers, warehouses and enterprise systems." },
    ],
    relatedServices: ["data-engineering", "software-development", "cloud-engineering"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}