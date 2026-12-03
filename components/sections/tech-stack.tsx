
"use client";

import { motion } from "motion/react";
import {
  RevealGroup,
  SectionHeader,
  itemFadeUp,
} from "@/components/motion-primitives";
import { TECH_GROUPS } from "@/lib/site-data";

export function TechStack() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Technology Stack"
          title="The technologies behind better digital solutions"
          description="We use modern frameworks, programming languages, and development tools to build reliable, scalable digital products."
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <motion.article
              key={group.group}
              variants={itemFadeUp}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#081B33]/5"
            >
              {/* Top accent */}
              <div
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
                <span className="size-2.5 rounded-full bg-[#06B6D4] ring-4 ring-[#06B6D4]/10" />

                <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#081B33]">
                  {group.group}
                </h3>
              </div>

              {/* Technology tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-[#2563EB]/30 hover:bg-[#EAF1FF] hover:text-[#2563EB]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}


// "use client"

// import { motion } from "motion/react"
// import { RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
// import { TECH_GROUPS } from "@/lib/site-data"

// export function TechStack() {
//   return (
//     <section className="py-20 sm:py-28">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           eyebrow="Technologies"
//           title="A modern stack, end to end"
//           description="We work with the tools and languages that power the most reliable products on the web."
//         />

//         <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {TECH_GROUPS.map((group) => (
//             <motion.div
//               key={group.group}
//               variants={itemFadeUp}
//               className="rounded-2xl border border-border bg-card p-6"
//             >
//               <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-primary">
//                 {group.group}
//               </h3>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 {group.items.map((item) => (
//                   <span
//                     key={item}
//                     className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
//                   >
//                     {item}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </RevealGroup>
//       </div>
//     </section>
//   )
// }
