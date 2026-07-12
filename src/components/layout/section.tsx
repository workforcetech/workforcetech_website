import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";

type SectionVariant = "light" | "muted" | "navy";

const variantStyles: Record<SectionVariant, string> = {
  light: "bg-background text-foreground",
  muted: "bg-muted/60 text-foreground",
  navy: "bg-navy-900 text-white",
};

export function Section({
  className,
  containerClassName,
  variant = "light",
  children,
  id,
}: {
  className?: string;
  containerClassName?: string;
  variant?: SectionVariant;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("py-20 lg:py-28", variantStyles[variant], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}