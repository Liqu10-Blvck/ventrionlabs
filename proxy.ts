import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { defaultLocale, isLocale } from "@/lib/i18n"

const STATIC_ROOT_ROUTES = new Set([
  "/nosotros",
  "/filosofia",
  "/casos-de-uso",
  "/privacidad",
  "/terminos",
  "/aviso-legal",
])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  if (STATIC_ROOT_ROUTES.has(pathname)) {
    return NextResponse.next()
  }

  const segments = pathname.split("/").filter(Boolean)
  const firstSegment = segments[0]

  if (firstSegment && isLocale(firstSegment)) {
    const restPath = `/${segments.slice(1).join("/")}`
    if (segments.length > 1 && STATIC_ROOT_ROUTES.has(restPath)) {
      const url = request.nextUrl.clone()
      url.pathname = restPath
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = pathname === "/" ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`
  return NextResponse.redirect(url, 308)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.json).*)"],
}
