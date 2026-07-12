import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug, caseStudies } from "@/lib/data/case-studies";
import { CaseStudyDetail } from "@/components/case-studies/case-study-detail";
import { ContactCta } from "@/components/home/contact-cta";

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) return {};

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
    alternates: { canonical: `/case-studies/${caseStudy.slug}` },
    openGraph: { title: caseStudy.title, description: caseStudy.summary },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) notFound();

  return (
    <>
      <CaseStudyDetail caseStudy={caseStudy} />
      <ContactCta />
    </>
  );
}