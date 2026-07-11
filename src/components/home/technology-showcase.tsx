"use client";

import { useState } from "react";
import { Cpu } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { technologies, technologyCategories } from "@/lib/data/technologies";

export function TechnologyShowcase() {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? technologies : technologies.filter((t) => t.category === active);

  return (
    <Section variant="light">
      <SectionHeading
        eyebrow="Our stack"
        title="Enterprise-grade technology, applied deliberately"
        description="We're deliberately platform-agnostic — choosing the right tool for your workload, not the tool we happen to prefer."
        align="center"
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {["All", ...technologyCategories].map((category) => (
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

      <RevealGroup className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((tech) => (
          <RevealItem key={tech.name}>
            <div className="flex h-24 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 text-center transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevated">
              <Cpu className="size-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{tech.name}</span>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}