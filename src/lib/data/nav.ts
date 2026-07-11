import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";

export const servicesNav = services.map((service) => ({
  label: service.name,
  href: `/services/${service.slug}`,
  description: service.summary,
}));

export const industriesNav = industries.map((industry) => ({
  label: industry.name,
  href: `/industries/${industry.slug}`,
}));

export const primaryNav = [
  { label: "Services", href: "/services", children: servicesNav },
  { label: "Industries", href: "/industries", children: industriesNav },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  services: servicesNav.map(({ label, href }) => ({ label, href })),
  industries: industriesNav,
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Terms of Service", href: "/legal/terms-of-service" },
    { label: "Cookie Policy", href: "/legal/cookie-policy" },
  ],
};