
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "seo-marketing";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "SEO & Digital Marketing Services | SYFA Digital",
  description:
    "Improve search visibility with technical SEO, on-page SEO, keyword research, content strategy and digital marketing.",
};

export default function SEOMarketingPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
