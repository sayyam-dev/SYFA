import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeUp } from "@/components/motion-primitives"
import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site-data"

export function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <FadeUp className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border p-8 text-center sm:p-16">
        <div className="absolute inset-0 -z-10 brand-gradient opacity-95" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" aria-hidden="true" />
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to transform your ideas into digital success?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/80">
          Book a free consultation with our team and get a tailored roadmap for your next project.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link href="/contact">
              Book Free Consultation <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </FadeUp>
    </section>
  )
}
