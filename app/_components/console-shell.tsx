"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  // Close the mobile drawer on navigation (adjust state during render).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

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

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-lift">
            {sidebar}
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/80 px-4 backdrop-blur-md sm:px-6">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5 lg:hidden"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>

          <div className="hidden items-center gap-2 rounded-full bg-moon px-4 py-2 text-sm text-muted sm:flex">
            <Icon name="search" size={16} />
            {labels.search}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LocaleSwitcher lang={lang} variant="compact" />
            <button
              type="button"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5"
              aria-label="Notifications"
            >
              <Icon name="bell" size={20} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-mint ring-2 ring-white" />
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-down/10 hover:text-down"
                aria-label="Sign out"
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
