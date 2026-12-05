type ProblemsSectionProps = {
  eyebrow: string
  title: string
  description: string
  items: Array<{ title: string; description: string }>
}

export function ProblemsSection({
  eyebrow,
  title,
  description,
  items,
}: ProblemsSectionProps) {
  return (
    <section
      id="problema"
      className="border-b border-border bg-secondary/45 px-6 py-20 sm:py-24 md:py-28"
    >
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

        <div className="editorial-rule mt-12 grid border-t border-border sm:grid-cols-2">
          {items.map((problem, idx) => (
            <article
              key={problem.title}
              className={`border-b border-border py-7 ${
                idx % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"
              }`}
            >
              <h3 className="text-base font-medium tracking-tight text-foreground sm:text-lg">
                {problem.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
