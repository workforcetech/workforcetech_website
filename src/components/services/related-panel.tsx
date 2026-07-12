import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { industries } from "@/lib/data/industries";
import type { Service } from "@/lib/data/services";

export function RelatedPanel({ service }: { service: Service }) {
  const related = industries.filter((industry) => service.relatedIndustries.includes(industry.slug));

  return (
    <Section variant="muted">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-xl font-semibold text-foreground">Technologies we use</h3>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <Badge key={tech} variant="outline" className="border-primary/25 px-3 py-1 text-sm text-primary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-xl font-semibold text-foreground">Industries we apply this in</h3>
          <div className="flex flex-wrap gap-2">
            {related.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                <Badge variant="outline" className="border-emerald-500/25 px-3 py-1 text-sm text-emerald-700 hover:bg-emerald-50">
                  {industry.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}