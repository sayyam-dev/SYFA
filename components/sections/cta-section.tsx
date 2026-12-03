
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { FadeUp } from "@/components/motion-primitives";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site-data";

export function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <FadeUp className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#2563EB]/20 bg-[#081B33] px-6 py-14 text-center shadow-xl shadow-[#081B33]/10 sm:px-12 sm:py-20 lg:px-20">
        {/* Brand gradient */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-[#081B33] via-[#12366B] to-[#2563EB]"
          aria-hidden="true"
        />

        {/* Decorative elements */}
        <div
          className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-[#06B6D4]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 -z-10 size-80 rounded-full bg-[#2563EB]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-200 uppercase">
            Let's Build Something Great
          </span>

          <h2 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to transform your ideas into digital success?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-blue-100/85 sm:text-lg">
            Book a free consultation with our team and get a tailored roadmap
            for your next project.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 w-full rounded-xl bg-white px-7 font-semibold text-[#081B33] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-cyan-50 sm:w-auto"
            >
              <Link href="/contact">
                Book Free Consultation
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 w-full rounded-xl border-white/30 bg-white/5 px-7 font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/15 hover:text-white sm:w-auto"
            >
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          <p className="mt-7 text-sm text-blue-100/60">
            Transforming Ideas into Digital Success
          </p>
        </div>
      </FadeUp>
    </section>
  );
}

// import Link from "next/link"
// import { ArrowRight } from "lucide-react"
// import { FadeUp } from "@/components/motion-primitives"
// import { Button } from "@/components/ui/button"
// import { SITE } from "@/lib/site-data"

// export function CtaSection() {
//   return (
//     <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
//       <FadeUp className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border p-8 text-center sm:p-16">
//         <div className="absolute inset-0 -z-10 brand-gradient opacity-95" aria-hidden="true" />
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" aria-hidden="true" />
//         <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
//           Ready to transform your ideas into digital success?
//         </h2>
//         <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/80">
//           Book a free consultation with our team and get a tailored roadmap for your next project.
//         </p>
//         <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//           <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
//             <Link href="/contact">
//               Book Free Consultation <ArrowRight className="size-4" />
//             </Link>
//           </Button>
//           <Button
//             asChild
//             size="lg"
//             variant="outline"
//             className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
//           >
//             <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
//               Chat on WhatsApp
//             </a>
//           </Button>
//         </div>
//       </FadeUp>
//     </section>
//   )
// }
