import { Target, Telescope } from "lucide-react";
import { Section } from "@/components/layout/section";

export function MissionVision() {
  return (
    <Section variant="light">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
          <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Target className="size-5" />
          </span>
          <h2 className="font-heading text-2xl font-semibold text-foreground">Our Mission</h2>
          <p className="leading-relaxed text-muted-foreground">
            To help businesses build technology capability that lasts — combining consulting
            expertise with access to exceptional talent, so our clients are never dependent on us
            longer than they need to be.
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
          <span className="flex size-11 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <Telescope className="size-5" />
          </span>
          <h2 className="font-heading text-2xl font-semibold text-foreground">Our Vision</h2>
          <p className="leading-relaxed text-muted-foreground">
            To become one of the UK&rsquo;s leading technology consulting and recruitment
            companies — known equally for the quality of our delivery and the calibre of the
            people we place.
          </p>
        </div>
      </div>
    </Section>
  );
}