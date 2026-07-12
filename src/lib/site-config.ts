export const siteConfig = {
  name: "Workforce Tech",
  legalName: "Workforce Tech Ltd",
  domain: "workforcetech.co.uk",
  url: "https://www.workforcetech.co.uk",
  description:
    "Workforce Tech is a UK technology consultancy and recruitment partner helping enterprises scale through cloud, data, AI and exceptional talent.",
  tagline: "Building Tomorrow's Workforce with Technology & Innovation",
  locale: "en_GB",
  founded: "2023",
  contact: {
    email: "hello@workforcetech.co.uk",
    careersEmail: "careers@workforcetech.co.uk",
    phone: "+44 20 3005 0000",
    phoneDisplay: "+44 (0) 20 3005 0000",
    whatsapp: "+442030050000",
    address: {
      streetAddress: "1 King William Street",
      addressLocality: "London",
      postalCode: "EC4N 7AF",
      addressCountry: "GB",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/workforcetech",
    x: "https://x.com/workforcetech",
  },
} as const;

export type SiteConfig = typeof siteConfig;