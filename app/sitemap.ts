import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const now = new Date()
  const routes = [
    {
      path: "/es-cl",
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: {
          "es-CL": `${siteUrl}/es-cl`,
          en: `${siteUrl}/en`,
        },
      },
    },
    {
      path: "/en",
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          "es-CL": `${siteUrl}/es-cl`,
          en: `${siteUrl}/en`,
        },
      },
    },
    { path: "/nosotros", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/filosofia", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/casos-de-uso", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/privacidad", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terminos", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/aviso-legal", changeFrequency: "yearly" as const, priority: 0.2 },
  ]

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.alternates ? { alternates: route.alternates } : {}),
  }))
}
