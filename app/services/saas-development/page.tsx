
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "saas-development";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "SaaS Development Services | SYFA Digital",
  description:
    "Develop scalable SaaS products, multi-tenant platforms, subscription systems and custom business software.",
};

export default function SaaSDevelopmentPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
