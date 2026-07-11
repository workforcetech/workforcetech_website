/**
 * Illustrative testimonial content. Replace with real, permissioned client
 * quotes before launch — do not present these as genuine client feedback.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  industry: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Workforce Tech didn't just deliver a data platform — they left our team able to run and extend it themselves. That handover mattered more to us than the build itself.",
    name: "Director of Engineering",
    role: "Director of Engineering",
    company: "Tier-1 UK Retail Bank",
    industry: "Banking & Financial Services",
  },
  {
    quote:
      "We'd tried two other recruitment partners before Workforce Tech. The difference was technical depth — every shortlisted candidate had actually been assessed on the skills we needed.",
    name: "VP of Technology",
    role: "VP of Technology",
    company: "European Retail Group",
    industry: "Retail & E-commerce",
  },
  {
    quote:
      "Their AI team understood our compliance constraints from day one. We got a production-ready solution, not a proof of concept that stalled at governance review.",
    name: "Head of Innovation",
    role: "Head of Innovation",
    company: "National Insurance Provider",
    industry: "Insurance",
  },
  {
    quote:
      "The cloud migration was the smoothest platform change we've been through. Zero downtime during our busiest trading period of the year, exactly as planned.",
    name: "Chief Technology Officer",
    role: "Chief Technology Officer",
    company: "Multi-brand E-commerce Retailer",
    industry: "Retail & E-commerce",
  },
];