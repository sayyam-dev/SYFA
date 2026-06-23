import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar } from "lucide-react"
import { BLOG_POSTS } from "@/lib/site-data"

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const post = BLOG_POSTS.find(
    (p) => p.slug === slug
  )

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">

      {/* Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/70 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 max-w-6xl mx-auto px-6 pb-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white mb-5"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <span className="rounded-full brand-gradient px-4 py-1 text-white text-sm">
            {post.category}
          </span>

          <h1 className="mt-5 text-5xl font-bold text-white max-w-4xl">
            {post.title}
          </h1>

          <div className="mt-5 flex gap-6 text-white/80">
            <span className="flex items-center gap-2">
              <Calendar size={16} />
              {post.date}
            </span>

            <span className="flex items-center gap-2">
              <Clock size={16} />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          {post.content
            .split("\n")
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </article>
      </section>

      {/* Tags */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-border"
            >
              #{tag}
            </span>
          ))}
        </div>
      </section>

    </main>
  )
}