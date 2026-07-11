import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { whyChooseUs } from "@/lib/data/company-stats";
import { getIcon } from "@/lib/icon-map";

export function WhyChooseUs() {
  return (
    <Section variant="light">
      <SectionHeading
        eyebrow="Why Workforce Tech"
        title="A consultancy and a recruiter, without the trade-offs of either alone"
        description="Most firms make you choose between deep technical delivery and fast, reliable hiring. We built our model to give you both."
      />

      <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2">
        {whyChooseUs.map((item) => {
          const Icon = getIcon(item.icon);
          return (
            <RevealItem key={item.title} className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                <Icon className="size-5" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}