import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, PoundSterling, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { ApplyForm } from "@/components/careers/apply-form";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site-config";
import { getJobBySlug, jobs } from "@/lib/data/jobs";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};

  return {
    title: job.title,
    description: job.summary,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

function formatSalary(job: NonNullable<ReturnType<typeof getJobBySlug>>) {
  if (job.type === "Contract") {
    return `£${job.salaryMin}–£${job.salaryMax} per day`;
  }
  return `£${(job.salaryMin / 1000).toFixed(0)}k–£${(job.salaryMax / 1000).toFixed(0)}k per year`;
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const validThrough = new Date(job.postedDate);
  validThrough.setDate(validThrough.getDate() + 60);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: job.title,
          description: job.summary,
          datePosted: job.postedDate,
          validThrough: validThrough.toISOString(),
          employmentType: job.type === "Contract" ? "CONTRACTOR" : "FULL_TIME",
          hiringOrganization: {
            "@type": "Organization",
            name: siteConfig.legalName,
            sameAs: siteConfig.url,
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.location.split(",")[0],
              addressCountry: "GB",
            },
          },
          ...(job.remote === "Remote" ? { jobLocationType: "TELECOMMUTE" } : {}),
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "GBP",
            value: {
              "@type": "QuantitativeValue",
              minValue: job.salaryMin,
              maxValue: job.salaryMax,
              unitText: job.type === "Contract" ? "DAY" : "YEAR",
            },
          },
        }}
      />
      <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-20">
        <div className="absolute inset-0 bg-grid-navy [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={job.type === "Contract" ? "outline" : "secondary"} className="border-white/20">
                {job.type}
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80">
                {job.department}
              </Badge>
              {job.visaSponsorship ? (
                <Badge variant="outline" className="border-emerald-400/30 text-emerald-400">
                  Visa sponsorship available
                </Badge>
              ) : null}
            </div>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">{job.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" /> {job.location} · {job.remote}
              </span>
              <span className="flex items-center gap-1.5">
                <PoundSterling className="size-4" /> {formatSalary(job)}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <Section variant="light">
        <div className="mx-auto grid max-w-3xl gap-10">
          <p className="text-lg leading-relaxed text-foreground">{job.summary}</p>

          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">What you&rsquo;ll do</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">What we&rsquo;re looking for</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {job.requirements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {job.technologies.map((tech) => (
              <span key={tech} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="muted">
        <div className="mx-auto max-w-2xl">
          <ApplyForm jobTitle={job.title} />
        </div>
      </Section>
    </>
  );
}
