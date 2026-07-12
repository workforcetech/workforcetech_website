"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-16 pb-24 lg:pt-20 lg:pb-32">
      <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[360px] w-[420px] rounded-full bg-emerald-500/15 blur-[110px]" />

      <Container className="relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80"
          >
            <span className="flex size-1.5 rounded-full bg-emerald-400" />
            UK Technology Consulting &amp; Recruitment
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Building Tomorrow&rsquo;s Workforce with{" "}
            <span className="text-gradient-brand">Technology &amp; Innovation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl text-lg leading-relaxed text-white/70"
          >
            Helping businesses scale through AI, cloud, data engineering and exceptional talent —
            and helping technology professionals build careers that matter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-3 pt-2 sm:flex-row"
          >
            <Button size="lg" render={<Link href="/contact" />} className="h-12 gap-2 px-6 text-base">
              Book a Consultation <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/contact#hire-talent" />}
              className="h-12 gap-2 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10"
            >
              <Briefcase className="size-4" /> Hire Talent
            </Button>
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/careers" />}
              className="h-12 gap-2 px-6 text-base text-white hover:bg-white/10"
            >
              <Search className="size-4" /> Find Jobs
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}