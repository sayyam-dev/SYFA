
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  itemFadeUp,
  RevealGroup,
} from "@/components/motion-primitives";
import { cn } from "@/lib/utils";
import { PRICING } from "@/lib/site-data";

type PlanGroup = (typeof PRICING)[keyof typeof PRICING];

export function PricingTable({
  data,
}: {
  data: PlanGroup;
}) {
  return (
    <section aria-label={`${data.title} pricing packages`}>
      <div className="mb-8">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl">
          {data.title} Packages
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          Explore our available packages and choose the option that best
          matches your project requirements.
        </p>
      </div>

      <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.plans.map((plan) => (
          <motion.article
            key={plan.name}
            variants={itemFadeUp}
            className={cn(
              "relative flex h-full flex-col rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-7",
              "hover:-translate-y-1 hover:shadow-xl",
              plan.popular
                ? "border-[#2563EB] shadow-lg shadow-blue-100 ring-1 ring-[#2563EB]/20"
                : "border-slate-200 shadow-sm hover:border-[#2563EB]/40"
            )}
          >
            {/* Popular label */}
            {plan.popular && (
              <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
                Most Popular
              </span>
            )}

            {/* Plan name */}
            <div>
              <h3 className="font-heading text-xl font-bold text-[#081B33]">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-5 flex flex-wrap items-baseline gap-2">
                <span className="font-heading text-3xl font-extrabold tracking-tight text-[#081B33] sm:text-4xl">
                  {plan.price}
                </span>

                {plan.period && (
                  <span className="text-sm text-slate-500">
                    {plan.period}
                  </span>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-slate-100" />

            {/* Features */}
            <ul className="flex flex-1 flex-col gap-4">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-[#0891B2]">
                    <Check
                      className="size-3.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>

                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button
              className={cn(
                "mt-8 w-full font-semibold transition-all",
                plan.popular
                  ? "bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
                  : "border-slate-200 bg-white text-[#081B33] hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#2563EB]"
              )}
              variant={plan.popular ? "default" : "outline"}
              size="lg"
              render={
                <Link href="/contact">
                  {plan.price === "Custom" ? "Get a Quote" : "Get Started"}
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              }
            />
          </motion.article>
        ))}
      </RevealGroup>
    </section>
  );
}


// "use client"

// import Link from "next/link"
// import { motion } from "motion/react"
// import { Check } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { itemFadeUp, RevealGroup } from "@/components/motion-primitives"
// import { cn } from "@/lib/utils"
// import { PRICING } from "@/lib/site-data"

// type PlanGroup = (typeof PRICING)[keyof typeof PRICING]

// export function PricingTable({ data }: { data: PlanGroup }) {
//   return (
//     <div>
//       <h2 className="font-heading text-2xl font-bold tracking-tight">{data.title} Packages</h2>
//       <RevealGroup className="mt-8 grid gap-6 lg:grid-cols-3">
//         {data.plans.map((plan) => (
//           <motion.div
//             key={plan.name}
//             variants={itemFadeUp}
//             className={cn(
//               "relative flex flex-col rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1",
//               plan.popular
//                 ? "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary"
//                 : "border-border hover:border-primary/40",
//             )}
//           >
//             {plan.popular && (
//               <span className="absolute -top-3 left-7 rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">
//                 Most Popular
//               </span>
//             )}
//             <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
//             <div className="mt-3 flex items-baseline gap-1">
//               <span className="font-heading text-4xl font-bold tracking-tight">{plan.price}</span>
//               {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
//             </div>
//             <ul className="mt-6 flex flex-1 flex-col gap-3">
//               {plan.features.map((f) => (
//                 <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
//                   <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-success)]/10 text-[var(--brand-success)]">
//                     <Check className="size-3" />
//                   </span>
//                   {f}
//                 </li>
//               ))}
//             </ul>
//             <Button
//               className={cn("mt-7 w-full", plan.popular && "brand-gradient text-white")}
//               variant={plan.popular ? "default" : "outline"}
//               render={<Link href="/contact">{plan.price === "Custom" ? "Get a Quote" : "Get Started"}</Link>}
//             />
//           </motion.div>
//         ))}
//       </RevealGroup>
//     </div>
//   )
// }
