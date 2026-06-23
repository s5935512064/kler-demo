import type { MetadataRoute } from "next";
import { siteConfig } from "./_lib/site";
import { locales } from "./_lib/i18n";

// Public marketing routes only — the authenticated console is not indexed.
const routes: {
  path: string;
  priority: number;
  freq: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", priority: 1, freq: "weekly" },
  { path: "/features", priority: 0.9, freq: "monthly" },
  { path: "/pricing", priority: 0.9, freq: "monthly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.6, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-06-24"; // fixed → deterministic builds

  // One entry per (locale, route) with hreflang alternates between locales.
  return locales.flatMap((locale) =>
    routes.map((r) => ({
      url: `${siteConfig.url}/${locale}${r.path}`,
      lastModified,
      changeFrequency: r.freq,
      priority: r.priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteConfig.url}/${l}${r.path}`]),
        ),
      },
    })),
  );
}
