"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"
import { Search, ArrowUpRight, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { itemFadeUp } from "@/components/motion-primitives"
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from "@/lib/site-data"
import { cn } from "@/lib/utils"

function postImage(post: BlogPost) {
  if (post.category === "AI") return "/blog/ai.png"
  if (post.category === "SaaS") return "/blog/saas.png"
  return "/blog/default.png"
}


export function BlogList() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("All")

  const featured = BLOG_POSTS.filter((p) => p.featured)

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Featured */}
      <div className="grid gap-6 lg:grid-cols-2">
        {featured.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-border"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={postImage(post) || "/placeholder.svg"}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/40 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">
                {post.category}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-white text-balance sm:text-2xl">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-white/70">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Search + filters */}
      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            aria-label="Search articles"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...BLOG_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((post) => (
          <motion.article
            key={post.slug}
            layout
            variants={itemFadeUp}
            initial="hidden"
            animate="show"
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={postImage(post) || "/placeholder.svg"}
                alt={post.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="font-medium text-primary">{post.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" /> {post.readTime}
                </span>
              </div>
              <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-balance">
                <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>{post.date}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-primary"
                >
                  Read <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">No articles found. Try a different search.</p>
      )}
    </div>
  )
}
