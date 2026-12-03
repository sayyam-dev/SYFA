
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { PricingTable } from "@/components/pricing-table";
import { CtaSection } from "@/components/sections/cta-section";
import { FadeUp } from "@/components/motion-primitives";
import { PRICING } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Pricing & Packages | SYFA Digital",
  description:
    "Explore SYFA Digital pricing and packages for web development, SEO, AI automation, and SaaS solutions. Discuss a custom quote for your project.",
  openGraph: {
    title: "Pricing & Packages | SYFA Digital",
    description:
      "Explore our digital service packages and discuss a solution that fits your project requirements.",
    type: "website",
  },
};

export default function PricingPage() {
  const groups = [
    PRICING.web,
    PRICING.seo,
    PRICING.ai,
    PRICING.saas,
  ];

  return (
    <>
      <PageHero
        eyebrow="Pricing & Packages"
        title="Solutions that fit your project"
        description="Explore our service packages and find a suitable starting point. Have specific requirements? Contact us for a customized project proposal."
      />

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:gap-20">
          {groups.map((group) => (
            <PricingTable
              key={group.title}
              data={group}
            />
          ))}

          <FadeUp className="rounded-2xl border border-[#2563EB]/15 bg-[#F8FAFF] p-6 text-center sm:p-8">
            <h2 className="text-xl font-bold text-[#081B33]">
              Need a custom solution?
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              Every project has different requirements. Final pricing,
              deliverables, timelines, and support arrangements can be
              discussed based on your selected services and project scope.
            </p>
          </FadeUp>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

// import type { Metadata } from "next"
// import { PageHero } from "@/components/page-hero"
// import { PricingTable } from "@/components/pricing-table"
// import { CtaSection } from "@/components/sections/cta-section"
// import { FadeUp } from "@/components/motion-primitives"
// import { PRICING } from "@/lib/site-data"

// export const metadata: Metadata = {
//   title: "Pricing",
//   description:
//     "Transparent pricing for web development, SEO, AI automation, and SaaS development packages from SYFA Digital.",
// }

// export default function PricingPage() {
//   const groups = [PRICING.web, PRICING.seo, PRICING.ai, PRICING.saas]

//   return (
//     <>
//       <PageHero
//         eyebrow="Pricing"
//         title="Simple, transparent pricing"
//         description="Flexible packages for every stage of growth. Need something custom? We'll tailor a quote to your project."
//       />
//       <section className="py-20 sm:py-28">
//         <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
//           {groups.map((g) => (
//             <PricingTable key={g.title} data={g} />
//           ))}
//           <FadeUp className="rounded-2xl border border-border bg-secondary/40 p-8 text-center">
//             <p className="text-pretty text-muted-foreground">
//               All packages include clean code, responsive design, and post-launch support. Prices are starting
//               points — final quotes depend on scope and features.
//             </p>
//           </FadeUp>
//         </div>
//       </section>
//       <CtaSection />
//     </>
//   )
// }
