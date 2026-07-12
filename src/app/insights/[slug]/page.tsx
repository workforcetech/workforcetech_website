import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { ContactCta } from "@/components/home/contact-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site-config";
import { getInsightBySlug, insights } from "@/lib/data/insights";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) return {};

  return {
    title: insight.title,
    description: insight.summary,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: { title: insight.title, description: insight.summary, type: "article" },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: insight.title,
          description: insight.summary,
          datePublished: insight.publishedDate,
          author: { "@type": "Organization", name: siteConfig.legalName },
          publisher: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
          mainEntityOfPage: `${siteConfig.url}/insights/${insight.slug}`,
          keywords: insight.tags.join(", "),
        }}
      />
      <Section variant="light" className="pb-0 pt-16 lg:pt-20" containerClassName="mx-auto max-w-2xl">
        <div>
          <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="size-4" /> Back to Insights
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <Badge variant="outline" className="border-primary/30 text-primary">
              {insight.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{insight.readTime}</span>
            <span className="text-xs text-muted-foreground">
              {new Date(insight.publishedDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            {insight.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{insight.summary}</p>
        </div>
      </Section>

      <Section variant="light" className="pt-10" containerClassName="mx-auto max-w-2xl">
        <div className="flex flex-col gap-5">
          {insight.content.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
          {insight.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
