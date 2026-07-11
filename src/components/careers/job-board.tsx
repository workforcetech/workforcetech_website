"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { JobCard } from "@/components/careers/job-card";
import { jobs, jobLocations, jobTechnologies } from "@/lib/data/jobs";

const remoteOptions = ["All", "Remote", "Hybrid", "On-site"] as const;
const typeOptions = ["All", "Permanent", "Contract"] as const;

export function JobBoard() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [remote, setRemote] = useState<(typeof remoteOptions)[number]>("All");
  const [type, setType] = useState<(typeof typeOptions)[number]>("All");
  const [technology, setTechnology] = useState("All");
  const [visaOnly, setVisaOnly] = useState(false);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (search && !`${job.title} ${job.department}`.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (location !== "All" && job.location !== location) return false;
      if (remote !== "All" && job.remote !== remote) return false;
      if (type !== "All" && job.type !== type) return false;
      if (technology !== "All" && !job.technologies.includes(technology)) return false;
      if (visaOnly && !job.visaSponsorship) return false;
      return true;
    });
  }, [search, location, remote, type, technology, visaOnly]);

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by job title or department"
            className="h-11 pl-10"
            aria-label="Search jobs"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect label="Location" value={location} onChange={setLocation} options={["All", ...jobLocations]} />
          <FilterSelect label="Work style" value={remote} onChange={(v) => setRemote(v as typeof remote)} options={remoteOptions} />
          <FilterSelect label="Contract type" value={type} onChange={(v) => setType(v as typeof type)} options={typeOptions} />
          <FilterSelect label="Technology" value={technology} onChange={setTechnology} options={["All", ...jobTechnologies]} />
        </div>

        <label className="mt-4 flex w-fit items-center gap-2 text-sm text-foreground">
          <Checkbox checked={visaOnly} onCheckedChange={(checked) => setVisaOnly(checked === true)} />
          Visa sponsorship available only
        </label>
      </div>

      <p className="text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "role" : "roles"} found
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
          No roles match your filters right now. Try widening your search, or{" "}
          <a href="/contact" className="font-medium text-primary hover:underline">
            get in touch
          </a>{" "}
          and we&rsquo;ll let you know when something opens up.
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}