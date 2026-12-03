
import { FadeUp } from "@/components/motion-primitives";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-slate-200 bg-white"
      aria-labelledby="page-hero-title"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50/80 via-white to-white"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div
        className="absolute -right-24 top-10 -z-10 size-64 rounded-full bg-[#06B6D4]/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="absolute -left-24 bottom-0 -z-10 size-64 rounded-full bg-[#2563EB]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <FadeUp>
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#2563EB] sm:text-sm">
              <span
                className="size-2 rounded-full bg-[#06B6D4]"
                aria-hidden="true"
              />
              {eyebrow}
            </span>
          )}

          <h1
            id="page-hero-title"
            className="mx-auto mt-6 max-w-4xl text-balance font-heading text-4xl font-extrabold leading-tight tracking-tight text-[#081B33] sm:text-5xl md:text-6xl"
          >
            {title}
          </h1>

          {description && (
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">
              {description}
            </p>
          )}

          {/* Brand accent */}
          <div
            className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
            aria-hidden="true"
          />
        </FadeUp>
      </div>
    </section>
  );
}



// import { FadeUp } from "@/components/motion-primitives"

// export function PageHero({
//   eyebrow,
//   title,
//   description,
// }: {
//   eyebrow?: string
//   title: string
//   description?: string
// }) {
//   return (
//     <section className="relative overflow-hidden border-b border-border">
//       <div className="absolute inset-0 -z-10 bg-secondary/40" aria-hidden="true" />
//       <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.18),transparent_60%)]" aria-hidden="true" />
//       <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
//         <FadeUp>
//           {eyebrow ? (
//             <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-primary">
//               {eyebrow}
//             </span>
//           ) : null}
//           <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
//             {title}
//           </h1>
//           {description ? (
//             <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
//               {description}
//             </p>
//           ) : null}
//         </FadeUp>
//       </div>
//     </section>
//   )
// }
