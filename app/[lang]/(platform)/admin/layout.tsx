import { redirect } from "next/navigation";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getSession, can } from "@/app/_lib/auth";

/**
 * Admin route guard. Even though the menu hides admin links for subscribers,
 * we enforce the permission server-side so the URLs can't be accessed directly.
 */
export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!can(session.role, "view_monitoring")) {
    // Subscriber trying to reach admin → send back to their dashboard.
    redirect(`/${locale}/dashboard`);
  }

  return <>{children}</>;
}
