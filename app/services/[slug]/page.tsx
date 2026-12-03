
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];

  if (!service) {
    return {
      title: "Service Not Found | SYFA Digital",
    };
  }

  return {
    title: `${service.title} | SYFA Digital`,
    description: service.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | SYFA Digital`,
      description: service.description,
      type: "website",
      siteName: "SYFA Digital",
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage slug={slug} service={service} />;
}
