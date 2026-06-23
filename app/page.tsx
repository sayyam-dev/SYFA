import { Hero } from "@/components/sections/hero"
import { ServicesGrid } from "@/components/sections/services-grid"
import { WhyUs } from "@/components/sections/why-us"
import { TechStack } from "@/components/sections/tech-stack"
import { SaasProducts } from "@/components/sections/saas-products"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaSection } from "@/components/sections/cta-section"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <TechStack />
      <SaasProducts />
      <PortfolioGrid />
      <Testimonials />
      <CtaSection />
    </>
  )
}
