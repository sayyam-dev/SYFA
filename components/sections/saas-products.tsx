
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  RevealGroup,
  SectionHeader,
  itemFadeUp,
} from "@/components/motion-primitives";
import { ICONS } from "@/components/icon-map";
import { SAAS_PRODUCTS } from "@/lib/site-data";

export function SaasProducts({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 ${
        detailed ? "bg-white" : "bg-[#F8FAFF]"
      }`}
    >
      {!detailed && (
        <>
          <div
            className="absolute -right-40 top-0 -z-10 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-40 -left-40 -z-10 size-96 rounded-full bg-[#2563EB]/5 blur-3xl"
            aria-hidden="true"
          />
        </>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="SaaS Products"
          title="SaaS solutions designed around your business"
          description="We design and develop scalable software platforms tailored to business needs, workflows, and growth goals."
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAAS_PRODUCTS.map((product) => {
            const Icon = ICONS[product.icon];

            return (
              <motion.article
                key={product.title}
                variants={itemFadeUp}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#081B33]/5"
              >
                {/* Product icon */}
                <div className="flex size-12 items-center justify-center rounded-xl border border-[#2563EB]/10 bg-[#EAF1FF] text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon className="size-6" />
                </div>

                {/* Product information */}
                <h3 className="mt-5 font-heading text-lg font-bold text-[#081B33]">
                  {product.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {product.tagline}
                </p>

                {/* Features */}
                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                        <Check className="size-3 text-emerald-600" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Benefit */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold leading-relaxed text-[#081B33]">
                    {product.benefit}
                  </p>
                </div>

                {/* CTA */}
                <Button
                  asChild
                  variant="outline"
                  size="default"
                  className="mt-5 w-full rounded-xl border-[#2563EB]/20 text-[#2563EB] hover:border-[#2563EB] hover:bg-[#EAF1FF] hover:text-[#1D4ED8]"
                >
                  <Link href="/contact">
                    Request Demo
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.article>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

// "use client"

// import Link from "next/link"
// import { motion } from "motion/react"
// import { ArrowRight, Check } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
// import { ICONS } from "@/components/icon-map"
// import { SAAS_PRODUCTS } from "@/lib/site-data"

// export function SaasProducts({ detailed = false }: { detailed?: boolean }) {
//   return (
//     <section className="relative overflow-hidden py-20 sm:py-28">
//       {!detailed && <div className="absolute inset-0 -z-10 bg-card/40" />}
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           eyebrow="SaaS Products"
//           title="SaaS Products We Build for Clients"
//           description="Battle-tested platforms we design, build, and scale for businesses across industries."
//         />

//         <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {SAAS_PRODUCTS.map((p) => {
//             const Icon = ICONS[p.icon]
//             return (
//               <motion.div
//                 key={p.title}
//                 variants={itemFadeUp}
//                 className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
//               >
//                 <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                   <Icon className="size-6" />
//                 </span>
//                 <h3 className="mt-5 font-heading text-base font-semibold">{p.title}</h3>
//                 <p className="text-sm text-muted-foreground">{p.tagline}</p>

//                 <ul className="mt-4 flex flex-1 flex-col gap-2">
//                   {p.features.map((f) => (
//                     <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
//                       <Check className="size-3.5 shrink-0 text-[var(--brand-success)]" />
//                       {f}
//                     </li>
//                   ))}
//                 </ul>

//                 <p className="mt-4 text-sm font-medium text-foreground">{p.benefit}</p>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   className="mt-4 w-full"
//                   render={
//                     <Link href="/contact">
//                       Request Demo <ArrowRight />
//                     </Link>
//                   }
//                 />
//               </motion.div>
//             )
//           })}
//         </RevealGroup>
//       </div>
//     </section>
//   )
// }
