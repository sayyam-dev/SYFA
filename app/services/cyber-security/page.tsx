
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "cyber-security";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Cyber Security Solutions | SYFA Digital",
  description:
    "Strengthen application security with security audits, authorized penetration testing and secure architecture reviews.",
};

export default function CyberSecurityPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}
