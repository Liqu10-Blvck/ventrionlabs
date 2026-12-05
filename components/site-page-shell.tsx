import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

type SitePageShellProps = {
  eyebrow: string
  title: string
  description: string
  sections: Array<{
    title: string
    content: string[]
  }>
}

export function SitePageShell({
  eyebrow,
  title,
  description,
  sections,
}: SitePageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="px-6 pb-24 pt-16 sm:pt-20 md:pt-24">
        <div className="mx-auto max-w-4xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>

          <div className="editorial-rule mt-14 divide-y divide-border border-y border-border">
            {sections.map((section) => (
              <section key={section.title} className="grid gap-4 py-10">
                <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                  {section.title}
                </h2>
                <div className="grid gap-4">
                  {section.content.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12">
            <div className="max-w-2xl">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Si quieres conversar sobre un sistema interno, una automatización o un producto para tu operación, podemos ayudarte a definir el siguiente paso con claridad.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/es-cl#contacto"
                  className="inline-flex items-center justify-center rounded-sm bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                >
                  Hablar con Ventrion Lab
                </Link>
                <Link
                  href="/es-cl"
                  className="inline-flex items-center justify-center rounded-sm border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  Volver al inicio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
