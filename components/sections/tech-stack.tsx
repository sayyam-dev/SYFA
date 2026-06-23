"use client"

import { motion } from "motion/react"
import { RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
import { TECH_GROUPS } from "@/lib/site-data"

export function TechStack() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technologies"
          title="A modern stack, end to end"
          description="We work with the tools and languages that power the most reliable products on the web."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <motion.div
              key={group.group}
              variants={itemFadeUp}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-primary">
                {group.group}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
