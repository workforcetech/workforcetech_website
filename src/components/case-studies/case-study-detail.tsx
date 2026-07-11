import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/data/case-studies";

export function CaseStudyDetail({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge variant="outline" className="border-white/20 text-white/80">
                {caseStudy.industry}
              </Badge>
              <Badge variant="outline" className="border-emerald-400/30 text-emerald-400">
                {caseStudy.service}
              </Badge>
            </div>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {caseStudy.title}
            </h1>
            <p className="mt-4 text-sm uppercase tracking-wide text-white/50">{caseStudy.client}</p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4">
            {caseStudy.kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="font-heading text-xl font-bold text-white sm:text-2xl">{kpi.value}</p>
                <p className="mt-1 text-xs text-white/60">{kpi.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section variant="light">
        <div className="mx-auto grid max-w-3xl gap-10">
          <DetailBlock eyebrow="The Problem" content={caseStudy.problem} tone="amber" />
          <DetailBlock eyebrow="The Solution" content={caseStudy.solution} tone="blue" />
          <DetailBlock eyebrow="The Outcome" content={caseStudy.outcome} tone="emerald" />
        </div>
      </Section>
    </>
  );
}

function DetailBlock({
  eyebrow,
  content,
  tone,
}: {
  eyebrow: string;
  content: string;
  tone: "amber" | "blue" | "emerald";
}) {
  const toneClasses = {
    amber: "text-amber-600",
    blue: "text-primary",
    emerald: "text-emerald-600",
  }[tone];

  return (
    <div className="flex flex-col gap-3 border-l-2 border-border pl-6">
      <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${toneClasses}`}>{eyebrow}</p>
      <p className="text-lg leading-relaxed text-foreground">{content}</p>
    </div>
  );
}