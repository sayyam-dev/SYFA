import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, SectionHeader, FadeUp } from "@/components/motion-primitives";
import { WhyUs } from "@/components/sections/why-us";
import { CtaSection } from "@/components/sections/cta-section";
import { ICONS } from "@/components/icon-map";
import { SITE, STATS, VALUES } from "@/lib/site-data";
import { Counter } from "@/components/counter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SYFA Digital — a modern software and IT services company helping startups and businesses scale through technology.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SYFA Digital"
        title="A software partner built for the next decade"
        description="We blend senior engineering, thoughtful design, and an agile process to turn ambitious ideas into reliable digital products."
      />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-widest text-primary">
              Our Story
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              From a small team to a trusted digital partner
            </h2>
            <div className="mt-5 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              <p>
                {SITE.name} started with a simple belief: businesses deserve
                software that is fast, reliable, and built to scale. What began
                as a small group of engineers and designers has grown into a
                global remote team delivering full-stack development, AI
                solutions, and SaaS platforms.
              </p>
              <p>
                Today we partner with startups and established companies alike,
                shipping production-grade products that drive measurable growth.
                Our work spans enterprise software, mobile apps, and digital
                growth services across industries.
              </p>
            </div>
          </Reveal>

          <Reveal delay={1} className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-secondary/30 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <FadeUp>
            <div className="h-full rounded-2xl border border-border bg-card p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold">
                Our Mission
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To help businesses transform ideas into digital success by
                delivering reliable, scalable, and innovative software — built
                with craftsmanship and delivered with transparency.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={1}>
            <div className="h-full rounded-2xl border border-border bg-card p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Eye className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold">
                Our Vision
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To become a globally recognized technology partner known for
                engineering excellence, AI-driven innovation, and products that
                create lasting impact for the businesses we serve.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Values"
            title="The principles behind everything we ship"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = ICONS[v.icon];
              return (
                <FadeUp key={v.title} delay={i}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {Icon ? <Icon className="size-5" /> : null}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-semibold">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {v.desc}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:items-center lg:px-8">
          <Reveal className="mx-auto w-full max-w-xs">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/ceo.png"
                alt={`${SITE.ceo}, CEO of ${SITE.name}`}
                fill
                sizes="320px"
                className="object-contain"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={1}>
            <Quote className="size-10 text-primary/40" />

            <blockquote className="mt-4 text-balance font-heading text-2xl font-medium leading-snug sm:text-3xl">
              {`"We don't just write code — we build long-term partnerships. Every product we ship is an opportunity to help a business grow, and we take that responsibility seriously."`}
            </blockquote>

            <div className="mt-6">
              <div className="font-semibold text-foreground">{SITE.ceo}</div>

              <div className="text-sm text-muted-foreground">
                Founder &amp; CEO, {SITE.name}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyUs />
      <CtaSection />
    </>
  );
}
