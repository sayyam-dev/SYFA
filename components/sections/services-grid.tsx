
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

import {
  RevealGroup,
  SectionHeader,
  itemFadeUp,
} from "@/components/motion-primitives";
import { ICONS } from "@/components/icon-map";
import { SERVICES } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function ServicesGrid({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      id="services"
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -right-40 top-0 -z-10 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-96 rounded-full bg-[#2563EB]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            eyebrow="Our Services"
            title="Digital solutions for modern businesses"
            description="From web development and AI solutions to automation and digital growth, we help businesses turn ideas into practical technology."
          />
        )}

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];

            return (
              <motion.article
                key={service.slug}
                variants={itemFadeUp}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#081B33]/5"
              >
                {/* Service icon and arrow */}
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-6" />
                  </span>

                  <ArrowUpRight className="size-5 text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2563EB]" />
                </div>

                {/* Service information */}
                <h3 className="mt-5 font-heading text-lg font-bold text-[#081B33]">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                {/* Features */}
                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-500"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                        <Check className="size-3 text-emerald-600" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Service detail link */}
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Explore Service
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>

                {/* Bottom accent */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-transform duration-300 group-hover:scale-x-100"
                  )}
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}


// "use client"

// import { ArrowUpRight, Check } from "lucide-react"
// import { Reveal, RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
// import { ICONS } from "@/components/icon-map"
// import { SERVICES } from "@/lib/site-data"
// import { motion } from "motion/react"
// import { cn } from "@/lib/utils"

// export function ServicesGrid({ showHeader = true }: { showHeader?: boolean }) {
//   return (
//     <section className="relative py-20 sm:py-28" id="services">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {showHeader && (
//           <SectionHeader
//             eyebrow="Services"
//             title="Digital Solutions for Modern Businesses"
//             description="End-to-end engineering and growth services that take you from idea to scaled product."
//           />
//         )}

//         <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {SERVICES.map((s) => {
//             const Icon = ICONS[s.icon]
//             return (
//               <motion.div
//                 key={s.slug}
//                 variants={itemFadeUp}
//                 className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="flex size-12 items-center justify-center rounded-xl brand-gradient text-white">
//                     <Icon className="size-6" />
//                   </span>
//                   <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
//                 </div>
//                 <h3 className="mt-5 font-heading text-lg font-semibold">{s.title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
//                 <ul className="mt-4 flex flex-col gap-2">
//                   {s.features.map((f) => (
//                     <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
//                       <Check className="size-3.5 shrink-0 text-[var(--brand-success)]" />
//                       {f}
//                     </li>
//                   ))}
//                 </ul>
//                 <div
//                   className={cn(
//                     "pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 brand-gradient transition-transform duration-300 group-hover:scale-x-100",
//                   )}
//                 />
//               </motion.div>
//             )
//           })}
//         </RevealGroup>
//       </div>
//     </section>
//   )
// }
