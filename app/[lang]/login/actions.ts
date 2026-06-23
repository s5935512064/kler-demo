"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  demoUsers,
  serializeSession,
  SESSION_COOKIE,
  type UserRole,
} from "@/app/_lib/auth";
import { isLocale, defaultLocale } from "@/app/_lib/i18n";

function safeLocale(value: FormDataEntryValue | null) {
  const v = String(value ?? "");
  return isLocale(v) ? v : defaultLocale;
}

/** Mock sign-in: persist the chosen demo role as the session cookie. */
export async function signIn(formData: FormData) {
  const role = String(formData.get("role")) as UserRole;
  const locale = safeLocale(formData.get("lang"));
  const user = demoUsers[role] ?? demoUsers.subscriber;

  (await cookies()).set(SESSION_COOKIE, serializeSession(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  // Admins land on the monitoring console; subscribers on their dashboard.
  redirect(`/${locale}${user.role === "admin" ? "/admin" : "/dashboard"}`);
}

export async function signOut(formData: FormData) {
  const locale = safeLocale(formData.get("lang"));
  (await cookies()).delete(SESSION_COOKIE);
  redirect(`/${locale}/login`);
}
