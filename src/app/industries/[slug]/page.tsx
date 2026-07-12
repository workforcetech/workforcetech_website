import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustryBySlug, industries } from "@/lib/data/industries";
import { IndustryHero } from "@/components/industries/industry-hero";
import { ChallengesSolutions } from "@/components/industries/challenges-solutions";
import { RelatedServicesPanel } from "@/components/industries/related-services-panel";
import { ContactCta } from "@/components/home/contact-cta";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return {
    title: industry.name,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { title: industry.name, description: industry.summary },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <>
      <IndustryHero industry={industry} />
      <ChallengesSolutions industry={industry} />
      <RelatedServicesPanel industry={industry} />
      <ContactCta />
    </>
  );
}