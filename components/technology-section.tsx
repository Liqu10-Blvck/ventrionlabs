type TechnologySectionProps = {
  eyebrow: string
  title: string
  description: string
  capabilities: Array<{ title: string; description: string }>
  executionEyebrow: string
  executionTitle: string
  executionDescription: string
  signals: Array<{ label: string; detail: string }>
}

export function TechnologySection({
  eyebrow,
  title,
  description,
  capabilities,
  executionEyebrow,
  executionTitle,
  executionDescription,
  signals,
}: TechnologySectionProps) {
  return (
    <section
      id="tecnologia"
      className="border-b border-border bg-secondary/45 px-6 py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="editorial-rule mt-10 grid border-t border-border sm:grid-cols-2">
            {capabilities.map((item, idx) => (
              <div
                key={item.title}
                className={`border-b border-border py-6 ${
                  idx % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6"
                }`}
              >
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="editorial-rule border border-border bg-card p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {executionEyebrow}
            </p>
            <h3 className="mt-3 text-lg font-medium tracking-tight text-foreground">
              {executionTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {executionDescription}
            </p>

            <dl className="mt-6 divide-y divide-border border-t border-border">
              {signals.map((signal) => (
                <div key={signal.label} className="py-4">
                  <dt className="font-mono text-xs font-medium text-foreground">
                    {signal.label}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {signal.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
