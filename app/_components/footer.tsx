import Link from "next/link";
import { Logo } from "./logo";
import { siteConfig } from "../_lib/site";
import { localized, type Locale } from "../_lib/i18n";
import type { Dictionary } from "../_lib/dictionaries";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = 2026; // build-stable; avoids hydration drift from Date()
  const f = dict.footer;
  const l = f.links;
  const href = (path: string) => localized(lang, path);

  const columns = [
    {
      title: f.product,
      links: [
        { label: l.features, href: href("/features") },
        { label: l.pricing, href: href("/pricing") },
        { label: l.glasses, href: href("/features#glasses") },
        // The "family" anchor doesn't exist on the page — link to Features.
        { label: l.family, href: href("/features") },
      ],
    },
    {
      title: f.company,
      links: [
        { label: l.about, href: href("/about") },
        { label: l.contact, href: href("/contact") },
        { label: l.privacy, href: href("/about#privacy") },
        { label: l.accessibility, href: href("/about#accessibility") },
      ],
    },
    {
      title: f.platform,
      // Public footer only exposes the sign-in gate, never authed console
      // routes (Dashboard/Billing require auth; Admin/Status are operator-only).
      links: [
        { label: l.dashboard, href: href("/login") },
        { label: l.billing, href: href("/login") },
      ],
    },
  ];

  return (
    <footer className="mt-24 border-t border-border bg-moon">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo href={href("/")} />
            <p className="mt-4 text-sm leading-6 text-muted">
              {dict.meta.homeTitleSuffix}. {f.blurb}
            </p>
            <p className="mt-4 font-prompt text-sm text-galaxy-700">
              {f.thaiPromise}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-navy">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-galaxy-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.legalName}. {f.rights}
          </p>
          <p className="text-xs">{f.a11y}</p>
        </div>
      </div>
    </footer>
  );
}
