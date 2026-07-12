import type { Metadata } from "next";
import { ServicesPageHero } from "@/components/services/services-page-hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Technology consulting, cloud engineering, AI & automation, data engineering, software development, recruitment and digital transformation services.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesPageHero />
      <ServicesOverview />
      <ContactCta />
    </>
  );
}