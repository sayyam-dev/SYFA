"use client"

import { useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader, FadeUp } from "@/components/motion-primitives"
import { TESTIMONIALS } from "@/lib/site-data"

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = TESTIMONIALS.length

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(t)
  }, [count])

  const active = TESTIMONIALS[index]

  return (
    <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted by founders and teams"
          description="Real results from businesses we've helped scale through technology."
        />
        <FadeUp className="relative mt-12">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
            <div className="mb-5 flex justify-center gap-1">
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star key={i} className="size-5 fill-accen text-yellow-400 text-accent" />
              ))}
            </div>
            <p className="text-balance text-lg leading-relaxed text-foreground sm:text-xl">
              {`"${active.quote}"`}
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                {active.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">{active.name}</div>
                <div className="text-sm text-muted-foreground">{active.role}</div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setIndex((i) => (i - 1 + count) % count)}
              aria-label="Previous testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-primary" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % count)}
              aria-label="Next testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
