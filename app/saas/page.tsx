import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { SaasProducts } from "@/components/sections/saas-products"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "SAAS PRODUCTS",
  description:
    "ERP, CRM, school and hospital management, POS, property, logistics, and AI business assistants — SaaS products SYFA Digital builds for clients.",
}

export default function SaasPage() {
  return (
    <>
      {/* <PageHero
        eyebrow="SaaS Products"
        title="Production-ready SaaS platforms"
        description="We design, build, and scale multi-tenant software products tailored to your industry — from MVP to enterprise."
      /> */}
      <SaasProducts detailed />
      <CtaSection />
    </>
  )
}
