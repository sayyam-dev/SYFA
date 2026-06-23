"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
import { ICONS } from "@/components/icon-map"
import { SAAS_PRODUCTS } from "@/lib/site-data"

export function SaasProducts({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {!detailed && <div className="absolute inset-0 -z-10 bg-card/40" />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="SaaS Products"
          title="SaaS Products We Build for Clients"
          description="Battle-tested platforms we design, build, and scale for businesses across industries."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAAS_PRODUCTS.map((p) => {
            const Icon = ICONS[p.icon]
            return (
              <motion.div
                key={p.title}
                variants={itemFadeUp}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-base font-semibold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.tagline}</p>

                <ul className="mt-4 flex flex-1 flex-col gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="size-3.5 shrink-0 text-[var(--brand-success)]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm font-medium text-foreground">{p.benefit}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                  render={
                    <Link href="/contact">
                      Request Demo <ArrowRight />
                    </Link>
                  }
                />
              </motion.div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
