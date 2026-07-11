import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { IndustriesGrid } from "@/components/industries/industries-grid";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Dedicated technology consulting and recruitment expertise across healthcare, retail, insurance, banking, manufacturing, government, media, education and logistics.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Our Industries
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Context that generic consultancies miss
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              We bring sector-specific delivery experience to every engagement — because the right
              answer in banking is rarely the right answer in retail.
            </p>
          </div>
        </Container>
      </section>
      <IndustriesGrid />
      <ContactCta />
    </>
  );
}