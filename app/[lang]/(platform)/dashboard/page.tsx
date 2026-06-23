import type { Metadata } from "next";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { Sparkline } from "@/app/_components/charts";
import { ProgressBar } from "@/app/_components/charts";
import { StatusPill, ButtonLink } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import {
  subscription,
  usageThisMonth,
  activitySeries,
  companionModes,
  devices,
} from "@/app/_lib/mock-data";
import { getSession } from "@/app/_lib/auth";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false },
};

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const href = (p: string) => localized(locale, p);
  const session = await getSession();
  const firstName = (session?.name ?? "there").split(" ")[0];
  const totalSessions = activitySeries.reduce((a, b) => a + b, 0);

  return (
    <>
      <PageHeader
        title={`Welcome back, ${firstName}`}
        subtitle="Here’s how your family’s companion has been doing."
        action={
          <ButtonLink href={href("/billing")} variant="secondary" icon="card">
            Manage plan
          </ButtonLink>
        }
      />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Plan" value={subscription.plan.name} icon="spark" />
        <StatCard
          label="Family seats"
          value={`${subscription.seatsUsed}/${subscription.seatsTotal}`}
          icon="users"
        />
        <StatCard
          label="Sessions (14d)"
          value={String(totalSessions)}
          delta="+18%"
          trend="up"
          icon="pulse"
        />
        <StatCard
          label="Devices"
          value={String(devices.length)}
          icon="glasses"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Activity */}
        <Panel
          title="Companion activity"
          className="lg:col-span-2"
          action={<StatusPill status="ok" label="Healthy" />}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-navy">
              {activitySeries[activitySeries.length - 1]}
            </span>
            <span className="text-sm text-muted">sessions today</span>
          </div>
          <div className="mt-4">
            <Sparkline data={activitySeries} height={90} />
          </div>
          <p className="mt-2 text-xs text-muted">Last 14 days</p>
        </Panel>

        {/* Subscription summary */}
        <Panel title="Subscription">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-xl font-bold text-navy">
                {subscription.plan.name}
              </p>
              <p className="text-sm text-muted">
                ${subscription.plan.price}/mo
              </p>
            </div>
            <StatusPill
              status={subscription.status === "active" ? "ok" : "warn"}
              label={subscription.status === "active" ? "Active" : "Past due"}
            />
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Renews</dt>
              <dd className="font-medium text-navy">{subscription.renewsOn}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Payment</dt>
              <dd className="font-medium text-navy">
                {subscription.card.brand} •••• {subscription.card.last4}
              </dd>
            </div>
          </dl>
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-xs text-muted">
              <span>Seats used</span>
              <span>
                {subscription.seatsUsed}/{subscription.seatsTotal}
              </span>
            </div>
            <ProgressBar
              value={subscription.seatsUsed}
              max={subscription.seatsTotal}
            />
          </div>
          <ButtonLink href={href("/billing")} className="mt-5 w-full">
            Manage subscription
          </ButtonLink>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Usage */}
        <Panel title="Usage this month" className="lg:col-span-2">
          <ul className="space-y-5">
            {usageThisMonth.map((u) => (
              <li key={u.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-navy">{u.label}</span>
                  <span className="text-muted">
                    {u.value.toLocaleString()} / {u.cap.toLocaleString()}
                  </span>
                </div>
                <ProgressBar
                  value={u.value}
                  max={u.cap}
                  tone={u.value / u.cap > 0.8 ? "warn" : "galaxy"}
                />
              </li>
            ))}
          </ul>
        </Panel>

        {/* Companion modes */}
        <Panel title="Companion modes">
          <ul className="space-y-4">
            {companionModes.map((m) => (
              <li key={m.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 text-navy">
                    <Icon name={m.icon} size={16} className="text-galaxy" />
                    {m.name}
                  </span>
                  <span className="text-muted">{m.share}%</span>
                </div>
                <ProgressBar value={m.share} tone="mint" />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Devices quick view */}
      <div className="mt-6">
        <Panel
          title="Devices"
          action={
            <ButtonLink href={href("/devices")} variant="ghost" icon="arrow">
              View all
            </ButtonLink>
          }
        >
          <ul className="divide-y divide-border">
            {devices.map((d) => (
              <li
                key={d.name}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-soft text-galaxy-700">
                    <Icon
                      name={d.type === "Mobile app" ? "card" : "glasses"}
                      size={20}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy">{d.name}</p>
                    <p className="text-xs text-muted">
                      {d.type} · {d.firmware} · synced {d.lastSync}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted">{d.battery}%</span>
                  <StatusPill status={d.status} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
