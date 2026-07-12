import { createElement } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import type { Service } from "@/lib/data/services";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-xl bg-white/10 text-white">
            {createElement(getIcon(service.icon), { className: "size-6" })}
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Service
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{service.heroDescription}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" render={<Link href="/contact" />} className="h-12 gap-2 px-6 text-base">
              Book a Consultation <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/case-studies" />}
              className="h-12 gap-2 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10"
            >
              View Case Studies
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {service.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
              <p className="font-heading text-2xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}