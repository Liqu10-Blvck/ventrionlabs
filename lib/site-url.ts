const DEFAULT_PRODUCTION_SITE_URL = "https://www.ventrionlab.cl"

export function getSiteUrl(): string {
  const raw = process.env.SITE_URL?.trim()
  if (raw) {
    return raw.replace(/\/$/, "")
  }
  return DEFAULT_PRODUCTION_SITE_URL
}
