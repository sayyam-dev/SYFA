
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "fiverr-seo";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Fiverr SEO & Gig Optimization | SYFA Digital",
  description:
    "Optimize Fiverr profiles and gigs with keyword research, improved gig content and conversion-focused presentation.",
};

export default function FiverrSEOPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
