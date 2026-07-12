import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { Service } from "@/lib/data/services";

export function ServiceCapabilities({ service }: { service: Service }) {
  return (
    <Section variant="light">
      <SectionHeading eyebrow="Capabilities" title={`What our ${service.shortName.toLowerCase()} practice delivers`} />

      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
        {service.capabilities.map((capability) => (
          <RevealItem key={capability.title} className="flex gap-3 rounded-xl border border-border bg-card p-6">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
            <div className="flex flex-col gap-1.5">
              <h3 className="font-semibold text-foreground">{capability.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{capability.description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}