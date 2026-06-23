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
} from "@/app/_lib/auth";
import { signIn } from "./actions";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

const t = {
  en: {
    eyebrow: "Demo sign in",
    title: "Choose a role to explore KLER",
    subtitle:
      "This is a mock authentication flow. Each role unlocks different menus and permissions.",
    permissions: "Permissions",
    continueAs: "Continue as",
    note: "No password required — roles are for demonstration only.",
  },
  th: {
    eyebrow: "เข้าสู่ระบบ (เดโม)",
    title: "เลือกบทบาทเพื่อสำรวจ KLER",
    subtitle:
      "นี่คือระบบยืนยันตัวตนจำลอง แต่ละบทบาทจะปลดล็อกเมนูและสิทธิ์ที่แตกต่างกัน",
    permissions: "สิทธิ์การใช้งาน",
    continueAs: "เข้าใช้งานในฐานะ",
    note: "ไม่ต้องใช้รหัสผ่าน — บทบาทมีไว้เพื่อการสาธิตเท่านั้น",
  },
} as const;

const roleMeta: Record<
  UserRole,
  { icon: "users" | "shield"; tag: string; tagTh: string }
> = {
  subscriber: { icon: "users", tag: "Family account", tagTh: "บัญชีครอบครัว" },
  admin: {
    icon: "shield",
    tag: "Platform operator",
    tagTh: "ผู้ดูแลแพลตฟอร์ม",
  },
};

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const copy = t[locale];

  // Already signed in → go straight to the right console.
  const session = await getSession();
  if (session) {
    redirect(`/${locale}${session.role === "admin" ? "/admin" : "/dashboard"}`);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-moon px-5 py-12">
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
            const meta = roleMeta[role];
            const perms = rolePermissions[role];
            return (
              <div
                key={role}
                className="flex flex-col rounded-[24px] border border-border bg-white p-6 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-galaxy to-mint text-white">
                    <Icon name={meta.icon} size={24} />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold capitalize text-navy">
                      {role}
                    </p>
                    <p className="text-xs text-muted">
                      {locale === "th" ? meta.tagTh : meta.tag}
                    </p>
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
                      {p.replace(/_/g, " ")}
                    </li>
                  ))}
                </ul>

                <form action={signIn} className="mt-6">
                  <input type="hidden" name="role" value={role} />
                  <input type="hidden" name="lang" value={locale} />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-galaxy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-galaxy-600"
                  >
                    {copy.continueAs} {role}
                    <Icon name="arrow" size={18} />
                  </button>
                </form>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted">{copy.note}</p>
      </div>
    </div>
  );
}
