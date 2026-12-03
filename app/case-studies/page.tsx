
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { CaseStudyCard } from "@/components/case-study-card";
import { CASE_STUDIES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Case Studies | SYFA Digital",
  description:
    "Explore SYFA Digital case studies, including project challenges, technical solutions, implementation approaches, and verified outcomes.",
  openGraph: {
    title: "Case Studies | SYFA Digital",
    description:
      "Discover how SYFA Digital approaches real-world technology and digital business challenges.",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects, challenges, and solutions"
        description="Explore selected case studies showcasing the challenges, technologies, and solutions behind our digital projects."
      />

      <section className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 sm:px-6 lg:px-8 lg:gap-20">
          {CASE_STUDIES.length > 0 ? (
            CASE_STUDIES.map((study, index) => (
              <CaseStudyCard
                key={study.slug}
                study={study}
                index={index}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-[#081B33]">
                Case studies are coming soon
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
                We are preparing detailed project stories. Please check back
                soon to explore our work and solutions.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
// import type { Metadata } from "next"
// import { PageHero } from "@/components/page-hero"
// import { CtaSection } from "@/components/sections/cta-section"
// import { CaseStudyCard } from "@/components/case-study-card"
// import { CASE_STUDIES } from "@/lib/site-data"

// export const metadata: Metadata = {
//   title: "Case Studies",
//   description:
//     "Detailed success stories from SYFA Digital — the problems we solved, the solutions we shipped, and the measurable results we delivered.",
// }

// export default function CaseStudiesPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="Case Studies"
//         title="Real problems, measurable results"
//         description="Deep dives into how we partnered with clients to solve hard problems and drive growth through technology."
//       />
//       <section className="py-20 sm:py-28">
//         <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
//           {CASE_STUDIES.map((cs, i) => (
//             <CaseStudyCard key={cs.slug} study={cs} index={i} />
//           ))}
//         </div>
//       </section>
//       <CtaSection />
//     </>
//   )
// }
