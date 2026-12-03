
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Counter } from "@/components/counter";
import { STATS } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/hero-bg.png)" }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white" />

        <div className="absolute inset-0 grid-pattern opacity-[0.18]" />

        <div className="absolute -right-40 top-10 size-[420px] rounded-full bg-[#06B6D4]/10 blur-[120px]" />

        <div className="absolute -left-40 bottom-0 size-[420px] rounded-full bg-[#2563EB]/10 blur-[120px]" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-32 text-center sm:px-6 sm:pb-24 md:pt-40 lg:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/15 bg-[#EAF1FF]/80 px-4 py-2 text-sm font-medium text-[#1E40AF] shadow-sm backdrop-blur"
        >
          <Sparkles className="size-4 text-[#06B6D4]" />
          AI &amp; Software Innovation Studio
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-7 max-w-5xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-[#081B33] text-balance sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Building Future-Ready Digital Solutions with{" "}
          <span className="brand-gradient-text">
            AI &amp; Software Innovation
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 max-w-3xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg"
        >
          From AI automation and SaaS platforms to enterprise software, web
          applications, mobile solutions, and digital marketing, SYFA Digital
          helps businesses grow through technology.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="brand-gradient h-12 w-full rounded-xl px-7 text-base font-semibold text-white shadow-lg shadow-[#2563EB]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#2563EB]/25 sm:w-auto"
          >
            <Link href="/contact">
              Start Your Project
              <ArrowRight className="size-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 w-full rounded-xl border-slate-200 bg-white px-7 text-base font-semibold text-[#081B33] transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[#EAF1FF] hover:text-[#2563EB] sm:w-auto"
          >
            <Link href="/portfolio">
              Explore Our Work
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-lg shadow-slate-900/5 md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-2 bg-white px-4 py-7 transition-colors hover:bg-[#F8FAFF] sm:py-8"
            >
              <span className="font-heading text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>

              <span className="text-center text-xs font-medium text-slate-500 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
// "use client"

// import Link from "next/link"
// import { motion } from "motion/react"
// import { ArrowRight, Play, Sparkles } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Counter } from "@/components/counter"
// import { STATS } from "@/lib/site-data"

// export function Hero() {
//   return (
//     <section className="relative isolate overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 -z-10">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: "url(/hero-bg.png)" }}
//           aria-hidden="true"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
//         <div className="absolute inset-0 grid-pattern opacity-[0.35]" />
//       </div>

//       <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-32 text-center sm:px-6 md:pt-40 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
//         >
//           <Sparkles className="size-3.5 text-primary" />
//           AI &amp; Software Innovation Studio
//         </motion.div>

//         <motion.h1
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.05 }}
//           className="mt-6 max-w-4xl font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl"
//         >
//           Building Future-Ready Digital Solutions with{" "}
//           <span className="brand-gradient-text">AI &amp; Software Innovation</span>
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.15 }}
//           className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
//         >
//           From AI automation and SaaS platforms to enterprise software, web apps, mobile applications,
//           and digital marketing, SYFA Digital helps businesses scale through technology.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.25 }}
//           className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
//         >
//           <Button
//             size="lg"
//             className="brand-gradient h-12 px-6 text-base text-white"
//             render={
//               <Link href="/contact">
//                 Start Your Project <ArrowRight />
//               </Link>
//             }
//           />
//           <Button
//             variant="outline"
//             size="lg"
//             className="h-12 px-6 text-base"
//             render={
//               <Link href="/portfolio">
//                 <Play /> Watch Showreel
//               </Link>
//             }
//           />
//         </motion.div>

//         {/* Stats */}
//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.35 }}
//           className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4"
//         >
//           {STATS.map((s) => (
//             <div key={s.label} className="flex flex-col items-center gap-1 bg-card/70 px-4 py-6 backdrop-blur">
//               <span className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
//                 <Counter value={s.value} suffix={s.suffix} />
//               </span>
//               <span className="text-xs text-muted-foreground sm:text-sm">{s.label}</span>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   )
// }
