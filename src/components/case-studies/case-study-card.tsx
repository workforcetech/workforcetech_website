import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/data/case-studies";

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="border-primary/25 text-primary">
          {caseStudy.industry}
        </Badge>
        <Badge variant="outline" className="border-emerald-500/25 text-emerald-700">
          {caseStudy.service}
        </Badge>
      </div>

      <h3 className="text-xl font-semibold leading-snug text-foreground">{caseStudy.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{caseStudy.summary}</p>

      <div className="mt-auto grid grid-cols-3 gap-3 border-t border-border pt-5">
        {caseStudy.kpis.map((kpi) => (
          <div key={kpi.label}>
            <p className="font-heading text-lg font-bold text-foreground">{kpi.value}</p>
            <p className="text-xs leading-snug text-muted-foreground">{kpi.label}</p>
          </div>
        ))}
      </div>

      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Read the full story <ArrowUpRight className="size-3.5" />
      </span>
    </Link>
  );
}