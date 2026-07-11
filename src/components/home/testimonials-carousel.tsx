"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { testimonials } from "@/lib/data/testimonials";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = testimonials[index];

  return (
    <Section variant="muted">
      <SectionHeading eyebrow="Client feedback" title="What our clients say" align="center" />

      <div className="relative mx-auto mt-10 max-w-3xl">
        <Quote className="mx-auto mb-4 size-8 text-primary/30" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name + active.company}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <p className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
              &ldquo;{active.quote}&rdquo;
            </p>
            <div className="mt-6 flex flex-col items-center gap-0.5">
              <span className="text-sm font-semibold text-foreground">{active.role}</span>
              <span className="text-sm text-muted-foreground">{active.company}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((testimonial, i) => (
            <button
              key={testimonial.name + testimonial.company}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-8 bg-primary" : "w-4 bg-primary/20 hover:bg-primary/40"
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}