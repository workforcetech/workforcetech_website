import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy-950 py-24">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            404
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">
            This page doesn&rsquo;t exist
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            The page you&rsquo;re looking for may have moved or never existed. Let&rsquo;s get you
            back on track.
          </p>
          <div className="mt-8 flex justify-center">
            <Button size="lg" render={<Link href="/" />} className="h-12 gap-2 px-6 text-base">
              Back to Home <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
