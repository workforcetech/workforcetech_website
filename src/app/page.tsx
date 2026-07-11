import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { IndustriesStrip } from "@/components/home/industries-strip";
import { TechnologyShowcase } from "@/components/home/technology-showcase";
import { SuccessMetrics } from "@/components/home/success-metrics";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { LatestInsights } from "@/components/home/latest-insights";
import { ContactCta } from "@/components/home/contact-cta";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "UK Technology Consulting & Recruitment",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <IndustriesStrip />
      <TechnologyShowcase />
      <SuccessMetrics />
      <TestimonialsCarousel />
      <WhyChooseUs />
      <LatestInsights />
      <ContactCta />
    </>
  );
}