type TrustSectionProps = {
  eyebrow: string
  title: string
  description: string
  items: Array<{ title: string; description: string }>
}

export function TrustSection({
  eyebrow,
  title,
  description,
  items,
}: TrustSectionProps) {
  return (
    <section id="why-ventrion" className="px-6 py-20 sm:py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="editorial-rule divide-y divide-border border-y border-border">
            {items.map((signal) => (
              <div key={signal.title} className="py-6">
                <dt className="text-base font-medium tracking-tight text-foreground">
                  {signal.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {signal.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
