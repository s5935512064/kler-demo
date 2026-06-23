import "server-only";
import { cookies } from "next/headers";

/**
 * Mock auth + RBAC. A real app would verify a signed session/JWT; here the
 * session is a cookie set by the demo login. The role → permission mapping is
 * the single source of truth used to gate routes and menu items.
 */

export type UserRole = "subscriber" | "admin";

export type Permission =
  // subscriber surface
  | "view_dashboard"
  | "manage_devices"
  | "manage_billing"
  | "manage_settings"
  // admin surface
  | "view_monitoring"
  | "manage_subscribers"
  | "view_revenue"
  | "view_system";

const subscriberPerms: Permission[] = [
  "view_dashboard",
  "manage_devices",
  "manage_billing",
  "manage_settings",
];

// Admin is a superset — full account surface plus the monitoring console.
const adminPerms: Permission[] = [
  ...subscriberPerms,
  "view_monitoring",
  "manage_subscribers",
  "view_revenue",
  "view_system",
];

export const rolePermissions: Record<UserRole, Permission[]> = {
  subscriber: subscriberPerms,
  admin: adminPerms,
};

export type Session = {
  role: UserRole;
  name: string;
  email: string;
  initials: string;
};

// Demo accounts surfaced on the login screen.
export const demoUsers: Record<UserRole, Session> = {
  subscriber: {
    role: "subscriber",
    name: "Aria Chen",
    email: "aria@example.com",
    initials: "AC",
  },
  admin: {
    role: "admin",
    name: "Sam Rivera",
    email: "sam@kler.ai",
    initials: "SR",
  },
};

export const SESSION_COOKIE = "kler_session";

/** Read the current mock session from cookies (server only). */
export async function getSession(): Promise<Session | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Session;
    if (parsed.role in rolePermissions) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function can(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role].includes(permission);
}

export function hasPermission(
  session: Session | null,
  permission: Permission,
): boolean {
  return !!session && can(session.role, permission);
}
