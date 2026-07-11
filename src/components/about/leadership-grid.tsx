import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { leadership } from "@/lib/data/team";

export function LeadershipGrid() {
  return (
    <Section variant="light">
      <SectionHeading
        eyebrow="Leadership"
        title="Led by people who've done the work"
        description="Our leadership team brings decades of combined experience across enterprise consulting, engineering and talent."
      />

      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {leadership.map((member) => (
          <RevealItem
            key={member.role}
            className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 font-heading text-lg font-bold text-white">
              {member.initials}
            </span>
            <h3 className="font-semibold text-foreground">{member.role}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}