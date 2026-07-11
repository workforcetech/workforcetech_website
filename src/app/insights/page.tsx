import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InsightsGrid } from "@/components/insights/insights-grid";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Blogs, guides, whitepapers and news from Workforce Tech's technology consulting and recruitment practice.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Insights
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Thinking from our practice
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Practical guides, technical analysis and career advice — grounded in real delivery
              experience, not generic content.
            </p>
          </div>
        </Container>
      </section>

      <Section variant="light">
        <InsightsGrid />
      </Section>
    </>
  );
}
