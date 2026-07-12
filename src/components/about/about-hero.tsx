import { Container } from "@/components/layout/container";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
            About Workforce Tech
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
            Consulting depth and recruitment speed, built as one company
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            We started Workforce Tech because we were tired of choosing between a consultancy that
            understood the technology and a recruiter who understood the talent market. We built a
            company that does both, properly.
          </p>
        </div>
      </Container>
    </section>
  );
}