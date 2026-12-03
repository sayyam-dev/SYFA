
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyUs } from "@/components/sections/why-us";
import { TechStack } from "@/components/sections/tech-stack";
import { SaasProducts } from "@/components/sections/saas-products";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: {
    absolute: "SYFA Digital | Transforming Ideas into Digital Success",
  },
  description:
    "SYFA Digital delivers web development, AI solutions, SaaS platforms, business software, and digital services to help businesses build and grow online.",
  openGraph: {
    title: "SYFA Digital | Transforming Ideas into Digital Success",
    description:
      "Discover web development, AI solutions, SaaS products, and digital services from SYFA Digital.",
    type: "website",
    url: "https://syfadigital.com",
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <TechStack />
      <SaasProducts />
      <PortfolioGrid />
      <Testimonials />
      <CtaSection />
    </main>
  );
}



// import { Hero } from "@/components/sections/hero"
// import { ServicesGrid } from "@/components/sections/services-grid"
// import { WhyUs } from "@/components/sections/why-us"
// import { TechStack } from "@/components/sections/tech-stack"
// import { SaasProducts } from "@/components/sections/saas-products"
// import { PortfolioGrid } from "@/components/sections/portfolio-grid"
// import { Testimonials } from "@/components/sections/testimonials"
// import { CtaSection } from "@/components/sections/cta-section"


// export default function HomePage() {
//   return (
//     <>
//       <Hero />
//       <ServicesGrid />
//       <WhyUs />
//       <TechStack />
//       <SaasProducts />
//       <PortfolioGrid />
//       <Testimonials />
//       <CtaSection />
//     </>
//   )
// }
