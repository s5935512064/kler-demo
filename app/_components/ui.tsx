import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./icons";

/* ---------- layout primitives ---------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-lavender-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-galaxy-700">
      {children}
    </span>
  );
}

/* ---------- button ---------- */

type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "inverse"
  | "inverseGhost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-galaxy text-white shadow-soft hover:bg-galaxy-600 active:bg-galaxy-700",
  secondary:
    "bg-white text-navy ring-1 ring-border hover:ring-galaxy/40 hover:text-galaxy-700",
  ghost: "text-navy hover:bg-navy/5",
  // For dark / gradient surfaces (e.g. the hero CTA panel).
  inverse: "bg-white text-galaxy-700 shadow-soft hover:bg-white/90",
  inverseGhost: "text-white ring-1 ring-white/30 hover:bg-white/15",
};

const sharedButton =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-60";

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  icon?: IconName;
} & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={`${sharedButton} ${buttonStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  icon,
  children,
  className = "",
  ...rest
}: {
  variant?: ButtonVariant;
  icon?: IconName;
} & ComponentProps<"button">) {
  return (
    <button
      className={`${sharedButton} ${buttonStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </button>
  );
}

/* ---------- card ---------- */

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[20px] border border-border bg-card p-6 shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- status pill (used across platform + admin) ---------- */

type Status = "ok" | "warn" | "down" | "neutral";

// Label text uses the accessible -700 status tints (≥4.5:1 on the navy/5
// pill); the vivid dot carries the at-a-glance color. Status is never
// signalled by color alone — the word + dot are redundant cues.
const statusMap: Record<Status, { dot: string; text: string; label: string }> =
  {
    ok: { dot: "bg-ok", text: "text-ok-700", label: "Operational" },
    warn: { dot: "bg-warn", text: "text-warn-700", label: "Degraded" },
    down: { dot: "bg-down", text: "text-down-700", label: "Outage" },
    neutral: { dot: "bg-muted", text: "text-navy-soft", label: "Idle" },
  };

export function StatusPill({
  status,
  label,
}: {
  status: Status;
  label?: string;
}) {
  const s = statusMap[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-navy/5 px-2.5 py-1 text-xs font-semibold ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

/* ---------- feature/icon tile ---------- */

export function IconBadge({ name }: { name: IconName }) {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-galaxy to-mint text-white shadow-soft">
      <Icon name={name} size={22} />
    </span>
  );
}
