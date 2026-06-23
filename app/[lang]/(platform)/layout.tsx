import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  ConsoleShell,
  type ConsoleItem,
} from "@/app/_components/console-shell";
import { platformNav, adminNav } from "@/app/_lib/site";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { getSession, can } from "@/app/_lib/auth";
import { signOut } from "../login/actions";

export const metadata: Metadata = {
  // The authenticated console must never be indexed.
  robots: { index: false, follow: false },
};

export default async function PlatformLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  // Route guard: must be signed in to enter the console.
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);

  const dict = await getDictionary(locale);
  const navLabels = dict.console.nav;

  // Build menus filtered by the role's permissions (role-based navigation).
  const toItem = (i: (typeof platformNav)[number]): ConsoleItem => ({
    href: localized(locale, i.href),
    label: navLabels[i.key],
    icon: i.icon,
    exact: i.exact,
  });

  const accountItems = platformNav
    .filter((i) => can(session.role, i.permission))
    .map(toItem);
  const adminItems = adminNav
    .filter((i) => can(session.role, i.permission))
    .map(toItem);

  return (
    <ConsoleShell
      lang={locale}
      user={{
        name: session.name,
        initials: session.initials,
        email: session.email,
        role: session.role,
      }}
      accountItems={accountItems}
      adminItems={adminItems}
      labels={{
        account: dict.console.account,
        admin: dict.console.admin,
        backToSite: dict.console.backToSite,
        search: dict.console.search,
        // Console chrome a11y labels (not in the page dictionaries yet).
        notifications:
          locale === "th"
            ? "การแจ้งเตือน มีรายการใหม่"
            : "Notifications, unread",
        openNav: locale === "th" ? "เปิดเมนู" : "Open navigation",
        navigation: locale === "th" ? "เมนูนำทาง" : "Navigation",
        signOut: locale === "th" ? "ออกจากระบบ" : "Sign out",
      }}
      homeHref={`/${locale}`}
      signOutAction={signOut}
    >
      {children}
    </ConsoleShell>
  );
}
