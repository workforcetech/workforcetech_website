import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { Industry } from "@/lib/data/industries";

export function ChallengesSolutions({ industry }: { industry: Industry }) {
  return (
    <Section variant="light">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground">Common challenges</h2>
          <ul className="flex flex-col gap-4">
            {industry.challenges.map((challenge) => (
              <li key={challenge} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                {challenge}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground">How we help</h2>
          <RevealGroup className="flex flex-col gap-4">
            {industry.solutions.map((solution) => (
              <RevealItem key={solution.title} className="flex gap-3 rounded-xl border border-border bg-card p-5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-foreground">{solution.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{solution.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}