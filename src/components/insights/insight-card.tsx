import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Insight } from "@/lib/data/insights";

export function InsightCard({ insight }: { insight: Insight }) {
  return (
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
      <div className="mt-auto flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {new Date(insight.publishedDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Read more <ArrowUpRight className="size-3.5" />
        </span>
      </div>
    </Link>
  );
}
