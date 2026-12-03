
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "mobile-development";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Mobile App Development | SYFA Digital",
  description:
    "Build Android and iOS mobile applications using React Native, Flutter and modern development technologies.",
};

export default function MobileDevelopmentPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
