import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { JobBoard } from "@/components/careers/job-board";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Search live technology roles in the UK, including visa-sponsored positions across cloud, data, AI, DevOps and software engineering.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Careers
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Build your career with people who&rsquo;ll actually champion it
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Permanent, contract and visa-sponsored roles across cloud, data, AI and software
              engineering — technically screened, honestly represented.
            </p>
          </div>
        </Container>
      </section>

      <Section variant="light">
        <JobBoard />
      </Section>
    </>
  );
}