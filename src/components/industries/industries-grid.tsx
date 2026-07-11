import { createElement } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { industries } from "@/lib/data/industries";
import { getIcon } from "@/lib/icon-map";

export function IndustriesGrid() {
  return (
    <Section variant="light">
      <SectionHeading
        eyebrow="Who we serve"
        title="Sector expertise built on real delivery experience"
        description="Every industry has its own constraints — regulatory, operational, commercial. We bring that context to every engagement."
      />

      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <RevealItem key={industry.slug}>
            <Link
              href={`/industries/${industry.slug}`}
              className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                {createElement(getIcon(industry.icon), { className: "size-5" })}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-foreground">{industry.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{industry.summary}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Learn more <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}