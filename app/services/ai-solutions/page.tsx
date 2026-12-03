
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "ai-solutions";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "AI Solutions & Automation | SYFA Digital",
  description:
    "Build intelligent AI agents, GPT integrations, AI assistants and automated workflows with SYFA Digital.",
};

export default function AISolutionsPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
