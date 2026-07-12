import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Workforce Tech — home"
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-blue-600 to-emerald-500 text-sm font-bold text-white",
        )}
      >
        WT
      </span>
      <span
        className={cn(
          "font-heading text-[1.05rem] font-bold leading-none tracking-tight",
          invert ? "text-white" : "text-foreground"
        )}
      >
        Workforce<span className="text-primary">Tech</span>
      </span>
    </Link>
  );
}