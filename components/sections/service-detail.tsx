
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  Zap,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site-data";
import {
  SERVICE_DETAILS,
  SERVICE_PROCESS,
  type ServiceDetail,
} from "@/lib/service-details";

const iconMap: Record<string, LucideIcon> = {
  "ai-solutions": Sparkles,
  "web-development": Code2,
  "mobile-development": Globe2,
  "saas-development": Layers3,
  "backend-development": Cpu,
  "seo-marketing": Target,
  "fiverr-seo": Zap,
  "cyber-security": ShieldCheck,
  "erp-development": Workflow,
};

type Props = {
  slug: string;
  service: ServiceDetail;
};

export function ServiceDetailPage({ slug, service }: Props) {
  const Icon = iconMap[slug] ?? Sparkles;

  const relatedServices = service.related.flatMap((relatedSlug) => {
    const relatedService = SERVICE_DETAILS[relatedSlug];

    return relatedService
      ? [{ slug: relatedSlug, ...relatedService }]
      : [];
  });

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate border-b border-slate-100 bg-gradient-to-br from-white via-blue-50/60 to-cyan-50/50">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-200/30 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#0f172a_1px,transparent_1px),linear-gradient(90deg,#0f172a_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
              <Link href="/" className="transition hover:text-blue-700">
                Home
              </Link>
              <ChevronRight size={15} />
              <Link href="/services" className="transition hover:text-blue-700">
                Services
              </Link>
              <ChevronRight size={15} />
              <span className="text-blue-700">{service.shortTitle}</span>
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              {service.eyebrow}
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#081B33] sm:text-5xl lg:text-6xl">
              {service.title}
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Built around your business.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              {service.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[#081B33] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/15 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Discuss Your Project
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-[#081B33] transition hover:border-blue-300 hover:bg-blue-50"
              >
                <MessageCircle size={18} className="text-green-600" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-600" />
                Business-focused approach
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-600" />
                Tailored solutions
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-200/60 to-cyan-200/60 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-7 shadow-2xl shadow-blue-950/10 sm:p-9">
              <div className="flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#081B33] to-blue-700 text-white shadow-lg shadow-blue-900/20">
                  <Icon size={32} strokeWidth={1.7} />
                </div>

                <span className="rounded-full border border-cyan-100 bg-cyan-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700">
                  SYFA Digital
                </span>
              </div>

              <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                What we help you achieve
              </p>

              <h2 className="mt-3 text-2xl font-bold leading-snug text-[#081B33]">
                Technology that works for your goals.
              </h2>

              <div className="mt-7 space-y-4">
                {service.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                      <Check size={14} strokeWidth={3} />
                    </span>

                    <span className="text-sm leading-6 text-slate-600">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-gradient-to-r from-[#081B33] to-blue-800 p-5 text-white">
                <p className="text-sm font-semibold">
                  Have a project in mind?
                </p>

                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white"
                >
                  Let&apos;s talk about it <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-blue-100 bg-white px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#081B33]">
                    Built with care
                  </p>
                  <p className="text-xs text-slate-500">
                    Quality-focused delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              About this service
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#081B33] sm:text-4xl">
              Practical solutions.
              <span className="block text-blue-600">
                Meaningful outcomes.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-600">
              {service.intro}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-blue-600"
                    size={19}
                  />

                  <span className="text-sm font-medium leading-6 text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-[#F6F9FE] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
              What we can build for you
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore the key areas we can help with, based on your project
              scope and business requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.capabilities.map((capability, index) => (
              <article
                key={capability.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  {index === 0 && <Layers3 size={23} />}
                  {index === 1 && <Code2 size={23} />}
                  {index === 2 && <Workflow size={23} />}
                  {index === 3 && <Cpu size={23} />}
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#081B33]">
                  {capability.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {capability.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Technology stack
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
              The right tools for the right solution.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We select technologies according to your product requirements,
              integrations and long-term maintenance needs.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-blue-950/[0.04] sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Code2 size={22} />
              </div>

              <div>
                <p className="font-bold text-[#081B33]">
                  Technologies we work with
                </p>

                <p className="text-sm text-slate-500">
                  Selected for your project
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {service.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-slate-100 bg-gradient-to-br from-blue-50/70 via-white to-cyan-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              How we work
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
              A clear path from idea to delivery
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              A collaborative process that keeps requirements, priorities and
              progress clear.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PROCESS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white bg-white/90 p-7 shadow-sm"
              >
                <span className="text-4xl font-black tracking-tight text-blue-100">
                  {step.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-[#081B33]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      {relatedServices.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Explore more
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                Related services
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition hover:gap-3"
            >
              View all services <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {relatedServices.map((related) => {
              const RelatedIcon = iconMap[related.slug] ?? Sparkles;

              return (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                    <RelatedIcon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#081B33]">
                      {related.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {related.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                      Explore service <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-[#081B33] py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-200">
            <Sparkles size={15} />
            Let&apos;s build something meaningful
          </span>

          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Ready to move your
            <span className="block text-cyan-300">
              business forward?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Tell us about your goals and requirements. Let&apos;s discuss how
            SYFA Digital can help bring your next project to life.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#081B33] transition hover:-translate-y-0.5 hover:bg-cyan-50"
            >
              Start a Project <ArrowUpRight size={18} />
            </Link>

            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-cyan-300 hover:bg-white/10"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          <p className="mt-7 text-sm text-slate-400">
            {SITE.email} <span className="mx-2">·</span> {SITE.phone}
          </p>
        </div>
      </section>
    </main>
  );
}
