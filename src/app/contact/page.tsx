import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactSidebar } from "@/components/contact/contact-sidebar";
import { MapEmbed } from "@/components/contact/map-embed";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation, hire technology talent, or get in touch with Workforce Tech's UK team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <Container className="relative z-10">
          <div id="hire-talent" className="mx-auto max-w-3xl scroll-mt-24 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Contact
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Let&rsquo;s talk about what you need
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Whether you&rsquo;re hiring, transforming, or looking for your next role — tell us
              what you need and we&rsquo;ll route it to the right person.
            </p>
          </div>
        </Container>
      </section>

      <Section variant="light">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <ContactSidebar />
        </div>
      </Section>

      <Section variant="muted">
        <MapEmbed />
      </Section>
    </>
  );
}
