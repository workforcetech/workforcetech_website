import { Section } from "@/components/layout/section";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { companyStats } from "@/lib/data/company-stats";

export function SuccessMetrics() {
  return (
    <Section variant="navy" className="py-16 lg:py-20">
      <RevealGroup className="grid grid-cols-2 gap-8 lg:grid-cols-4">
        {companyStats.map((stat) => (
          <RevealItem key={stat.label} className="flex flex-col items-center gap-1.5 text-center">
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              className="font-heading text-4xl font-bold text-white lg:text-5xl"
            />
            <p className="max-w-[180px] text-sm text-white/60">{stat.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}