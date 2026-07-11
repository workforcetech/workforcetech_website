import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { Service } from "@/lib/data/services";

export function ServiceProcess({ service }: { service: Service }) {
  return (
    <Section variant="muted">
      <SectionHeading eyebrow="How we work" title="Our engagement process" />

      <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-4">
        {service.process.map((step, index) => (
          <RevealItem key={step.step} className="relative flex flex-col gap-2">
            <span className="font-heading text-3xl font-bold text-primary/25">{step.step}</span>
            <h3 className="font-semibold text-foreground">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            {index < service.process.length - 1 ? (
              <span className="absolute right-[-12px] top-3 hidden h-px w-6 bg-border lg:block" />
            ) : null}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}