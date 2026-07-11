"use client";

import { useState } from "react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { journey } from "@/lib/data/team";

export function Timeline() {
  const [active, setActive] = useState(journey.length - 1);

  return (
    <Section variant="light">
      <SectionHeading eyebrow="Our journey" title="Built deliberately, one practice at a time" />

      <div className="mt-12 flex flex-col gap-0">
        {journey.map((item, index) => (
          <button
            key={item.year}
            onClick={() => setActive(index)}
            className="group flex w-full items-start gap-6 border-t border-border py-6 text-left first:border-t-0 sm:gap-10"
          >
            <span
              className={cn(
                "shrink-0 pt-0.5 font-heading text-2xl font-bold transition-colors sm:text-3xl",
                active === index ? "text-primary" : "text-muted-foreground/40"
              )}
            >
              {item.year}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3
                className={cn(
                  "text-lg font-semibold transition-colors",
                  active === index ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "max-w-xl text-sm leading-relaxed transition-colors",
                  active === index ? "text-muted-foreground" : "text-muted-foreground/50"
                )}
              >
                {item.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </Section>
  );
}