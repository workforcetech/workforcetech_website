import Link from "next/link";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { industries } from "@/lib/data/industries";
import { getIcon } from "@/lib/icon-map";

export function IndustriesStrip() {
  return (
    <Section variant="muted">
      <SectionHeading
        eyebrow="Who we serve"
        title="Sector expertise built on real delivery experience"
        description="From regulated banking environments to high-velocity retail, we bring context that generic consultancies miss."
      />

      <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {industries.map((industry) => {
          const Icon = getIcon(industry.icon);
          return (
            <RevealItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
              >
                <span className="flex size-9 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600">
                  <Icon className="size-4.5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{industry.name}</span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <div className="mt-10 text-center">
        <Link href="/industries" className="text-sm font-semibold text-primary hover:underline">
          Explore all industries we serve →
        </Link>
      </div>
    </Section>
  );
}