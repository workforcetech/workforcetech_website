import { Container } from "@/components/layout/container";

export function ServicesPageHero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
            Our Services
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
            Seven practices. One accountable partner.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            From technology strategy to the people who deliver it, every practice is built to work
            together — not as disconnected line items on an invoice.
          </p>
        </div>
      </Container>
    </section>
  );
}