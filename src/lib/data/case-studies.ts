export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  service: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  kpis: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tier-1-retail-bank-data-platform",
    client: "A Tier-1 UK retail bank",
    industry: "Banking & Financial Services",
    service: "Data Engineering",
    title: "Modernising fraud detection with a real-time data platform",
    summary:
      "A cloud-native, streaming data platform that cut fraud detection latency from hours to seconds.",
    problem:
      "The bank's fraud detection ran on overnight batch jobs against a legacy on-premise warehouse, meaning fraudulent transactions were often flagged a full day after they occurred.",
    solution:
      "We designed and built a streaming data platform on Azure using event-driven ingestion and a Databricks lakehouse, replacing the nightly batch process with real-time transaction scoring.",
    outcome:
      "Fraud signals now reach investigation teams within seconds of a transaction, with the platform scaled to handle national peak-hour transaction volume without added infrastructure cost.",
    kpis: [
      { label: "Detection latency", value: "from 24h to <10s" },
      { label: "False positive rate", value: "-27%" },
      { label: "Infrastructure cost", value: "-19%" },
    ],
  },
  {
    slug: "european-retailer-cloud-migration",
    client: "A European multi-brand retailer",
    industry: "Retail & E-commerce",
    service: "Cloud Engineering",
    title: "Migrating a peak-critical e-commerce platform to AWS",
    summary:
      "A phased, zero-downtime migration that made Black Friday a non-event for the platform team.",
    problem:
      "The retailer's e-commerce platform ran on ageing on-premise infrastructure that struggled to handle seasonal peaks, resulting in repeated outages during high-traffic events.",
    solution:
      "We migrated the platform to AWS in risk-managed waves, rebuilding the checkout and inventory services on auto-scaling infrastructure with infrastructure as code and blue-green deployment.",
    outcome:
      "The platform absorbed its highest-ever traffic during the following peak trading period with zero downtime, while overall infrastructure spend fell year-on-year.",
    kpis: [
      { label: "Peak-day uptime", value: "100%" },
      { label: "Page load time", value: "-41%" },
      { label: "Infrastructure cost", value: "-24%" },
    ],
  },
  {
    slug: "insurer-intelligent-document-processing",
    client: "A national insurance provider",
    industry: "Insurance",
    service: "AI & Automation",
    title: "Automating claims intake with intelligent document processing",
    summary:
      "An AI-powered document pipeline that cut manual claims processing time by more than half.",
    problem:
      "Claims handlers spent hours manually reading, classifying and entering data from scanned claim forms and supporting documents, creating a processing bottleneck.",
    solution:
      "We built an intelligent document processing pipeline using OCR and OpenAI-based extraction models, automatically classifying documents and populating claims systems via API, with handlers reviewing exceptions only.",
    outcome:
      "Claims handlers now focus on complex exceptions rather than manual data entry, with average claims processing time reduced significantly and consistent data quality across submissions.",
    kpis: [
      { label: "Manual processing time", value: "-58%" },
      { label: "Data entry error rate", value: "-63%" },
      { label: "Claims processed per handler", value: "+2.1x" },
    ],
  },
  {
    slug: "manufacturer-supply-chain-visibility",
    client: "A global industrial manufacturer",
    industry: "Manufacturing",
    service: "Digital Transformation",
    title: "Building end-to-end supply chain visibility across 12 sites",
    summary:
      "A unified operating model and data platform connecting factory floor systems to enterprise planning.",
    problem:
      "Twelve manufacturing sites operated on disconnected planning and shop-floor systems, leaving leadership without a real-time view of production or supply chain risk.",
    solution:
      "We led an eighteen-month transformation programme that unified planning processes across sites and connected shop-floor OT systems to a central data platform, supported by structured change management.",
    outcome:
      "Leadership now has a single, real-time view of production and supply chain risk across all sites, with planning teams responding to disruptions days faster than before.",
    kpis: [
      { label: "Sites unified", value: "12" },
      { label: "Planning response time", value: "-4 days" },
      { label: "Forecast accuracy", value: "+22%" },
    ],
  },
  {
    slug: "logistics-network-realtime-tracking",
    client: "A UK-wide logistics network",
    industry: "Logistics & Supply Chain",
    service: "Software Development",
    title: "Real-time shipment tracking across 400+ delivery partners",
    summary:
      "A partner-integration platform giving customers and operations live shipment visibility.",
    problem:
      "The logistics network relied on manual status updates from delivery partners, meaning customers and internal operations teams had no reliable, real-time visibility of shipment status.",
    solution:
      "We built a partner integration platform with a unified API layer connecting over 400 delivery partners, feeding a real-time tracking dashboard for operations and a customer-facing tracking experience.",
    outcome:
      "Customers and operations teams now track shipments in real time, and support ticket volume related to delivery status enquiries dropped sharply within the first quarter after launch.",
    kpis: [
      { label: "Delivery partners integrated", value: "400+" },
      { label: "Status enquiry tickets", value: "-46%" },
      { label: "On-time delivery visibility", value: "99.4%" },
    ],
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}