import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ServicesGrid } from "@/components/sections/services-grid"
import { TechStack } from "@/components/sections/tech-stack"
import { WhyUs } from "@/components/sections/why-us"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SYFA Digital's services: AI solutions, full-stack web development, mobile apps, SaaS, backend, SEO, and cyber security.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Digital solutions for modern businesses"
        description="From AI automation to enterprise software, we deliver end-to-end services that help you build, launch, and scale with confidence."
      />
      <ServicesGrid showHeader={false} />
      <TechStack />
      <WhyUs />
      <CtaSection />
    </>
  )
}
