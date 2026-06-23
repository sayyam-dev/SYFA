import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { PricingTable } from "@/components/pricing-table"
import { CtaSection } from "@/components/sections/cta-section"
import { FadeUp } from "@/components/motion-primitives"
import { PRICING } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for web development, SEO, AI automation, and SaaS development packages from SYFA Digital.",
}

export default function PricingPage() {
  const groups = [PRICING.web, PRICING.seo, PRICING.ai, PRICING.saas]

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        description="Flexible packages for every stage of growth. Need something custom? We'll tailor a quote to your project."
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
          {groups.map((g) => (
            <PricingTable key={g.title} data={g} />
          ))}
          <FadeUp className="rounded-2xl border border-border bg-secondary/40 p-8 text-center">
            <p className="text-pretty text-muted-foreground">
              All packages include clean code, responsive design, and post-launch support. Prices are starting
              points — final quotes depend on scope and features.
            </p>
          </FadeUp>
        </div>
      </section>
      <CtaSection />
    </>
  )
}
