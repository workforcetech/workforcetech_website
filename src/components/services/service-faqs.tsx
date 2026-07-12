import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Service } from "@/lib/data/services";

export function ServiceFaqs({ service }: { service: Service }) {
  return (
    <Section variant="light">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQs" title="Common questions" align="center" />
        <Accordion className="mt-10">
          {service.faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base font-semibold text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}