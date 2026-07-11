export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  heroDescription: string;
  icon: string;
  stats: { label: string; value: string }[];
  capabilities: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  technologies: string[];
  relatedIndustries: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "technology-consulting",
    name: "Technology Consulting",
    shortName: "Consulting",
    summary:
      "Advisory and delivery expertise that turns technology strategy into measurable business outcomes.",
    heroDescription:
      "We work alongside your leadership team to define technology strategy, architecture and delivery roadmaps that hold up under real operating pressure — not just in a slide deck.",
    icon: "Compass",
    stats: [
      { label: "Enterprise engagements delivered", value: "80+" },
      { label: "Average time to first value", value: "6 wks" },
      { label: "Client retention rate", value: "94%" },
    ],
    capabilities: [
      {
        title: "Technology strategy & roadmapping",
        description:
          "Align technology investment with business objectives through a clear, sequenced roadmap that leadership and engineering both buy into.",
      },
      {
        title: "Solution architecture",
        description:
          "Enterprise and solution-level architecture that balances scalability, cost and delivery speed across cloud, data and application layers.",
      },
      {
        title: "Vendor & platform selection",
        description:
          "Independent, evidence-based evaluation of platforms and vendors, so decisions are driven by fit — not by the loudest sales pitch.",
      },
      {
        title: "Delivery governance",
        description:
          "Programme and delivery oversight that keeps complex, multi-vendor initiatives accountable to scope, budget and timeline.",
      },
    ],
    process: [
      { step: "01", title: "Discover", description: "We assess current-state architecture, delivery capability and business constraints." },
      { step: "02", title: "Define", description: "We co-create a roadmap with clear milestones, ownership and success metrics." },
      { step: "03", title: "Deliver", description: "Our consultants embed with your teams to execute, not just advise from the sidelines." },
      { step: "04", title: "Scale", description: "We hand over documented, sustainable capability so your teams can run independently." },
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Terraform", "GitHub"],
    relatedIndustries: ["banking-financial-services", "healthcare", "manufacturing"],
    faqs: [
      {
        question: "Do you only advise, or do you also deliver?",
        answer:
          "Both. Our consultants embed directly with your engineering and product teams to deliver against the roadmap, with governance to keep the wider programme accountable.",
      },
      {
        question: "How quickly can a consulting engagement start?",
        answer:
          "Most engagements begin within two to three weeks of scoping, depending on the depth of discovery required and stakeholder availability.",
      },
    ],
  },
  {
    slug: "cloud-engineering",
    name: "Cloud Engineering",
    shortName: "Cloud",
    summary:
      "Cloud architecture, migration and platform engineering across AWS, Azure and Google Cloud.",
    heroDescription:
      "From lift-and-shift migrations to cloud-native platform builds, we design and operate infrastructure that scales with your business and stands up to audit.",
    icon: "Cloud",
    stats: [
      { label: "Cloud workloads migrated", value: "250+" },
      { label: "Average infra cost reduction", value: "32%" },
      { label: "Multi-cloud certified engineers", value: "60+" },
    ],
    capabilities: [
      {
        title: "Cloud migration",
        description:
          "Structured, risk-managed migration of applications and workloads to AWS, Azure or Google Cloud with minimal business disruption.",
      },
      {
        title: "Landing zone & platform engineering",
        description:
          "Secure, well-governed cloud foundations — networking, identity, cost controls — built with infrastructure as code.",
      },
      {
        title: "Kubernetes & containers",
        description:
          "Container platform design and operations using Kubernetes, Docker and managed orchestration services.",
      },
      {
        title: "FinOps & cost optimisation",
        description:
          "Continuous visibility and control over cloud spend, so growth in usage doesn't mean unchecked growth in cost.",
      },
    ],
    process: [
      { step: "01", title: "Assess", description: "Workload and dependency mapping to define migration waves and risk profile." },
      { step: "02", title: "Design", description: "Landing zone, networking and security architecture built as reusable infrastructure code." },
      { step: "03", title: "Migrate", description: "Phased migration execution with rollback plans and business continuity built in." },
      { step: "04", title: "Operate", description: "Ongoing platform engineering, monitoring and cost governance post go-live." },
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "CI/CD"],
    relatedIndustries: ["retail-ecommerce", "insurance", "logistics-supply-chain"],
    faqs: [
      {
        question: "Which cloud providers do you support?",
        answer:
          "We work across AWS, Microsoft Azure and Google Cloud, and can advise on multi-cloud or cloud-agnostic architectures where that fits your risk and cost profile.",
      },
      {
        question: "Can you support a live migration without downtime?",
        answer:
          "Yes. We plan migrations in waves with rollback strategies, and use blue-green or canary patterns for business-critical workloads.",
      },
    ],
  },
  {
    slug: "ai-solutions",
    name: "AI & Automation",
    shortName: "AI",
    summary:
      "Generative AI, AI agents and intelligent automation that deliver real operational impact.",
    heroDescription:
      "We design and ship AI solutions — from LLM-powered assistants to intelligent document processing — that are grounded in your data, governed responsibly, and built to scale.",
    icon: "Sparkles",
    stats: [
      { label: "AI solutions in production", value: "40+" },
      { label: "Avg. process time saved", value: "58%" },
      { label: "Model providers integrated", value: "OpenAI, Azure OpenAI" },
    ],
    capabilities: [
      {
        title: "AI chatbots & agents",
        description:
          "Conversational assistants and autonomous AI agents that handle real workflows — support, sales, internal operations.",
      },
      {
        title: "Generative AI & LLM integration",
        description:
          "Production-grade integration of OpenAI and Azure OpenAI models, including retrieval-augmented generation over your own data.",
      },
      {
        title: "Intelligent document processing",
        description:
          "Automated extraction, classification and validation of documents that removes manual processing bottlenecks.",
      },
      {
        title: "AI governance & responsible deployment",
        description:
          "Guardrails, evaluation and monitoring frameworks so AI systems remain accurate, safe and auditable in production.",
      },
    ],
    process: [
      { step: "01", title: "Identify", description: "We identify high-value use cases where AI has a defensible, measurable impact." },
      { step: "02", title: "Prototype", description: "Rapid prototyping against real data to validate feasibility before full investment." },
      { step: "03", title: "Build", description: "Production engineering with evaluation, monitoring and guardrails from day one." },
      { step: "04", title: "Scale", description: "Rollout across teams with training and governance to sustain adoption." },
    ],
    technologies: ["OpenAI", "Azure", "Python", "PostgreSQL"],
    relatedIndustries: ["banking-financial-services", "healthcare", "retail-ecommerce"],
    faqs: [
      {
        question: "Do you build custom models, or use existing LLMs?",
        answer:
          "In almost all cases we integrate and fine-tune existing foundation models such as OpenAI and Azure OpenAI, which is faster to production and easier to govern than training custom models from scratch.",
      },
      {
        question: "How do you handle data privacy in AI projects?",
        answer:
          "We design with data minimisation, access controls and audit logging by default, and can architect solutions to keep sensitive data within your own environment.",
      },
    ],
  },
  {
    slug: "data-engineering",
    name: "Data Engineering",
    shortName: "Data",
    summary:
      "Modern data platforms, pipelines and lakehouse architectures built for scale and trust.",
    heroDescription:
      "We design and build enterprise data platforms — from ingestion to consumption — using the modern data stack, so your teams can trust the numbers behind every decision.",
    icon: "Database",
    stats: [
      { label: "Data platforms delivered", value: "70+" },
      { label: "Petabytes under management", value: "5+" },
      { label: "Pipeline uptime SLA", value: "99.9%" },
    ],
    capabilities: [
      {
        title: "Data warehousing & lakehouse",
        description:
          "Snowflake, Databricks, Microsoft Fabric, Azure Synapse, BigQuery and Redshift architectures tailored to your workloads.",
      },
      {
        title: "ETL / ELT pipeline engineering",
        description:
          "Reliable, observable batch and streaming pipelines that move data from source systems into governed, analytics-ready platforms.",
      },
      {
        title: "Data lakes & governance",
        description:
          "Structured data lake design with cataloguing, lineage and access control built in from the start.",
      },
      {
        title: "Real-time & streaming data",
        description:
          "Event-driven and streaming architectures for use cases that can't wait for the next overnight batch.",
      },
    ],
    process: [
      { step: "01", title: "Audit", description: "We map source systems, data quality and existing pipeline debt." },
      { step: "02", title: "Architect", description: "Platform and pipeline design chosen for your scale, latency and governance needs." },
      { step: "03", title: "Build", description: "Pipeline and platform build-out with testing, observability and documentation." },
      { step: "04", title: "Enable", description: "Analytics and BI teams enabled with trusted, governed data products." },
    ],
    technologies: ["Snowflake", "Databricks", "Microsoft Fabric", "Power BI", "Python", "SQL", "Apache Spark", "PostgreSQL"],
    relatedIndustries: ["banking-financial-services", "manufacturing", "retail-ecommerce"],
    faqs: [
      {
        question: "Can you migrate from our existing on-premise data warehouse?",
        answer:
          "Yes. We regularly migrate legacy on-premise warehouses to cloud platforms such as Snowflake, Databricks and Microsoft Fabric with minimal disruption to reporting.",
      },
      {
        question: "Do you support real-time analytics use cases?",
        answer:
          "Yes, we design streaming architectures using tools such as Apache Spark Structured Streaming alongside cloud-native event services where low latency matters.",
      },
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    shortName: "Software",
    summary:
      "Custom software, API and platform engineering delivered by senior, embedded teams.",
    heroDescription:
      "We design, build and ship production software — web platforms, APIs and internal systems — with the engineering discipline of a product team and the accountability of a delivery partner.",
    icon: "Code2",
    stats: [
      { label: "Products shipped to production", value: "120+" },
      { label: "Average sprint velocity uplift", value: "35%" },
      { label: "Code review coverage", value: "100%" },
    ],
    capabilities: [
      {
        title: "Custom application development",
        description:
          "Full-stack web and platform engineering built on modern, maintainable architectures — not throwaway prototypes.",
      },
      {
        title: "API development & integration",
        description:
          "Secure, well-documented APIs that connect your systems, partners and internal teams reliably.",
      },
      {
        title: "DevOps & CI/CD",
        description:
          "Automated build, test and deployment pipelines that let teams ship confidently and frequently.",
      },
      {
        title: "Legacy modernisation",
        description:
          "Incremental modernisation of legacy systems that reduces risk while unlocking new capability.",
      },
    ],
    process: [
      { step: "01", title: "Scope", description: "Requirements, architecture and delivery plan agreed with clear milestones." },
      { step: "02", title: "Build", description: "Iterative development with continuous integration and stakeholder demos." },
      { step: "03", title: "Test", description: "Automated and manual testing across functional, performance and security dimensions." },
      { step: "04", title: "Ship & support", description: "Production release with monitoring, documentation and ongoing support options." },
    ],
    technologies: ["Python", "SQL", "Docker", "Kubernetes", "GitHub", "CI/CD", "PostgreSQL", "Supabase"],
    relatedIndustries: ["retail-ecommerce", "insurance", "education"],
    faqs: [
      {
        question: "Do you work with our existing tech stack?",
        answer:
          "In most cases, yes. We assess your current stack during scoping and recommend changes only where they materially improve delivery speed, reliability or cost.",
      },
      {
        question: "Can your teams embed within ours, rather than work separately?",
        answer:
          "Yes, embedded delivery is our default model — our engineers join your sprint ceremonies, tooling and codebase rather than operating as a separate silo.",
      },
    ],
  },
  {
    slug: "recruitment",
    name: "Recruitment & Staffing",
    shortName: "Recruitment",
    summary:
      "Permanent, contract and executive search across cloud, data, AI and software engineering.",
    heroDescription:
      "We connect UK and international businesses with technology talent that's been technically vetted, not just keyword-matched — across permanent, contract and offshore engagement models.",
    icon: "Users",
    stats: [
      { label: "Placements delivered", value: "1,500+" },
      { label: "Average time to shortlist", value: "5 days" },
      { label: "Candidate retention at 12mo", value: "91%" },
    ],
    capabilities: [
      {
        title: "Permanent & contract hiring",
        description:
          "End-to-end recruitment for permanent and contract roles across engineering, data, cloud and AI disciplines.",
      },
      {
        title: "Executive search",
        description:
          "Confidential search for senior technology leadership — CTO, VP Engineering, Head of Data and equivalent roles.",
      },
      {
        title: "Staff augmentation & offshore teams",
        description:
          "Flexible capacity — from individual specialists to fully managed offshore delivery teams — scaled to demand.",
      },
      {
        title: "Skilled Worker sponsorship",
        description:
          "Licensed support for Skilled Worker sponsorship and international talent placement, handled end-to-end and compliantly.",
      },
    ],
    process: [
      { step: "01", title: "Brief", description: "We understand the role, team and outcomes you actually need, not just the job title." },
      { step: "02", title: "Search", description: "Targeted search and technical screening against your specific requirements." },
      { step: "03", title: "Shortlist", description: "A curated shortlist of vetted candidates, with technical and cultural context." },
      { step: "04", title: "Place & support", description: "Offer support, onboarding and check-ins through the first months in role." },
    ],
    technologies: ["Python", "SQL", "AWS", "Azure", "OpenAI"],
    relatedIndustries: ["banking-financial-services", "government-public-sector", "media-entertainment"],
    faqs: [
      {
        question: "Can you support Skilled Worker visa sponsorship?",
        answer:
          "Yes. We support employers and candidates through the Skilled Worker sponsorship process, and clearly flag visa-sponsored roles for candidates on our careers pages.",
      },
      {
        question: "Do you offer offshore or nearshore delivery teams?",
        answer:
          "Yes, we can build and manage offshore or nearshore delivery teams as an extension of your engineering organisation, with the same technical bar as our UK placements.",
      },
    ],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    shortName: "Transformation",
    summary:
      "End-to-end transformation programmes spanning technology, process and people.",
    heroDescription:
      "We help organisations modernise how they operate — combining technology change with process redesign and change management — so transformation sticks long after go-live.",
    icon: "Rocket",
    stats: [
      { label: "Transformation programmes led", value: "35+" },
      { label: "Average programme ROI", value: "3.2x" },
      { label: "Stakeholder adoption rate", value: "89%" },
    ],
    capabilities: [
      {
        title: "Operating model redesign",
        description:
          "Redesigning how teams, processes and technology work together to support the business you're becoming, not just the one you were.",
      },
      {
        title: "Legacy-to-cloud transformation",
        description:
          "Coordinated technology, data and process modernisation that replaces legacy systems without breaking the business.",
      },
      {
        title: "Change management & adoption",
        description:
          "Structured change management so new systems and processes are actually adopted, not just switched on.",
      },
      {
        title: "Programme & PMO leadership",
        description:
          "Senior programme leadership that keeps multi-workstream transformation on track, on budget and honest about risk.",
      },
    ],
    process: [
      { step: "01", title: "Diagnose", description: "Clear-eyed assessment of current operating model, technology debt and readiness for change." },
      { step: "02", title: "Design", description: "Target operating model and transformation roadmap, sequenced for realistic delivery." },
      { step: "03", title: "Deliver", description: "Coordinated execution across technology, process and people workstreams." },
      { step: "04", title: "Embed", description: "Adoption support and governance to make the change permanent." },
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Power BI", "OpenAI"],
    relatedIndustries: ["manufacturing", "government-public-sector", "healthcare"],
    faqs: [
      {
        question: "How is this different from your technology consulting service?",
        answer:
          "Digital transformation engagements are broader in scope — they combine technology change with operating model, process and change management work, rather than focusing on a single architecture or platform decision.",
      },
      {
        question: "How long do transformation programmes typically run?",
        answer:
          "Most run between six and eighteen months, structured into phased releases so value is delivered continuously rather than only at the very end.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}