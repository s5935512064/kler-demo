import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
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

/**
 * Secret used to sign the session cookie. In production this MUST be set via
 * the SESSION_SECRET environment variable — the dev fallback below is public
 * and provides no real protection. The signature stops a client from simply
 * editing the JSON payload to e.g. forge `role: "admin"`.
 */
const SESSION_SECRET =
  process.env.SESSION_SECRET ?? "kler-dev-insecure-secret-change-in-production";

function sign(payload: string): string {
  return createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
}

/** Build a signed cookie value: `<json>.<hmac>`. */
export function serializeSession(session: Session): string {
  const payload = JSON.stringify(session);
  return `${payload}.${sign(payload)}`;
}

function verify(payload: string, signature: string): boolean {
  const expected = sign(payload);
  // Constant-time compare; lengths must match for timingSafeEqual.
  if (expected.length !== signature.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

function isSessionShape(value: unknown): value is Session {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.role === "string" &&
    v.role in rolePermissions &&
    typeof v.name === "string" &&
    typeof v.email === "string" &&
    typeof v.initials === "string"
  );
}

/** Read + verify the current session from cookies (server only). */
export async function getSession(): Promise<Session | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  // Split on the LAST dot so the JSON payload itself can contain dots.
  const lastDot = raw.lastIndexOf(".");
  if (lastDot === -1) return null;
  const payload = raw.slice(0, lastDot);
  const signature = raw.slice(lastDot + 1);
  if (!verify(payload, signature)) return null;

  try {
    const parsed: unknown = JSON.parse(payload);
    return isSessionShape(parsed) ? parsed : null;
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
