"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { Icon, type IconName } from "./icons";
import { LocaleSwitcher } from "./locale-switcher";
import type { Locale } from "../_lib/i18n";

export type ConsoleItem = {
  href: string;
  label: string;
  icon: string;
  exact?: boolean;
};

type Labels = {
  account: string;
  admin: string;
  backToSite: string;
  search: string;
  notifications: string;
  openNav: string;
  navigation: string;
  signOut: string;
};

function NavList({
  items,
  pathname,
}: {
  items: ConsoleItem[];
  pathname: string;
}) {
  return (
    <ul className="space-y-1">
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-galaxy text-white shadow-soft"
                  : "text-navy-soft hover:bg-navy/5 hover:text-navy"
              }`}
            >
              <Icon name={item.icon as IconName} size={20} />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ConsoleShell({
  children,
  lang,
  user,
  accountItems,
  adminItems,
  labels,
  homeHref,
  signOutAction,
}: {
  children: React.ReactNode;
  lang: Locale;
  user: { name: string; initials: string; email: string; role: string };
  accountItems: ConsoleItem[];
  adminItems: ConsoleItem[];
  labels: Labels;
  homeHref: string;
  signOutAction: (formData: FormData) => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close the mobile drawer on navigation (adjust state during render).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Drawer behaves as a modal dialog: close on Escape, trap Tab focus, and
  // move focus inside on open / restore to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    if (!drawer) return;

    const focusables = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Capture the trigger now so cleanup restores focus to the right node.
    const trigger = menuButtonRef.current;
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      // Restore focus to the menu trigger when the drawer closes.
      trigger?.focus();
    };
  }, [open]);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Logo href={`/${lang}/dashboard`} />
      </div>

      <nav aria-label={labels.account} className="px-3">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          {labels.account}
        </p>
        <NavList items={accountItems} pathname={pathname} />
      </nav>

      {adminItems.length > 0 && (
        <nav aria-label={labels.admin} className="mt-6 px-3">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            {labels.admin}
          </p>
          <NavList items={adminItems} pathname={pathname} />
        </nav>
      )}

      <div className="mt-auto space-y-2 p-3">
        <Link
          href={homeHref}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-navy-soft transition-colors hover:bg-navy/5"
        >
          <Icon name="logout" size={20} />
          {labels.backToSite}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-moon">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-border bg-white lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer (modal dialog) */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy/50"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={labels.navigation}
            className="absolute inset-y-0 left-0 w-64 bg-white shadow-lift"
          >
            {sidebar}
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white px-4 sm:px-6">
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5 lg:hidden"
            aria-label={labels.openNav}
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>

          {/* Demo command palette trigger (no-op) — a real control, not a fake field. */}
          <button
            type="button"
            aria-label={labels.search}
            className="hidden items-center gap-2 rounded-full bg-moon px-4 py-2 text-sm text-muted transition-colors hover:bg-navy/5 hover:text-navy sm:flex"
          >
            <Icon name="search" size={16} />
            <span>{labels.search}</span>
            <kbd className="ml-2 rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[11px] font-semibold text-navy-soft">
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <LocaleSwitcher lang={lang} variant="compact" />
            <button
              type="button"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5"
              aria-label={labels.notifications}
            >
              <Icon name="bell" size={20} />
              <span
                className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-mint ring-2 ring-white"
                aria-hidden
              />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-galaxy to-mint text-sm font-semibold text-white">
                {user.initials}
              </span>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold leading-tight text-navy">
                  {user.name}
                </p>
                <p className="text-xs capitalize leading-tight text-muted">
                  {user.role}
                </p>
              </div>
            </div>

            <form action={signOutAction}>
              <input type="hidden" name="lang" value={lang} />
              <button
                type="submit"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5"
                aria-label={labels.signOut}
              >
                <Icon name="logout" size={20} />
              </button>
            </form>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
