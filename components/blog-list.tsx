
"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"
import {
  Search,
  ArrowUpRight,
  Clock,
  FileText,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { itemFadeUp } from "@/components/motion-primitives"
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogPost,
} from "@/lib/site-data"
import { cn } from "@/lib/utils"

function postImage(post: BlogPost) {
  if (post.category === "AI") return "/blog/ai.png"
  if (post.category === "SaaS") return "/blog/saas.png"

  return "/blog/default.png"
}

export function BlogList() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const featured = useMemo(
    () => BLOG_POSTS.filter((post) => post.featured),
    [],
  )

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        category === "All" || post.category === category

      const matchesQuery =
        !normalizedQuery ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(normalizedQuery),
        )

      return matchesCategory && matchesQuery
    })
  }, [query, category])

  return (
    <section
      aria-label="SYFA Digital blog articles"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Featured Articles */}
      {featured.length > 0 && (
        <section aria-labelledby="featured-articles-heading">
          <div className="mb-6 flex flex-col gap-2">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Featured Insights
            </span>

            <h2
              id="featured-articles-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl"
            >
              Explore Our Featured Articles
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover practical insights, ideas and updates
              about technology, AI, SaaS and digital solutions.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {featured.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                aria-label={`Read featured article: ${post.title}`}
                className="group relative isolate block overflow-hidden rounded-2xl border border-slate-200 bg-[#081B33] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={postImage(post)}
                    alt={post.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081B33] via-[#081B33]/65 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <span className="inline-flex rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-3 py-1 text-xs font-semibold text-white">
                    {post.category}
                  </span>

                  <h3 className="mt-3 max-w-xl font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-slate-200">
                    {post.excerpt}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#67E8F9] transition-all group-hover:gap-3">
                    Read Featured Article
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Search and Category Filters */}
      <section
        aria-label="Search and filter blog articles"
        className="mt-16 border-y border-slate-200 py-7"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Our Blog
            </span>

            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl">
              Latest Articles & Insights
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Search our articles or browse by category.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            />

            <Input
              type="search"
              placeholder="Search articles..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search blog articles"
              className="h-11 rounded-xl border-slate-200 bg-white pl-10 text-sm text-[#081B33] shadow-sm placeholder:text-slate-400 focus-visible:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Category Buttons */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          {["All", ...BLOG_CATEGORIES].map((cat) => {
            const isActive = category === cat

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2",
                  isActive
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#2563EB]/50 hover:bg-blue-50 hover:text-[#2563EB]",
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </section>

      {/* Article Count */}
      <div
        className="mt-8 flex items-center justify-between"
        aria-live="polite"
      >
        <p className="text-sm text-slate-600">
          Showing{" "}
          <span className="font-semibold text-[#081B33]">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "article" : "articles"}
        </p>

        {(query || category !== "All") && (
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setCategory("All")
            }}
            className="text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Articles Grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((post) => (
            <motion.article
              key={post.slug}
              layout
              variants={itemFadeUp}
              initial="hidden"
              animate="show"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl"
            >
              {/* Article Image */}
              <Link
                href={`/blog/${post.slug}`}
                aria-label={`Read ${post.title}`}
                className="relative block aspect-[16/10] overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
              >
                <Image
                  src={postImage(post)}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#081B33]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>

              {/* Article Content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-[#2563EB]">
                    {post.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-[#081B33] transition-colors group-hover:text-[#2563EB]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#2563EB]"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-slate-600">
                  {post.excerpt}
                </p>

                {/* Date and Read Link */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">
                    {post.date}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-all hover:gap-2.5 hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    Read Article
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      ) : (
        /* Empty State */
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-blue-100">
            <FileText
              className="size-6 text-[#2563EB]"
              aria-hidden="true"
            />
          </div>

          <h3 className="mt-5 font-heading text-lg font-bold text-[#081B33]">
            No articles found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
            We couldn't find any articles matching your search.
            Try another keyword or select a different category.
          </p>

          <button
            type="button"
            onClick={() => {
              setQuery("")
              setCategory("All")
            }}
            className="mt-6 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            View All Articles
          </button>
        </div>
      )}
    </section>
  )
}




// "use client"

// import { useMemo, useState } from "react"
// import Link from "next/link"
// import Image from "next/image"
// import { motion } from "motion/react"
// import { Search, ArrowUpRight, Clock } from "lucide-react"
// import { Input } from "@/components/ui/input"
// import { itemFadeUp } from "@/components/motion-primitives"
// import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from "@/lib/site-data"
// import { cn } from "@/lib/utils"

// function postImage(post: BlogPost) {
//   if (post.category === "AI") return "/blog/ai.png"
//   if (post.category === "SaaS") return "/blog/saas.png"
//   return "/blog/default.png"
// }


// export function BlogList() {
//   const [query, setQuery] = useState("")
//   const [category, setCategory] = useState<string>("All")

//   const featured = BLOG_POSTS.filter((p) => p.featured)

//   const filtered = useMemo(() => {
//     return BLOG_POSTS.filter((p) => {
//       const matchesCategory = category === "All" || p.category === category
//       const q = query.trim().toLowerCase()
//       const matchesQuery =
//         !q ||
//         p.title.toLowerCase().includes(q) ||
//         p.excerpt.toLowerCase().includes(q) ||
//         p.tags.some((t) => t.toLowerCase().includes(q))
//       return matchesCategory && matchesQuery
//     })
//   }, [query, category])

//   return (
//     <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//       {/* Featured */}
//       <div className="grid gap-6 lg:grid-cols-2">
//         {featured.map((post) => (
//           <Link
//             key={post.slug}
//             href={`/blog/${post.slug}`}
//             className="group relative overflow-hidden rounded-3xl border border-border"
//           >
//             <div className="relative aspect-[16/9]">
//               <Image
//                 src={postImage(post) || "/placeholder.svg"}
//                 alt={post.title}
//                 fill
//                 sizes="(max-width: 1024px) 100vw, 50vw"
//                 className="object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/40 to-transparent" />
//             </div>
//             <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
//               <span className="rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">
//                 {post.category}
//               </span>
//               <h3 className="mt-3 font-heading text-xl font-bold text-white text-balance sm:text-2xl">
//                 {post.title}
//               </h3>
//               <p className="mt-2 line-clamp-2 text-sm text-white/70">{post.excerpt}</p>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* Search + filters */}
//       <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="relative w-full sm:max-w-xs">
//           <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             placeholder="Search articles..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="pl-9"
//             aria-label="Search articles"
//           />
//         </div>
//         <div className="flex flex-wrap gap-2">
//           {["All", ...BLOG_CATEGORIES].map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setCategory(cat)}
//               className={cn(
//                 "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
//                 category === cat
//                   ? "border-primary bg-primary text-primary-foreground"
//                   : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
//               )}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Grid */}
//       <motion.div
//         layout
//         className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
//       >
//         {filtered.map((post) => (
//           <motion.article
//             key={post.slug}
//             layout
//             variants={itemFadeUp}
//             initial="hidden"
//             animate="show"
//             className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
//           >
//             <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
//               <Image
//                 src={postImage(post) || "/placeholder.svg"}
//                 alt={post.title}
//                 fill
//                 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                 className="object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//             </Link>
//             <div className="flex flex-1 flex-col p-5">
//               <div className="flex items-center gap-3 text-xs text-muted-foreground">
//                 <span className="font-medium text-primary">{post.category}</span>
//                 <span className="inline-flex items-center gap-1">
//                   <Clock className="size-3" /> {post.readTime}
//                 </span>
//               </div>
//               <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-balance">
//                 <Link href={`/blog/${post.slug}`} className="hover:text-primary">
//                   {post.title}
//                 </Link>
//               </h3>
//               <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
//                 {post.excerpt}
//               </p>
//               <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
//                 <span>{post.date}</span>
//                 <Link
//                   href={`/blog/${post.slug}`}
//                   className="inline-flex items-center gap-1 font-medium text-primary"
//                 >
//                   Read <ArrowUpRight className="size-3.5" />
//                 </Link>
//               </div>
//             </div>
//           </motion.article>
//         ))}
//       </motion.div>

//       {filtered.length === 0 && (
//         <p className="mt-16 text-center text-muted-foreground">No articles found. Try a different search.</p>
//       )}
//     </div>
//   )
// }
