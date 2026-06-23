"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { itemFadeUp, RevealGroup } from "@/components/motion-primitives"
import { cn } from "@/lib/utils"
import { PRICING } from "@/lib/site-data"

type PlanGroup = (typeof PRICING)[keyof typeof PRICING]

export function PricingTable({ data }: { data: PlanGroup }) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold tracking-tight">{data.title} Packages</h2>
      <RevealGroup className="mt-8 grid gap-6 lg:grid-cols-3">
        {data.plans.map((plan) => (
          <motion.div
            key={plan.name}
            variants={itemFadeUp}
            className={cn(
              "relative flex flex-col rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1",
              plan.popular
                ? "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary"
                : "border-border hover:border-primary/40",
            )}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-7 rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </span>
            )}
            <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-heading text-4xl font-bold tracking-tight">{plan.price}</span>
              {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
            </div>
            <ul className="mt-6 flex flex-1 flex-col gap-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-success)]/10 text-[var(--brand-success)]">
                    <Check className="size-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className={cn("mt-7 w-full", plan.popular && "brand-gradient text-white")}
              variant={plan.popular ? "default" : "outline"}
              render={<Link href="/contact">{plan.price === "Custom" ? "Get a Quote" : "Get Started"}</Link>}
            />
          </motion.div>
        ))}
      </RevealGroup>
    </div>
  )
}
