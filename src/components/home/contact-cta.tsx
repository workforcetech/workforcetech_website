import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950 py-20 lg:py-24">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-8">
            <h3 className="font-heading text-2xl font-semibold text-white">
              Let&rsquo;s Build Your Technology Team
            </h3>
            <p className="text-sm leading-relaxed text-white/65">
              Whether you need a single specialist or a fully managed offshore team, we&rsquo;ll help
              you scope, source and onboard the right people — fast.
            </p>
            <Button
              size="lg"
              render={<Link href="/contact#hire-talent" />}
              className="mt-2 w-fit gap-2 bg-emerald-500 text-navy-950 hover:bg-emerald-400"
            >
              Hire Talent <ArrowRight className="size-4" />
            </Button>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-8">
            <h3 className="font-heading text-2xl font-semibold text-white">
              Let&rsquo;s Transform Your Business
            </h3>
            <p className="text-sm leading-relaxed text-white/65">
              From cloud migration to AI implementation, our consultants embed with your team to
              deliver outcomes — not just recommendations.
            </p>
            <Button size="lg" render={<Link href="/contact" />} className="mt-2 w-fit gap-2">
              Book a Consultation <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}