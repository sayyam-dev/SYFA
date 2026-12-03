
import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Quote, Sparkles } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import {
  Reveal,
  SectionHeader,
  FadeUp,
} from "@/components/motion-primitives";
import { WhyUs } from "@/components/sections/why-us";
import { CtaSection } from "@/components/sections/cta-section";
import { ICONS } from "@/components/icon-map";
import { SITE, STATS, VALUES } from "@/lib/site-data";
import { Counter } from "@/components/counter";

export const metadata: Metadata = {
  title: "About Us | SYFA Digital",
  description:
    "Discover SYFA Digital, our story, mission, vision, values, and the people building digital solutions through software development, AI, and technology.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SYFA Digital"
        title="Transforming Ideas into Digital Success"
        description="We bring together software engineering, creative thinking, and modern technology to help businesses build and grow their digital future."
      />

      {/* Company Story */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/15 bg-[#EAF1FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
              <Sparkles className="size-3.5" />
              Our Story
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-balance text-[#081B33] sm:text-4xl">
              Technology built around your business goals
            </h2>

            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-slate-600">
              <p>
                {SITE.name} started with a simple belief: businesses deserve
                software that is reliable, useful, and built to support their
                goals. What began as a small team with a passion for technology
                has developed into a digital solutions company working across
                software development, AI solutions, and SaaS platforms.
              </p>

              <p>
                We work to understand each client's requirements and turn
                ideas into practical digital solutions. Our work spans
                web applications, enterprise software, mobile development,
                automation, and digital growth services.
              </p>

              <p>
                At SYFA Digital, we value clear communication, thoughtful
                engineering, and solutions designed around real business
                needs.
              </p>
            </div>
          </Reveal>

          {/* Company statistics */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-slate-200 bg-[#F8FAFF] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:bg-white hover:shadow-lg sm:p-7"
                >
                  <div className="font-heading text-3xl font-bold tracking-tight text-[#2563EB] sm:text-4xl">
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="relative overflow-hidden border-y border-slate-200 bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <FadeUp>
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl sm:p-10">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-[#EAF1FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                <Target className="size-7" />
              </span>

              <h3 className="mt-6 font-heading text-2xl font-bold text-[#081B33]">
                Our Mission
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                To help businesses transform ideas into digital success by
                delivering reliable, scalable, and innovative software,
                built with care and delivered through transparent
                collaboration.
              </p>
            </article>
          </FadeUp>

          <FadeUp delay={0.15}>
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#06B6D4]/40 hover:shadow-xl sm:p-10">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-[#E6FAFC] text-[#0891B2] transition-colors group-hover:bg-[#0891B2] group-hover:text-white">
                <Eye className="size-7" />
              </span>

              <h3 className="mt-6 font-heading text-2xl font-bold text-[#081B33]">
                Our Vision
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                To become a recognized technology partner known for
                thoughtful engineering, practical innovation, and digital
                products that create lasting value for the businesses we
                serve.
              </p>
            </article>
          </FadeUp>
        </div>
      </section>

      {/* Company Values */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What Guides Us"
            title="The values behind everything we build"
            description="Our principles shape how we work, collaborate, solve problems, and deliver digital solutions."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => {
              const Icon = ICONS[value.icon];

              return (
                <FadeUp key={value.title} delay={index * 0.08}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#081B33]/5">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                      {Icon ? <Icon className="size-5" /> : null}
                    </span>

                    <h3 className="mt-5 font-heading text-lg font-bold text-[#081B33]">
                      {value.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {value.desc}
                    </p>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder and CEO Message */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-[#2563EB]/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:items-center lg:gap-16 lg:px-8">
          {/* Founder image */}
          <Reveal className="mx-auto w-full max-w-xs">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-[#081B33]/10">
              <Image
                src="/ceo.png"
                alt={`${SITE.ceo}, Founder and CEO of ${SITE.name}`}
                fill
                sizes="(max-width: 1024px) 80vw, 320px"
                className="object-cover object-center"
              />

              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#081B33]/20 to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          {/* Founder message */}
          <Reveal delay={0.15}>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/15 bg-[#EAF1FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
              A Message from Our Founder
            </span>

            <Quote className="mt-7 size-10 text-[#2563EB]/30" />

            <blockquote className="mt-4 font-heading text-2xl font-semibold leading-snug text-[#081B33] sm:text-3xl">
              &ldquo;We don't just write code — we build long-term
              partnerships. Every product we create is an opportunity
              to help a business move forward, and we take that
              responsibility seriously.&rdquo;
            </blockquote>

            <div className="mt-7">
              <div className="text-lg font-bold text-[#081B33]">
                {SITE.ceo}
              </div>

              <div className="mt-1 text-sm font-medium text-[#2563EB]">
                Founder &amp; CEO, {SITE.name}
              </div>

              <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose SYFA */}
      <WhyUs />

      {/* Contact CTA */}
      <CtaSection />
    </>
  );
}



// import type { Metadata } from "next";
// import Image from "next/image";
// import { Target, Eye, Quote } from "lucide-react";
// import { PageHero } from "@/components/page-hero";
// import { Reveal, SectionHeader, FadeUp } from "@/components/motion-primitives";
// import { WhyUs } from "@/components/sections/why-us";
// import { CtaSection } from "@/components/sections/cta-section";
// import { ICONS } from "@/components/icon-map";
// import { SITE, STATS, VALUES } from "@/lib/site-data";
// import { Counter } from "@/components/counter";

// export const metadata: Metadata = {
//   title: "About Us",
//   description:
//     "Learn about SYFA Digital — a modern software and IT services company helping startups and businesses scale through technology.",
// };

// export default function AboutPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="About SYFA Digital"
//         title="A software partner built for the next decade"
//         description="We blend senior engineering, thoughtful design, and an agile process to turn ambitious ideas into reliable digital products."
//       />

//       {/* Story */}
//       <section className="py-20 sm:py-28">
//         <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
//           <Reveal>
//             <span className="text-xs font-medium uppercase tracking-widest text-primary">
//               Our Story
//             </span>
//             <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
//               From a small team to a trusted digital partner
//             </h2>
//             <div className="mt-5 space-y-4 text-pretty leading-relaxed text-muted-foreground">
//               <p>
//                 {SITE.name} started with a simple belief: businesses deserve
//                 software that is fast, reliable, and built to scale. What began
//                 as a small group of engineers and designers has grown into a
//                 global remote team delivering full-stack development, AI
//                 solutions, and SaaS platforms.
//               </p>
//               <p>
//                 Today we partner with startups and established companies alike,
//                 shipping production-grade products that drive measurable growth.
//                 Our work spans enterprise software, mobile apps, and digital
//                 growth services across industries.
//               </p>
//             </div>
//           </Reveal>

//           <Reveal delay={1} className="grid grid-cols-2 gap-4">
//             {STATS.map((s) => (
//               <div
//                 key={s.label}
//                 className="rounded-2xl border border-border bg-card p-6 text-center"
//               >
//                 <div className="font-heading text-3xl font-bold text-primary sm:text-4xl">
//                   <Counter value={s.value} suffix={s.suffix} />
//                 </div>
//                 <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
//               </div>
//             ))}
//           </Reveal>
//         </div>
//       </section>

//       {/* Mission & Vision */}
//       <section className="border-y border-border bg-secondary/30 py-20 sm:py-28">
//         <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
//           <FadeUp>
//             <div className="h-full rounded-2xl border border-border bg-card p-8">
//               <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                 <Target className="size-6" />
//               </span>
//               <h3 className="mt-5 font-heading text-2xl font-bold">
//                 Our Mission
//               </h3>
//               <p className="mt-3 leading-relaxed text-muted-foreground">
//                 To help businesses transform ideas into digital success by
//                 delivering reliable, scalable, and innovative software — built
//                 with craftsmanship and delivered with transparency.
//               </p>
//             </div>
//           </FadeUp>
//           <FadeUp delay={1}>
//             <div className="h-full rounded-2xl border border-border bg-card p-8">
//               <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
//                 <Eye className="size-6" />
//               </span>
//               <h3 className="mt-5 font-heading text-2xl font-bold">
//                 Our Vision
//               </h3>
//               <p className="mt-3 leading-relaxed text-muted-foreground">
//                 To become a globally recognized technology partner known for
//                 engineering excellence, AI-driven innovation, and products that
//                 create lasting impact for the businesses we serve.
//               </p>
//             </div>
//           </FadeUp>
//         </div>
//       </section>

//       {/* Values */}
//       <section className="py-20 sm:py-28">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeader
//             eyebrow="Our Values"
//             title="The principles behind everything we ship"
//           />
//           <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {VALUES.map((v, i) => {
//               const Icon = ICONS[v.icon];
//               return (
//                 <FadeUp key={v.title} delay={i}>
//                   <div className="h-full rounded-2xl border border-border bg-card p-6">
//                     <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                       {Icon ? <Icon className="size-5" /> : null}
//                     </span>
//                     <h3 className="mt-4 font-heading text-lg font-semibold">
//                       {v.title}
//                     </h3>
//                     <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
//                       {v.desc}
//                     </p>
//                   </div>
//                 </FadeUp>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* CEO Message */}
//       <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
//         <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:items-center lg:px-8">
//           <Reveal className="mx-auto w-full max-w-xs">
//             <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
//               <Image
//                 src="/ceo.png"
//                 alt={`${SITE.ceo}, CEO of ${SITE.name}`}
//                 fill
//                 sizes="320px"
//                 className="object-contain"
//                 priority
//               />
//             </div>
//           </Reveal>

//           <Reveal delay={1}>
//             <Quote className="size-10 text-primary/40" />

//             <blockquote className="mt-4 text-balance font-heading text-2xl font-medium leading-snug sm:text-3xl">
//               {`"We don't just write code — we build long-term partnerships. Every product we ship is an opportunity to help a business grow, and we take that responsibility seriously."`}
//             </blockquote>

//             <div className="mt-6">
//               <div className="font-semibold text-foreground">{SITE.ceo}</div>

//               <div className="text-sm text-muted-foreground">
//                 Founder &amp; CEO, {SITE.name}
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       <WhyUs />
//       <CtaSection />
//     </>
//   );
// }
