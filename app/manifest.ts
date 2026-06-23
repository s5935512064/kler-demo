import type { MetadataRoute } from "next";
import { siteConfig } from "./_lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — AI Companion`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7fafc",
    theme_color: "#7661ff",
    categories: ["lifestyle", "health", "education"],
    // NOTE: only the wide wordmark (kler_logo.png, 800×400) ships today — there
    // is no square/maskable source asset. Until a square icon is added these
    // entries reuse the wordmark; a true square PWA/maskable icon is a gap.
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      {
        src: "/assets/kler_logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/kler_logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/kler_logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
