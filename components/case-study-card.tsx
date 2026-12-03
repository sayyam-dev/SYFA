
"use client"

import { motion, useReducedMotion } from "motion/react"
import {
  AlertCircle,
  Lightbulb,
  TrendingUp,
  BarChart3,
} from "lucide-react"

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
  const shouldReduceMotion = useReducedMotion()

  const max = Math.max(before, after, 1)
  const beforePct = Math.min((before / max) * 100, 100)
  const afterPct = Math.min((after / max) * 100, 100)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#081B33]">
          {label}
        </span>

        <span className="text-sm font-bold tabular-nums text-[#2563EB]">
          {after}
          {unit}
        </span>
      </div>

      <div className="space-y-3">
        {/* Before */}
        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs font-medium text-slate-500">
            Before
          </span>

          <div
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"
            role="img"
            aria-label={`Before ${label}: ${before}${unit}`}
          >
            <motion.div
              className="h-full rounded-full bg-slate-400"
              initial={shouldReduceMotion ? false : { width: 0 }}
              whileInView={{ width: `${beforePct}%` }}
              viewport={{ once: true, amount: 0.5 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.8,
                      ease: "easeOut",
                    }
              }
              style={
                shouldReduceMotion
                  ? { width: `${beforePct}%` }
                  : undefined
              }
            />
          </div>
        </div>

        {/* After */}
        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs font-medium text-slate-500">
            After
          </span>

          <div
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"
            role="img"
            aria-label={`After ${label}: ${after}${unit}`}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
              initial={shouldReduceMotion ? false : { width: 0 }}
              whileInView={{ width: `${afterPct}%` }}
              viewport={{ once: true, amount: 0.5 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.8,
                      ease: "easeOut",
                      delay: 0.15,
                    }
              }
              style={
                shouldReduceMotion
                  ? { width: `${afterPct}%` }
                  : undefined
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CaseStudyCard({
  study,
  index,
}: {
  study: Study
  index: number
}) {
  return (
    <Reveal delay={index % 2}>
      <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-[#2563EB]/30 hover:shadow-xl">
        <div className="grid lg:grid-cols-2">

          {/* Left: Case Study Information */}
          <div className="p-6 sm:p-8 lg:p-10">
            {/* Project Details */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
                {study.industry}
              </span>

              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                {study.client}
              </span>
            </div>

            {/* Project Title */}
            <h2 className="mt-5 font-heading text-2xl font-bold leading-tight tracking-tight text-[#081B33] text-balance sm:text-3xl">
              {study.title}
            </h2>

            <div className="mt-8 space-y-6">

              {/* Problem */}
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertCircle
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#081B33]">
                    The Problem
                  </h3>

                  <p className="mt-1.5 text-sm leading-7 text-slate-600">
                    {study.problem}
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-[#0891B2]">
                  <Lightbulb
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#081B33]">
                    Our Solution
                  </h3>

                  <p className="mt-1.5 text-sm leading-7 text-slate-600">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Results */}
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <TrendingUp
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#081B33]">
                    The Results
                  </h3>

                  <p className="mt-1.5 text-sm leading-7 text-slate-600">
                    {study.results}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Project Metrics */}
          <div className="border-t border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <BarChart3
                  className="size-5"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-[#081B33]">
                  Performance Overview
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Before &amp; After Comparison
                </p>
              </div>
            </div>

            {/* Metric Bars */}
            {study.metrics.length > 0 ? (
              <div className="mt-8 flex flex-col gap-7">
                {study.metrics.map((metric) => (
                  <MetricBar
                    key={metric.label}
                    {...metric}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
                <BarChart3 className="mx-auto size-8 text-slate-400" />

                <p className="mt-3 text-sm font-semibold text-[#081B33]">
                  No performance metrics available
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Project information is available in the case study description.
                </p>
              </div>
            )}

            {/* Comparison Legend */}
            {study.metrics.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-slate-400" />
                  <span className="text-xs text-slate-500">
                    Before
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#2563EB]" />
                  <span className="text-xs text-slate-500">
                    After
                  </span>
                </div>
              </div>
            )}
          </div>

        </div>
      </article>
    </Reveal>
  )
}


// "use client"

// import { motion } from "motion/react"
// import { AlertCircle, Lightbulb, TrendingUp } from "lucide-react"
// import { Reveal } from "@/components/motion-primitives"
// import type { CASE_STUDIES } from "@/lib/site-data"

// type Study = (typeof CASE_STUDIES)[number]

// function MetricBar({
//   label,
//   before,
//   after,
//   unit,
// }: {
//   label: string
//   before: number
//   after: number
//   unit: string
// }) {
//   const max = Math.max(before, after, 1)
//   const beforePct = (before / max) * 100
//   const afterPct = (after / max) * 100

//   return (
//     <div>
//       <div className="flex items-baseline justify-between">
//         <span className="text-sm font-medium text-foreground">{label}</span>
//         <span className="text-sm font-semibold text-primary">
//           {after}
//           {unit}
//         </span>
//       </div>
//       <div className="mt-3 space-y-2">
//         <div className="flex items-center gap-3">
//           <span className="w-12 shrink-0 text-xs text-muted-foreground">Before</span>
//           <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
//             <motion.div
//               className="h-full rounded-full bg-muted-foreground/40"
//               initial={{ width: 0 }}
//               whileInView={{ width: `${beforePct}%` }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//             />
//           </div>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className="w-12 shrink-0 text-xs text-muted-foreground">After</span>
//           <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
//             <motion.div
//               className="h-full rounded-full brand-gradient"
//               initial={{ width: 0 }}
//               whileInView={{ width: `${afterPct}%` }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export function CaseStudyCard({ study, index }: { study: Study; index: number }) {
//   return (
//     <Reveal delay={index % 2}>
//       <article className="overflow-hidden rounded-3xl border border-border bg-card">
//         <div className="grid lg:grid-cols-2">
//           <div className="p-8 sm:p-10">
//             <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
//               <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{study.industry}</span>
//               <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground">{study.client}</span>
//             </div>
//             <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
//               {study.title}
//             </h2>

//             <div className="mt-6 space-y-5">
//               <div className="flex gap-3">
//                 <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
//                   <AlertCircle className="size-4.5" />
//                 </span>
//                 <div>
//                   <h3 className="text-sm font-semibold text-foreground">The Problem</h3>
//                   <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.problem}</p>
//                 </div>
//               </div>
//               <div className="flex gap-3">
//                 <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
//                   <Lightbulb className="size-4.5" />
//                 </span>
//                 <div>
//                   <h3 className="text-sm font-semibold text-foreground">Our Solution</h3>
//                   <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.solution}</p>
//                 </div>
//               </div>
//               <div className="flex gap-3">
//                 <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-success)]/10 text-[var(--brand-success)]">
//                   <TrendingUp className="size-4.5" />
//                 </span>
//                 <div>
//                   <h3 className="text-sm font-semibold text-foreground">The Results</h3>
//                   <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{study.results}</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="border-t border-border bg-secondary/30 p-8 sm:p-10 lg:border-l lg:border-t-0">
//             <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
//               Before &amp; After
//             </h3>
//             <div className="mt-6 flex flex-col gap-6">
//               {study.metrics.map((m) => (
//                 <MetricBar key={m.label} {...m} />
//               ))}
//             </div>
//           </div>
//         </div>
//       </article>
//     </Reveal>
//   )
// }
