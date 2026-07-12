import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { insights } from "@/lib/data/insights";

export function LatestInsights() {
  const latest = insights.slice(0, 3);

  return (
    <Section variant="muted">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Insights" title="Latest thinking from our practice" />
        <Link href="/insights" className="shrink-0 text-sm font-semibold text-primary hover:underline">
          View all insights →
        </Link>
      </div>

      <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
        {latest.map((insight) => (
          <RevealItem key={insight.slug}>
            <Link
              href={`/insights/${insight.slug}`}
              className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
            >
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="border-primary/30 text-primary">
                  {insight.category}
                </Badge>
                <span className="text-xs text-muted-foreground">{insight.readTime}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-foreground">{insight.title}</h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{insight.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Read more <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}