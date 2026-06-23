import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

/** Shared building blocks for platform & admin pages (server components). */

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-navy">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({
  title,
  children,
  className = "",
  action,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <section
      className={`rounded-[20px] border border-border bg-white p-5 shadow-soft ${className}`}
    >
      {title && (
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-navy">
            {title}
          </h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  delta,
  trend,
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  icon?: IconName;
}) {
  return (
    <div className="rounded-[20px] border border-border bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        {icon && (
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-soft text-galaxy-700">
            <Icon name={icon} size={18} />
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-navy">{value}</p>
      {delta && (
        <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-navy-soft">
          <Icon
            name="arrow"
            size={14}
            aria-hidden
            className={
              trend === "down"
                ? "rotate-45 text-down-700"
                : "-rotate-45 text-ok-700"
            }
          />
          {delta} vs last month
        </p>
      )}
    </div>
  );
}
