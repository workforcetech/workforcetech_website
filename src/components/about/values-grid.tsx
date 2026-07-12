import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { values } from "@/lib/data/team";

export function ValuesGrid() {
  return (
    <Section variant="muted">
      <SectionHeading eyebrow="What we believe" title="The values behind how we work" />

      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
        {values.map((value, index) => (
          <RevealItem key={value.title} className="flex gap-4 rounded-xl border border-border bg-card p-6">
            <span className="font-heading text-2xl font-bold text-primary/25">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}