"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { VentrionLogo } from "@/components/ventrion-logo"
import { Menu, X } from "lucide-react"
import type { Locale } from "@/lib/i18n"

type NavbarProps = {
  locale?: Locale
  ctaLabel?: string
  navLinks?: Array<{ label: string; href: string }>
  themeLabel?: string
  languageLabel?: string
}

const defaultNavLinks = [
  { label: "Qué hacemos", href: "/es-cl#soluciones" },
  { label: "Cómo trabajamos", href: "/es-cl#proceso" },
  { label: "Tecnología", href: "/es-cl#tecnologia" },
  { label: "Nosotros", href: "/nosotros" },
]

export function Navbar({
  locale = "es-cl",
  ctaLabel = "Conversar",
  navLinks = defaultNavLinks,
  themeLabel = "Tema",
  languageLabel = "Idioma",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const homeHref = `/${locale}`
  const contactHref = `/${locale}#contacto`
  const alternateLocale: Locale = locale === "es-cl" ? "en" : "es-cl"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5"
      >
        <Link href={homeHref} aria-label="Ventrion Lab" className="flex items-center">
          <VentrionLogo />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={`/${alternateLocale}`}
            aria-label={`${languageLabel}: ${alternateLocale === "en" ? "English" : "Español"}`}
            className="inline-flex h-9 items-center rounded-sm border border-border px-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            {locale === "es-cl" ? "EN" : "ES"}
          </Link>
          <ThemeToggle />
          <Button size="sm" className="rounded-sm px-4" asChild>
            <Link href={contactHref}>{ctaLabel}</Link>
          </Button>
        </div>

        <button
          type="button"
          className="-mr-1 inline-flex size-9 items-center justify-center rounded-sm text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 pb-6 md:hidden">
          <div className="flex flex-col gap-3 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/60 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {languageLabel}
              </span>
              <Link
                href={`/${alternateLocale}`}
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-8 items-center rounded-sm border border-border px-3 font-mono text-xs uppercase tracking-wider text-foreground"
              >
                {locale === "es-cl" ? "Switch to EN" : "Cambiar a ES"}
              </Link>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {themeLabel}
              </span>
              <ThemeToggle />
            </div>
            <div className="pt-2">
              <Button size="sm" className="w-full rounded-sm" asChild>
                <Link href={contactHref} onClick={() => setMobileOpen(false)}>
                  {ctaLabel}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
