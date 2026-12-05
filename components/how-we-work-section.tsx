type HowWeWorkSectionProps = {
  eyebrow: string
  title: string
  description: string
  steps: Array<{ title: string; description: string; output: string }>
}

export function HowWeWorkSection({
  eyebrow,
  title,
  description,
  steps,
}: HowWeWorkSectionProps) {
  return (
    <section id="proceso" className="border-b border-border px-6 py-20 sm:py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base lg:col-span-5">
            {description}
          </p>
        </div>

        <div className="editorial-rule mt-14 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className={`flex flex-col justify-between border-b border-border py-7 lg:border-b-0 ${
                idx > 0 ? "lg:border-l lg:pl-6" : ""
              } ${idx < steps.length - 1 ? "lg:pr-6" : ""} ${
                idx % 2 === 1 ? "sm:border-l sm:pl-6 lg:pl-6" : "sm:pr-6"
              }`}
            >
              <div>
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-border/70 pt-3">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {step.output}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
