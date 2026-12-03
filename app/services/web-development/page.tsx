
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "web-development";

export const metadata: Metadata = {
  title: "Full Stack Web Development | SYFA Digital",
  description:
    "Professional full-stack web development using Next.js, React, Node.js and modern technologies.",
};

export default function WebDevelopmentPage() {
  const service = SERVICE_DETAILS[slug];

  if (!service) {
    throw new Error(`Service data not found for slug: ${slug}`);
  }

  return <ServiceDetailPage slug={slug} service={service} />;
}
