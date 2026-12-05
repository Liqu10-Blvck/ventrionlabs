import Link from "next/link"
import { VentrionMark } from "@/components/ventrion-logo"
import type { Locale } from "@/lib/i18n"

type FooterCopy = {
  company: string
  sections: string
  legal: string
  about: string
  philosophy: string
  useCases: string
  build: string
  problem: string
  process: string
  technology: string
  privacy: string
  terms: string
  legalNotice: string
  description: string
  rights: string
}

const defaultFooterCopy: FooterCopy = {
  company: "Estudio",
  sections: "Índice",
  legal: "Legal",
  about: "Nosotros",
  philosophy: "Filosofía",
  useCases: "Casos de uso",
  build: "Capacidades",
  problem: "Diagnóstico",
  process: "Proceso",
  technology: "Ingeniería",
  privacy: "Privacidad",
  terms: "Términos",
  legalNotice: "Aviso legal",
  description:
    "Estudio de ingeniería en Santiago de Chile: aplicaciones web y móviles, arquitectura de software y ordenamiento de procesos.",
  rights: "© 2026 Ventrion Lab. Todos los derechos reservados.",
}

export function Footer({
  locale = "es-cl",
  copy = defaultFooterCopy,
}: Partial<{ locale: Locale; copy: FooterCopy }>) {
  const homePrefix = `/${locale}`

  const footerSections = [
    {
      title: copy.company,
      links: [
        { label: copy.about, href: "/nosotros" },
        { label: copy.philosophy, href: "/filosofia" },
        { label: copy.useCases, href: "/casos-de-uso" },
      ],
    },
    {
      title: copy.sections,
      links: [
        { label: copy.build, href: `${homePrefix}#soluciones` },
        { label: copy.problem, href: `${homePrefix}#problema` },
        { label: copy.process, href: `${homePrefix}#proceso` },
        { label: copy.technology, href: `${homePrefix}#tecnologia` },
      ],
    },
    {
      title: copy.legal,
      links: [
        { label: copy.privacy, href: "/privacidad" },
        { label: copy.terms, href: "/terminos" },
        { label: copy.legalNotice, href: "/aviso-legal" },
      ],
    },
  ]

  return (
    <footer className="border-t border-border bg-background px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href={homePrefix} className="inline-flex items-center gap-3 text-foreground">
              <VentrionMark className="h-8 w-auto shrink-0" />
              <span className="text-base font-medium tracking-tight text-foreground">
                Ventrion Lab
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {copy.description}
            </p>
          </div>

          {footerSections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted-foreground">{copy.rights}</p>
          <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
            <Link
              href="/es-cl"
              className={
                locale === "es-cl"
                  ? "text-foreground underline underline-offset-4"
                  : "hover:text-foreground"
              }
            >
              ES-CL
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/en"
              className={
                locale === "en"
                  ? "text-foreground underline underline-offset-4"
                  : "hover:text-foreground"
              }
            >
              EN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
