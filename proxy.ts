import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, matchLocale } from "./app/_lib/i18n";

// Paths served at the root (metadata routes / public assets) that must NOT be
// locale-prefixed.
const PUBLIC_FILE = /\.[^/]+$/; // has a file extension, e.g. .png, .xml, .ico

function pathnameHasLocale(pathname: string): boolean {
  return locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip Next internals, metadata routes and any file with an extension.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/opengraph-image" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return;
  }

  if (pathnameHasLocale(pathname)) return;

  // No locale in the path — redirect to the best match from Accept-Language.
  const locale = matchLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Run on everything except internals and files; we filter again above.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
