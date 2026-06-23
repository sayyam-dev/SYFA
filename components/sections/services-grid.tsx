"use client"

import { ArrowUpRight, Check } from "lucide-react"
import { Reveal, RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
import { ICONS } from "@/components/icon-map"
import { SERVICES } from "@/lib/site-data"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export function ServicesGrid({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="relative py-20 sm:py-28" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            eyebrow="Services"
            title="Digital Solutions for Modern Businesses"
            description="End-to-end engineering and growth services that take you from idea to scaled product."
          />
        )}

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <motion.div
                key={s.slug}
                variants={itemFadeUp}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl brand-gradient text-white">
                    <Icon className="size-6" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="size-3.5 shrink-0 text-[var(--brand-success)]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 brand-gradient transition-transform duration-300 group-hover:scale-x-100",
                  )}
                />
              </motion.div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
