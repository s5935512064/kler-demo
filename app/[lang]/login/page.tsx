import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/app/_components/logo";
import { Icon } from "@/app/_components/icons";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import {
  demoUsers,
  rolePermissions,
  getSession,
  type UserRole,
  type Permission,
} from "@/app/_lib/auth";
import { getDictionary, type Dictionary } from "@/app/_lib/dictionaries";
import { signIn } from "./actions";
import { SubmitButton } from "./submit-button";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

const roleIcon: Record<UserRole, "users" | "shield"> = {
  subscriber: "users",
  admin: "shield",
};

// Map each permission id to its localized dictionary key.
const permKey: Record<Permission, keyof Dictionary["login"]> = {
  view_dashboard: "permViewDashboard",
  manage_devices: "permManageDevices",
  manage_billing: "permManageBilling",
  manage_settings: "permManageSettings",
  view_monitoring: "permViewMonitoring",
  manage_subscribers: "permManageSubscribers",
  view_revenue: "permViewRevenue",
  view_system: "permViewSystem",
};

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const copy = (await getDictionary(locale)).login;

  // Already signed in → go straight to the right console.
  const session = await getSession();
  if (session) {
    redirect(`/${locale}${session.role === "admin" ? "/admin" : "/dashboard"}`);
  }

  const roleName: Record<UserRole, string> = {
    subscriber: copy.roleSubscriber,
    admin: copy.roleAdmin,
  };
  const roleTag: Record<UserRole, string> = {
    subscriber: copy.tagSubscriber,
    admin: copy.tagAdmin,
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-moon px-5 py-12">
      <div className="w-full max-w-3xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo href={`/${locale}`} />
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-lavender-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-galaxy-700">
            {copy.eyebrow}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy">
            {copy.title}
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted">{copy.subtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {(Object.keys(demoUsers) as UserRole[]).map((role) => {
            const user = demoUsers[role];
            const perms = rolePermissions[role];
            return (
              <div
                key={role}
                className="flex flex-col rounded-[24px] border border-border bg-white p-6 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-galaxy to-mint text-white">
                    <Icon name={roleIcon[role]} size={24} />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-navy">
                      {roleName[role]}
                    </p>
                    <p className="text-xs text-muted">{roleTag[role]}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-moon px-3 py-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lavender-soft text-xs font-semibold text-galaxy-700">
                    {user.initials}
                  </span>
                  <div className="text-sm">
                    <p className="font-medium text-navy">{user.name}</p>
                    <p className="text-xs text-muted">{user.email}</p>
                  </div>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">
                  {copy.permissions} · {perms.length}
                </p>
                <ul className="mt-2 flex flex-1 flex-wrap gap-1.5">
                  {perms.map((p) => (
                    <li
                      key={p}
                      className="rounded-full bg-navy/5 px-2.5 py-1 text-[11px] font-medium text-navy-soft"
                    >
                      {copy[permKey[p]]}
                    </li>
                  ))}
                </ul>

                <form action={signIn} className="mt-6">
                  <input type="hidden" name="role" value={role} />
                  <input type="hidden" name="lang" value={locale} />
                  <SubmitButton
                    label={copy.continueAs.replace("{role}", roleName[role])}
                    pendingLabel={copy.signingIn}
                  />
                </form>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted">{copy.note}</p>
      </div>
    </main>
  );
}
