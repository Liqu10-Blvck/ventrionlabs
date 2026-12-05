import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

type HeroSectionProps = {
  eyebrow: string
  title: string
  description: string
  primaryCta: string
  secondaryCta: string
  specs: Array<{ label: string; value: string }>
}

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  specs,
}: HeroSectionProps) {
  return (
    <section className="border-b border-border px-6 pb-16 pt-16 sm:pb-24 sm:pt-24 md:pb-28 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>

        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
          {title}
        </h1>

        <p className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button size="lg" className="rounded-sm px-7" asChild>
            <Link href="#contacto">
              {primaryCta}
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-sm border-border bg-transparent px-7 text-foreground hover:bg-secondary"
            asChild
          >
            <Link href="#soluciones">{secondaryCta}</Link>
          </Button>
        </div>

        <dl className="editorial-rule mt-16 grid border-t border-border sm:grid-cols-3">
          {specs.map((spec, index) => (
            <div
              key={spec.label}
              className={`py-6 ${
                index > 0
                  ? "border-t border-border sm:border-l sm:border-t-0 sm:pl-6"
                  : ""
              } ${index < specs.length - 1 ? "sm:pr-6" : ""}`}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {spec.label}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
