
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "erp-development";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Custom ERP Development | SYFA Digital",
  description:
    "Build custom ERP systems for inventory, sales, purchasing, finance, staff management and business operations.",
};

export default function ERPDevelopmentPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
