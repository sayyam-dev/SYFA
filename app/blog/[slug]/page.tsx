
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, BookOpen } from "lucide-react";

import { BLOG_POSTS } from "@/lib/site-data";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | SYFA Digital",
    };
  }

  return {
    title: `${post.title} | SYFA Digital Blog`,
    description: `${post.title} — insights from SYFA Digital on technology, software development, and digital innovation.`,
    openGraph: {
      title: post.title,
      description: `${post.title} | SYFA Digital`,
      type: "article",
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;

  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .split("\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-white">
      {/* Article Hero */}
      <section className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-[#081B33] sm:min-h-[520px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#081B33] via-[#081B33]/75 to-[#081B33]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 sm:pb-16 lg:px-8">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="size-4" />
            Back to Blog
          </Link>

          <div>
            <span className="inline-flex rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              {post.category}
            </span>

            <h1 className="mt-6 max-w-4xl font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <Calendar className="size-4 text-cyan-300" />
                {post.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock className="size-4 text-cyan-300" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex items-center gap-3 border-b border-slate-200 pb-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB]">
              <BookOpen className="size-5" />
            </span>

            <div>
              <p className="text-sm font-semibold text-[#081B33]">
                SYFA Digital Insights
              </p>
              <p className="text-xs text-slate-500">
                Technology, innovation, and business
              </p>
            </div>
          </div>

          <article className="space-y-6 text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </article>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-14 border-t border-slate-200 pt-8">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#081B33]">
                Article Topics
              </h2>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-[#F8FAFF] px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-[#2563EB]/30 hover:bg-[#EAF1FF] hover:text-[#2563EB]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="mt-12 border-t border-slate-200 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="size-4" />
              Explore More Articles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// import { notFound } from "next/navigation"
// import Image from "next/image"
// import Link from "next/link"
// import { ArrowLeft, Clock, Calendar } from "lucide-react"
// import { BLOG_POSTS } from "@/lib/site-data"

// export async function generateStaticParams() {
//   return BLOG_POSTS.map((post) => ({
//     slug: post.slug,
//   }))
// }

// export default async function BlogDetailPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>
// }) {
//   const { slug } = await params

//   const post = BLOG_POSTS.find(
//     (p) => p.slug === slug
//   )

//   if (!post) {
//     notFound()
//   }

//   return (
//     <main className="min-h-screen bg-background">

//       {/* Hero */}
//       <section className="relative h-[500px] overflow-hidden">
//         <Image
//           src={post.image}
//           alt={post.title}
//           fill
//           priority
//           className="object-cover"
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/70 to-transparent" />

//         <div className="absolute bottom-0 left-0 right-0 max-w-6xl mx-auto px-6 pb-16">
//           <Link
//             href="/blog"
//             className="inline-flex items-center gap-2 text-white mb-5"
//           >
//             <ArrowLeft size={16} />
//             Back to Blog
//           </Link>

//           <span className="rounded-full brand-gradient px-4 py-1 text-white text-sm">
//             {post.category}
//           </span>

//           <h1 className="mt-5 text-5xl font-bold text-white max-w-4xl">
//             {post.title}
//           </h1>

//           <div className="mt-5 flex gap-6 text-white/80">
//             <span className="flex items-center gap-2">
//               <Calendar size={16} />
//               {post.date}
//             </span>

//             <span className="flex items-center gap-2">
//               <Clock size={16} />
//               {post.readTime}
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* Content */}
//       <section className="max-w-4xl mx-auto px-6 py-20">
//         <article className="prose prose-lg dark:prose-invert max-w-none">
//           {post.content
//             .split("\n")
//             .filter(Boolean)
//             .map((paragraph, index) => (
//               <p key={index}>{paragraph}</p>
//             ))}
//         </article>
//       </section>

//       {/* Tags */}
//       <section className="max-w-4xl mx-auto px-6 pb-20">
//         <div className="flex flex-wrap gap-2">
//           {post.tags.map((tag) => (
//             <span
//               key={tag}
//               className="px-3 py-1 rounded-full border border-border"
//             >
//               #{tag}
//             </span>
//           ))}
//         </div>
//       </section>

//     </main>
//   )
// }