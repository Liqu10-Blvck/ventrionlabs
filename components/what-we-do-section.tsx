type WhatWeDoSectionProps = {
  eyebrow: string
  title: string
  description: string
  items: Array<{ title: string; description: string; scope: string }>
}

export function WhatWeDoSection({
  eyebrow,
  title,
  description,
  items,
}: WhatWeDoSectionProps) {
  return (
    <section id="soluciones" className="border-b border-border px-6 py-20 sm:py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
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
        </div>

        <div className="lg:col-span-7">
          <ul className="editorial-rule divide-y divide-border border-y border-border">
            {items.map((service) => (
              <li key={service.title} className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {service.scope}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
