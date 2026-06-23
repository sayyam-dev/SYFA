import { FadeUp } from "@/components/motion-primitives"

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10 bg-secondary/40" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.18),transparent_60%)]" aria-hidden="true" />
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <FadeUp>
          {eyebrow ? (
            <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-primary">
              {eyebrow}
            </span>
          ) : null}
          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </FadeUp>
      </div>
    </section>
  )
}
