import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/lib/data/services";
import { ServiceHero } from "@/components/services/service-hero";
import { ServiceCapabilities } from "@/components/services/service-capabilities";
import { ServiceProcess } from "@/components/services/service-process";
import { RelatedPanel } from "@/components/services/related-panel";
import { ServiceFaqs } from "@/components/services/service-faqs";
import { ContactCta } from "@/components/home/contact-cta";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.name, description: service.summary },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <ServiceHero service={service} />
      <ServiceCapabilities service={service} />
      <ServiceProcess service={service} />
      <RelatedPanel service={service} />
      <ServiceFaqs service={service} />
      <ContactCta />
    </>
  );
}