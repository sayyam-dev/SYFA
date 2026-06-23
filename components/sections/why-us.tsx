"use client"

import { motion } from "motion/react"
import { Reveal, RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
import { ICONS } from "@/components/icon-map"
import { WHY_US } from "@/lib/site-data"

export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-card/40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="Why SYFA Digital"
              title="Engineering partners you can trust"
              description="We combine senior talent, modern technology, and an agile process to ship products that perform and scale."
            />
          </div>

          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_US.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <motion.div
                  key={item.title}
                  variants={itemFadeUp}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading text-base font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </motion.div>
              )
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
