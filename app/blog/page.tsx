
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { BlogList } from "@/components/blog-list";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Blog & Insights | SYFA Digital",
  description:
    "Explore practical insights from SYFA Digital on artificial intelligence, SaaS, SEO, web development, mobile applications, and digital business growth.",
  openGraph: {
    title: "Blog & Insights | SYFA Digital",
    description:
      "Discover insights, ideas, and practical guides on AI, software development, SEO, and digital innovation.",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Ideas, insights, and technology perspectives"
        description="Explore practical articles and insights on AI, SaaS, SEO, software development, and the technologies shaping modern businesses."
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogList />
        </div>
      </section>

      <CtaSection />
    </>
  );
}

// import type { Metadata } from "next"
// import { PageHero } from "@/components/page-hero"
// import { BlogList } from "@/components/blog-list"
// import { CtaSection } from "@/components/sections/cta-section"

// export const metadata: Metadata = {
//   title: "Blog",
//   description:
//     "Insights on AI, SaaS, SEO, web and mobile development, and business growth from the SYFA Digital team.",
// }

// export default function BlogPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="Insights"
//         title="The SYFA Digital blog"
//         description="Practical insights on AI, SaaS, SEO, and modern software engineering from the team building it."
//       />
//       <section className="py-16 sm:py-20">
//         <BlogList />
//       </section>
//       <CtaSection />
//     </>
//   )
// }
