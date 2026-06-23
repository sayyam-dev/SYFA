import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { BlogList } from "@/components/blog-list"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on AI, SaaS, SEO, web and mobile development, and business growth from the SYFA Digital team.",
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="The SYFA Digital blog"
        description="Practical insights on AI, SaaS, SEO, and modern software engineering from the team building it."
      />
      <section className="py-16 sm:py-20">
        <BlogList />
      </section>
      <CtaSection />
    </>
  )
}
