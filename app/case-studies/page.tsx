import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaSection } from "@/components/sections/cta-section"
import { CaseStudyCard } from "@/components/case-study-card"
import { CASE_STUDIES } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Detailed success stories from SYFA Digital — the problems we solved, the solutions we shipped, and the measurable results we delivered.",
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Real problems, measurable results"
        description="Deep dives into how we partnered with clients to solve hard problems and drive growth through technology."
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard key={cs.slug} study={cs} index={i} />
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  )
}
