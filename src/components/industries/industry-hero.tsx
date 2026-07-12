import { createElement } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import type { Industry } from "@/lib/data/industries";

export function IndustryHero({ industry }: { industry: Industry }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-xl bg-white/10 text-white">
            {createElement(getIcon(industry.icon), { className: "size-6" })}
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Industry
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
            {industry.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{industry.heroDescription}</p>
          <div className="mt-8 flex justify-center">
            <Button size="lg" render={<Link href="/contact" />} className="h-12 gap-2 px-6 text-base">
              Book a Consultation <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}