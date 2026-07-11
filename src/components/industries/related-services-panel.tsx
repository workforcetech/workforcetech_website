import { createElement } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getIcon } from "@/lib/icon-map";
import { services } from "@/lib/data/services";
import type { Industry } from "@/lib/data/industries";

export function RelatedServicesPanel({ industry }: { industry: Industry }) {
  const related = services.filter((service) => industry.relatedServices.includes(service.slug));

  return (
    <Section variant="muted">
      <SectionHeading eyebrow="Relevant services" title={`How we support ${industry.name.toLowerCase()} organisations`} />

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {related.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              {createElement(getIcon(service.icon), { className: "size-4.5" })}
            </span>
            <h3 className="font-semibold text-foreground">{service.name}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
            <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}