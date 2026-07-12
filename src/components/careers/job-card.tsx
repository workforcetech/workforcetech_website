import Link from "next/link";
import { Briefcase, MapPin, PoundSterling, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Job } from "@/lib/data/jobs";

function formatSalary(job: Job) {
  if (job.type === "Contract") {
    return `£${job.salaryMin}–£${job.salaryMax} / day`;
  }
  return `£${(job.salaryMin / 1000).toFixed(0)}k–£${(job.salaryMax / 1000).toFixed(0)}k / year`;
}

export function JobCard({ job }: { job: Job }) {
  return (
    <Link
      href={`/careers/${job.slug}`}
      className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevated"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary">{job.title}</h3>
          <p className="text-sm text-muted-foreground">{job.department}</p>
        </div>
        <Badge variant={job.type === "Contract" ? "outline" : "secondary"} className="shrink-0">
          {job.type}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <MapPin className="size-3.5" /> {job.location} · {job.remote}
        </span>
        <span className="flex items-center gap-1.5">
          <PoundSterling className="size-3.5" /> {formatSalary(job)}
        </span>
        {job.visaSponsorship ? (
          <span className="flex items-center gap-1.5 text-emerald-600">
            <ShieldCheck className="size-3.5" /> Visa sponsorship available
          </span>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        {job.technologies.map((tech) => (
          <span key={tech} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {tech}
          </span>
        ))}
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>

      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        <Briefcase className="size-3.5" /> View role & apply
      </span>
    </Link>
  );
}