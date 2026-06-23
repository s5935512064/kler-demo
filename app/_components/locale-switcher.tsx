"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, localeNames, type Locale } from "../_lib/i18n";

/**
 * Swaps the leading /{locale} segment on the current path, preserving the rest
 * of the route. Renders a small segmented EN | ไทย control.
 */
export function LocaleSwitcher({
  lang,
  variant = "default",
}: {
  lang: Locale;
  variant?: "default" | "compact";
}) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    if (next === lang) return;
    const rest = pathname.replace(
      new RegExp(`^/(${locales.join("|")})(?=/|$)`),
      "",
    );
    router.push(`/${next}${rest || ""}`);
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full bg-navy/5 p-0.5 ${
        variant === "compact" ? "text-xs" : "text-sm"
      }`}
    >
      {locales.map((loc) => {
        const active = loc === lang;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => switchTo(loc)}
            aria-pressed={active}
            className={`rounded-full font-semibold transition-colors ${
              variant === "compact" ? "px-2.5 py-1" : "px-4 py-2.5"
            } ${
              active
                ? "bg-white text-galaxy-700 shadow-soft"
                : "text-muted hover:text-navy"
            }`}
          >
            {variant === "compact" ? loc.toUpperCase() : localeNames[loc]}
          </button>
        );
      })}
    </div>
  );
}
