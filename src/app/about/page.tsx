import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { MissionVision } from "@/components/about/mission-vision";
import { ValuesGrid } from "@/components/about/values-grid";
import { Timeline } from "@/components/about/timeline";
import { LeadershipGrid } from "@/components/about/leadership-grid";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Workforce Tech is a UK technology consultancy and recruitment partner. Learn about our mission, vision, values, leadership and journey.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <ValuesGrid />
      <Timeline />
      <LeadershipGrid />
      <ContactCta />
    </>
  );
}