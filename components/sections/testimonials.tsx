
"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useReducedMotion } from "motion/react";

import {
  SectionHeader,
  FadeUp,
} from "@/components/motion-primitives";
import { TESTIMONIALS } from "@/lib/site-data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const count = TESTIMONIALS.length;

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReducedMotion]);

  if (count === 0) return null;

  const active = TESTIMONIALS[index];

  const previous = () => {
    setIndex((current) => (current - 1 + count) % count);
    setIsPaused(true);
  };

  const next = () => {
    setIndex((current) => (current + 1) % count);
    setIsPaused(true);
  };

  const selectTestimonial = (newIndex: number) => {
    setIndex(newIndex);
    setIsPaused(true);
  };

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="What our clients say"
          description="Feedback and experiences shared by people who have worked with SYFA Digital."
        />

        <FadeUp className="relative mt-12">
          <div
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-12"
            aria-live="polite"
            aria-atomic="true"
          >
            {/* Quote decoration */}
            <div
              className="absolute right-6 top-6 text-[#2563EB]/10 sm:right-10 sm:top-10"
              aria-hidden="true"
            >
              <Quote className="size-16 sm:size-20" />
            </div>

            {/* Rating */}
            <div
              className="relative mb-7 flex justify-center gap-1"
              aria-label={`${active.rating} out of 5 stars`}
            >
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="size-5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Testimonial */}
            <blockquote>
              <p className="relative text-balance text-lg font-medium leading-relaxed text-[#081B33] sm:text-xl lg:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </p>
            </blockquote>

            {/* Client information */}
            <div className="mt-9 flex items-center justify-center gap-4">
              <div
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-lg font-bold text-white shadow-md"
                aria-hidden="true"
              >
                {active.name.charAt(0)}
              </div>

              <div className="text-left">
                <p className="font-bold text-[#081B33]">
                  {active.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-500">
                  {active.role}
                </p>
              </div>
            </div>
          </div>

          {/* Carousel controls */}
          {count > 1 && (
            <div className="mt-8 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous testimonial"
                className="flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-[#2563EB] hover:bg-[#EAF1FF] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <ChevronLeft className="size-5" />
              </button>

              <div
                className="flex items-center gap-2"
                aria-label="Choose testimonial"
              >
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => selectTestimonial(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
                      i === index
                        ? "w-7 bg-[#2563EB]"
                        : "w-2 bg-slate-300 hover:bg-[#06B6D4]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-[#2563EB] hover:bg-[#EAF1FF] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}



// "use client"

// import { useState, useEffect } from "react"
// import { Star, ChevronLeft, ChevronRight } from "lucide-react"
// import { SectionHeader, FadeUp } from "@/components/motion-primitives"
// import { TESTIMONIALS } from "@/lib/site-data"

// export function Testimonials() {
//   const [index, setIndex] = useState(0)
//   const count = TESTIMONIALS.length

//   useEffect(() => {
//     const t = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
//     return () => clearInterval(t)
//   }, [count])

//   const active = TESTIMONIALS[index]

//   return (
//     <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
//       <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           eyebrow="Testimonials"
//           title="Trusted by founders and teams"
//           description="Real results from businesses we've helped scale through technology."
//         />
//         <FadeUp className="relative mt-12">
//           <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
//             <div className="mb-5 flex justify-center gap-1">
//               {Array.from({ length: active.rating }).map((_, i) => (
//                 <Star key={i} className="size-5 fill-accen text-yellow-400 text-accent" />
//               ))}
//             </div>
//             <p className="text-balance text-lg leading-relaxed text-foreground sm:text-xl">
//               {`"${active.quote}"`}
//             </p>
//             <div className="mt-8 flex items-center justify-center gap-4">
//               <div className="flex size-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
//                 {active.name.charAt(0)}
//               </div>
//               <div className="text-left">
//                 <div className="font-semibold text-foreground">{active.name}</div>
//                 <div className="text-sm text-muted-foreground">{active.role}</div>
//               </div>
//             </div>
//           </div>

//           <div className="mt-8 flex items-center justify-center gap-4">
//             <button
//               onClick={() => setIndex((i) => (i - 1 + count) % count)}
//               aria-label="Previous testimonial"
//               className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
//             >
//               <ChevronLeft className="size-5" />
//             </button>
//             <div className="flex gap-2">
//               {TESTIMONIALS.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setIndex(i)}
//                   aria-label={`Go to testimonial ${i + 1}`}
//                   className={`h-2 rounded-full transition-all ${
//                     i === index ? "w-6 bg-primary" : "w-2 bg-border"
//                   }`}
//                 />
//               ))}
//             </div>
//             <button
//               onClick={() => setIndex((i) => (i + 1) % count)}
//               aria-label="Next testimonial"
//               className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
//             >
//               <ChevronRight className="size-5" />
//             </button>
//           </div>
//         </FadeUp>
//       </div>
//     </section>
//   )
// }
