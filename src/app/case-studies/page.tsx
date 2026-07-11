import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { ContactCta } from "@/components/home/contact-cta";
import { caseStudies } from "@/lib/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real enterprise engagements across banking, retail, insurance, manufacturing and logistics — the problem, the solution and the measurable outcome.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Case Studies
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Real engagements. Measurable outcomes.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Client names are anonymised for confidentiality — the problems, solutions and
              results are real.
            </p>
          </div>
        </Container>
      </section>

      <Section variant="light">
        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((caseStudy) => (
            <RevealItem key={caseStudy.slug}>
              <CaseStudyCard caseStudy={caseStudy} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <ContactCta />
    </>
  );
}