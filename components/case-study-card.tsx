"use client"

import { motion } from "motion/react"
import { AlertCircle, Lightbulb, TrendingUp } from "lucide-react"
import { Reveal } from "@/components/motion-primitives"
import type { CASE_STUDIES } from "@/lib/site-data"

type Study = (typeof CASE_STUDIES)[number]

function MetricBar({
  label,
  before,
  after,
  unit,
}: {
  label: string
  before: number
  after: number
  unit: string
}) {
  const max = Math.max(before, after, 1)
  const beforePct = (before / max) * 100
  const afterPct = (after / max) * 100

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm font-semibold text-primary">
          {after}
          {unit}
        </span>
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs text-muted-foreground">Before</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-muted-foreground/40"
              initial={{ width: 0 }}
              whileInView={{ width: `${beforePct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs text-muted-foreground">After</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full brand-gradient"
              initial={{ width: 0 }}
              whileInView={{ width: `${afterPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CaseStudyCard({ study, index }: { study: Study; index: number }) {
  return (
    <Reveal delay={index % 2}>
      <article className="overflow-hidden rounded-3xl border border-border bg-card">
        <div className="grid lg:grid-cols-2">
          <div className="p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{study.industry}</span>
              <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground">{study.client}</span>
            </div>
            <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
              {study.title}
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <AlertCircle className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">The Problem</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.problem}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Lightbulb className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Our Solution</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.solution}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-success)]/10 text-[var(--brand-success)]">
                  <TrendingUp className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">The Results</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.results}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border bg-secondary/30 p-8 sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Before &amp; After
            </h3>
            <div className="mt-6 flex flex-col gap-6">
              {study.metrics.map((m) => (
                <MetricBar key={m.label} {...m} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
