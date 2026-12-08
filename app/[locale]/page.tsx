import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemsSection } from "@/components/problems-section"
import { WhatWeDoSection } from "@/components/what-we-do-section"
import { HowWeWorkSection } from "@/components/how-we-work-section"
import { TrustSection } from "@/components/trust-section"
import { TechnologySection } from "@/components/technology-section"
import { ContactSection } from "@/components/contact-section"
import { AnimatedSection } from "@/components/animated-section"
import { Footer } from "@/components/footer"
import { getLandingDictionary } from "@/lib/landing-dictionaries"
import { isLocale, locales, type Locale } from "@/lib/i18n"
import { getSiteUrl } from "@/lib/site-url"

const siteUrl = getSiteUrl()

type PageProps = {
  params: Promise<{ locale: string }>
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params

  if (!isLocale(locale)) {
    return {}
  }

  const dict = getLandingDictionary(locale)
  const canonicalPath = `/${locale}`

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "es-CL": "/es-cl",
        en: "/en",
        "x-default": "/es-cl",
      },
    },
    openGraph: {
      title: dict.metadata.title,
      description: dict.metadata.description,
      url: `${siteUrl}${canonicalPath}`,
      type: "website",
      locale: dict.metadata.ogLocale,
      images: [
        {
          url: `${siteUrl}/og-ventrion-lab.png`,
          width: 1200,
          height: 630,
          alt: "Ventrion Lab",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.title,
      description: dict.metadata.description,
      images: [`${siteUrl}/og-ventrion-lab.png`],
    },
  }
}

function buildStructuredData(locale: Locale) {
  const dict = getLandingDictionary(locale)
  const pageUrl = `${siteUrl}/${locale}`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Ventrion Lab",
        url: siteUrl,
        logo: `${siteUrl}/ventrion-mark-black.png`,
        email: "contacto@ventrionlab.cl",
        description: dict.metadata.description,
        areaServed: "CL",
      },
      {
        "@type": "WebPage",
        name: dict.metadata.title,
        url: pageUrl,
        isPartOf: {
          "@type": "WebSite",
          name: "Ventrion Lab",
          url: siteUrl,
        },
        about: {
          "@type": "Organization",
          name: "Ventrion Lab",
        },
        description: dict.metadata.description,
        inLanguage: dict.metadata.language,
      },
      {
        "@type": "WebSite",
        name: "Ventrion Lab",
        url: siteUrl,
        inLanguage: dict.metadata.language,
        description: dict.metadata.description,
      },
    ],
  }
}

export default async function LocalizedHome({ params }: PageProps) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const dict = getLandingDictionary(locale)
  const structuredData = buildStructuredData(locale)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar
        locale={locale}
        ctaLabel={dict.navbar.cta}
        navLinks={dict.navbar.links}
        themeLabel={dict.navbar.theme}
        languageLabel={dict.navbar.languageLabel}
      />
      <main>
        <HeroSection {...dict.hero} />

        <AnimatedSection>
          <WhatWeDoSection {...dict.whatWeBuild} />
        </AnimatedSection>

        <AnimatedSection>
          <ProblemsSection {...dict.problem} />
        </AnimatedSection>

        <AnimatedSection>
          <HowWeWorkSection {...dict.process} />
        </AnimatedSection>

        <AnimatedSection>
          <TechnologySection {...dict.technology} />
        </AnimatedSection>

        <AnimatedSection>
          <TrustSection {...dict.whyVentrion} />
        </AnimatedSection>

        <ContactSection copy={dict.contact} />
      </main>
      <Footer locale={locale} copy={dict.footer} />
    </div>
  )
}
