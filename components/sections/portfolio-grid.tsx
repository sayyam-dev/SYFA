
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import {
  RevealGroup,
  SectionHeader,
  itemFadeUp,
} from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export type Project = {
  title: string;
  category: string;
  image: string;
  large?: boolean;
};

export const PROJECT_IMAGES: Project[] = [
  {
    title: "ERP Solution",
    category: "Enterprise Software",
    image: "/work/erp-dashboard.png",
    large: true,
  },
  {
    title: "AI Customer Support Platform",
    category: "AI Solutions",
    image: "/work/ai-support.png",
  },
  {
    title: "E-Commerce Marketplace",
    category: "Web Platform",
    image: "/work/ecommerce.png",
  },
  {
    title: "Hospital Management System",
    category: "SaaS Product",
    image: "/work/hospital.png",
  },
  {
    title: "Learning Management System",
    category: "EdTech",
    image: "/work/lms.png",
  },
  {
    title: "SaaS CRM",
    category: "SaaS Product",
    image: "/work/crm.png",
    large: true,
  },
  {
    title: "Mobile Banking App",
    category: "FinTech",
    image: "/work/banking.png",
  },
  {
    title: "Real Estate Portal",
    category: "Web Platform",
    image: "/work/realestate.png",
  },
];

export function PortfolioGrid({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      id="portfolio"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            eyebrow="Our Portfolio"
            title="Digital experiences built to make an impact"
            description="Explore a selection of software, web platforms, and digital solutions across different industries."
          />
        )}

        <RevealGroup className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-5 sm:grid-cols-2 sm:auto-rows-[250px] lg:grid-cols-4 lg:auto-rows-[220px] lg:gap-6">
          {PROJECT_IMAGES.map((project) => (
            <motion.article
              key={project.title}
              variants={itemFadeUp}
              className={cn(
                "group relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10",
                project.large
                  ? "sm:col-span-2 sm:row-span-2"
                  : "row-span-1"
              )}
            >
              <Image
                src={project.image || "/placeholder.svg"}
                alt={`${project.title} project preview`}
                fill
                sizes={
                  project.large
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Image overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#081B33]/95 via-[#081B33]/25 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Project details */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl">
                    {project.title}
                  </h3>
                </div>

                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-sm backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#2563EB]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </motion.article>
          ))}
        </RevealGroup>

        {showHeader && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-[#EAF1FF]"
            >
              Explore detailed case studies
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// "use client"

// import Link from "next/link"
// import Image from "next/image"
// import { motion } from "motion/react"
// import { ArrowUpRight } from "lucide-react"
// import { RevealGroup, SectionHeader, itemFadeUp } from "@/components/motion-primitives"
// import { cn } from "@/lib/utils"

// export type Project = {
//   title: string
//   category: string
//   image: string
//   large?: boolean
// }

// export const PROJECT_IMAGES: Project[] = [
//   { title: "ERP Solution", category: "Enterprise Software", image: "/work/erp-dashboard.png", large: true },
//   { title: "AI Customer Support Platform", category: "AI Solutions", image: "/work/ai-support.png" },
//   { title: "E-Commerce Marketplace", category: "Web Platform", image: "/work/ecommerce.png" },
//   { title: "Hospital Management System", category: "SaaS Product", image: "/work/hospital.png" },
//   { title: "Learning Management System", category: "EdTech", image: "/work/lms.png" },
//   { title: "SaaS CRM", category: "SaaS Product", image: "/work/crm.png", large: true },
//   { title: "Mobile Banking App", category: "FinTech", image: "/work/banking.png" },
//   { title: "Real Estate Portal", category: "Web Platform", image: "/work/realestate.png" },
// ]

// export function PortfolioGrid({ showHeader = true }: { showHeader?: boolean }) {
//   return (
//     <section className="py-20 sm:py-28" id="portfolio">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {showHeader && (
//           <SectionHeader
//             eyebrow="Portfolio"
//             title="Work that drives real results"
//             description="A selection of products we've designed and engineered across industries."
//           />
//         )}

//         <RevealGroup className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {PROJECT_IMAGES.map((p) => (
//             <motion.article
//               key={p.title}
//               variants={itemFadeUp}
//               className={cn(
//                 "group relative overflow-hidden rounded-2xl border border-border bg-card",
//                 p.large ? "sm:col-span-2 sm:row-span-2" : "row-span-1",
//               )}
//             >
//               <Image
//                 src={p.image || "/placeholder.svg"}
//                 alt={`${p.title} project mockup`}
//                 fill
//                 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//                 className="object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/90 via-[#020817]/20 to-transparent" />
//               <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
//                 <div>
//                   <p className="text-xs font-medium uppercase tracking-widest text-[#67e8f9]">{p.category}</p>
//                   <h3 className="mt-1 font-heading text-lg font-semibold text-white">{p.title}</h3>
//                 </div>
//                 <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-transform group-hover:scale-110">
//                   <ArrowUpRight className="size-4" />
//                 </span>
//               </div>
//             </motion.article>
//           ))}
//         </RevealGroup>

//         {showHeader && (
//           <div className="mt-12 flex justify-center">
//             <Link
//               href="/case-studies"
//               className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
//             >
//               Explore detailed case studies <ArrowUpRight className="size-4" />
//             </Link>
//           </div>
//         )}
//       </div>
//     </section>
//   )
// }
