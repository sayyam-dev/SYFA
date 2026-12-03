
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "backend-development";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Backend Development Services | SYFA Digital",
  description:
    "Reliable backend development, REST APIs, database architecture, authentication and application services.",
};

export default function BackendDevelopmentPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
