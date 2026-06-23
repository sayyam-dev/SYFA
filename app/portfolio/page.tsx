import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A selection of products SYFA Digital has designed and engineered across enterprise software, AI, FinTech, EdTech, and more.",
}

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Products we're proud to have shipped"
        description="A look at the platforms and applications we've built for clients across industries."
      />
      <PortfolioGrid showHeader={false} />
      <CtaSection />
    </>
  )
}
