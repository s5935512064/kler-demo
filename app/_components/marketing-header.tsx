"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { marketingNav } from "../_lib/site";
import { localized, type Locale } from "../_lib/i18n";
import { Logo } from "./logo";
import { ButtonLink } from "./ui";
import { Icon } from "./icons";
import { LocaleSwitcher } from "./locale-switcher";

type NavLabels = Record<(typeof marketingNav)[number]["key"], string>;

export function MarketingHeader({
  lang,
  navLabels,
  signIn,
  getKler,
}: {
  lang: Locale;
  navLabels: NavLabels;
  signIn: string;
  getKler: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While the mobile drawer is open: move focus to the first item, restore it
  // to the toggle on close, trap Tab within the drawer and close on Escape.
  useEffect(() => {
    if (!open) return;

    const nav = navRef.current;
    const focusables = nav?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    focusables?.[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const href = (path: string) => localized(lang, path);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo href={href("/")} />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {marketingNav.map((item) => {
            const target = href(item.href);
            const active = pathname === target;
            return (
              <Link
                key={item.href}
                href={target}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-lavender-soft text-galaxy-700"
                    : "text-navy-soft hover:text-galaxy-700"
                }`}
              >
                {navLabels[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LocaleSwitcher lang={lang} variant="compact" />
          <ButtonLink href={href("/login")} variant="ghost">
            {signIn}
          </ButtonLink>
          <ButtonLink href={href("/pricing")} variant="primary" icon="arrow">
            {getKler}
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() =>
            setOpen((v) => {
              // Restore focus to the toggle when closing via the same button.
              if (v) toggleRef.current?.focus();
              return !v;
            })
          }
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {open && (
        <nav
          ref={navRef}
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-white px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {marketingNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={href(item.href)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-navy hover:bg-lavender-soft"
                >
                  {navLabels[item.key]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2">
            <div className="px-1 py-1">
              <LocaleSwitcher lang={lang} />
            </div>
            <ButtonLink href={href("/login")} variant="secondary">
              {signIn}
            </ButtonLink>
            <ButtonLink href={href("/pricing")} variant="primary" icon="arrow">
              {getKler}
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
