/**
 * Central site configuration — single source of truth for SEO,
 * navigation and brand strings. Keep marketing copy here so metadata
 * and visible UI never drift apart.
 */

export const siteConfig = {
  name: "KLER",
  legalName: "KLER AI Co., Ltd.",
  tagline: "Your AI Companion that sees the world with you",
  description:
    "KLER is a trusted AI Companion for every family — guiding daily life, learning, vision and care across app and smart glasses. Not an assistant. A companion.",
  // Used by metadataBase for absolute URLs in OG/canonical tags.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kler.ai",
  locale: "en_US",
  twitter: "@klerai",
  keywords: [
    "AI Companion",
    "KLER",
    "family AI",
    "smart glasses",
    "assistive technology",
    "AI for vision",
    "medication reminders",
    "elderly care AI",
  ],
} as const;

import type { Permission } from "./auth";

// `key` indexes the dictionary; hrefs are locale-prefixed at render time.
export const marketingNav = [
  { key: "product", href: "/features" },
  { key: "pricing", href: "/pricing" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

type ConsoleNavItem = {
  key:
    | "overview"
    | "devices"
    | "billing"
    | "settings"
    | "monitoring"
    | "subscribers"
    | "revenue"
    | "system";
  href: string;
  icon: string;
  permission: Permission;
  // Exact-match for active state (roots that have child routes, e.g. /admin).
  exact?: boolean;
};

export const platformNav: ConsoleNavItem[] = [
  {
    key: "overview",
    href: "/dashboard",
    icon: "grid",
    permission: "view_dashboard",
  },
  {
    key: "devices",
    href: "/devices",
    icon: "glasses",
    permission: "manage_devices",
  },
  {
    key: "billing",
    href: "/billing",
    icon: "card",
    permission: "manage_billing",
  },
  {
    key: "settings",
    href: "/settings",
    icon: "gear",
    permission: "manage_settings",
  },
];

export const adminNav: ConsoleNavItem[] = [
  {
    key: "monitoring",
    href: "/admin",
    icon: "pulse",
    permission: "view_monitoring",
    exact: true,
  },
  {
    key: "subscribers",
    href: "/admin/subscribers",
    icon: "users",
    permission: "manage_subscribers",
  },
  {
    key: "revenue",
    href: "/admin/revenue",
    icon: "chart",
    permission: "view_revenue",
  },
  {
    key: "system",
    href: "/admin/system",
    icon: "server",
    permission: "view_system",
  },
];
