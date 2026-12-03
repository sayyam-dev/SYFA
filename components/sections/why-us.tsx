
"use client";

import { motion } from "motion/react";

import {
  RevealGroup,
  SectionHeader,
  itemFadeUp,
} from "@/components/motion-primitives";
import { ICONS } from "@/components/icon-map";
import { WHY_US } from "@/lib/site-data";

export function WhyUs() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-0 -z-10 size-96 rounded-full bg-[#2563EB]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Section introduction */}
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="Why SYFA Digital"
              title="A technology partner focused on your success"
              description="We bring together software development, modern technology, and collaborative problem-solving to create digital solutions that support business growth."
            />

            <div className="mt-7 flex items-center gap-3">
              <span className="h-1 w-12 rounded-full bg-[#2563EB]" />
              <span className="h-1 w-6 rounded-full bg-[#06B6D4]" />
            </div>
          </div>

          {/* Reasons grid */}
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_US.map((item) => {
              const Icon = ICONS[item.icon];

              return (
                <motion.article
                  key={item.title}
                  variants={itemFadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#081B33]/5"
                >
                  {/* Icon */}
                  <div className="flex size-12 items-center justify-center rounded-xl border border-[#2563EB]/10 bg-[#EAF1FF] text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="size-5" />
                  </div>

                  {/* Content */}
                  <h3 className="mt-5 font-heading text-base font-bold text-[#081B33]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>

                  {/* Hover accent */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </motion.article>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

// "use client"



// import { motion } from "motion/react"
// import { Reveal, RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
// import { ICONS } from "@/components/icon-map"
// import { WHY_US } from "@/lib/site-data"

// export function WhyUs() {
//   return (
//     <section className="relative overflow-hidden py-20 sm:py-28">
//       <div className="absolute inset-0 -z-10 bg-card/40" />
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
//           <div className="lg:col-span-5">
//             <SectionHeader
//               align="left"
//               eyebrow="Why SYFA Digital"
//               title="Engineering partners you can trust"
//               description="We combine senior talent, modern technology, and an agile process to ship products that perform and scale."
//             />
//           </div>

//           <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
//             {WHY_US.map((item) => {
//               const Icon = ICONS[item.icon]
//               return (
//                 <motion.div
//                   key={item.title}
//                   variants={itemFadeUp}
//                   className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
//                 >
//                   <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                     <Icon className="size-5" />
//                   </span>
//                   <h3 className="font-heading text-base font-semibold">{item.title}</h3>
//                   <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
//                 </motion.div>
//               )
//             })}
//           </RevealGroup>
//         </div>
//       </div>
//     </section>
//   )
// }
