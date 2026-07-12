"use client";

import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { InsightCard } from "@/components/insights/insight-card";
import { cn } from "@/lib/utils";
import { insights, insightCategories } from "@/lib/data/insights";

export function InsightsGrid() {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? insights : insights.filter((insight) => insight.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["All", ...insightCategories].map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              active === category
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((insight) => (
          <RevealItem key={insight.slug}>
            <InsightCard insight={insight} />
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
