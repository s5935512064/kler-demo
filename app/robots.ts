import type { MetadataRoute } from "next";
import { siteConfig } from "./_lib/site";
import { locales } from "./_lib/i18n";

const consolePaths = [
  "/dashboard",
  "/devices",
  "/billing",
  "/settings",
  "/admin",
  "/login",
];

export default function robots(): MetadataRoute.Robots {
  // Disallow the console under every locale prefix, e.g. /en/dashboard, /th/admin.
  const disallow = locales.flatMap((l) => consolePaths.map((p) => `/${l}${p}`));

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow,
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
