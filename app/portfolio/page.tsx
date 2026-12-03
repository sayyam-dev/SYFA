import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Our Portfolio | SYFA Digital",
  description:
    "Explore selected digital projects by SYFA Digital, including web applications, software solutions, e-commerce platforms, and AI-powered products.",
  openGraph: {
    title: "Our Portfolio | SYFA Digital",
    description:
      "Discover digital projects, software solutions, and applications developed by SYFA Digital.",
    type: "website",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Ideas transformed into digital solutions"
        description="Explore selected projects and applications that showcase our approach to web development, software engineering, e-commerce, and digital innovation."
      />

      <section className="bg-white py-8 sm:py-12">
        <PortfolioGrid showHeader={false} />
      </section>

      <CtaSection />
    </>
  );
}



// import type { Metadata } from "next"
// import { PageHero } from "@/components/page-hero"
// import { PortfolioGrid } from "@/components/sections/portfolio-grid"
// import { CtaSection } from "@/components/sections/cta-section"

// export const metadata: Metadata = {
//   title: "Portfolio",
//   description:
//     "A selection of products SYFA Digital has designed and engineered across enterprise software, AI, FinTech, EdTech, and more.",
// }

// export default function PortfolioPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="Our Work"
//         title="Products we're proud to have shipped"
//         description="A look at the platforms and applications we've built for clients across industries."
//       />
//       <PortfolioGrid showHeader={false} />
//       <CtaSection />
//     </>
//   )
// }
