import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { Sparkline, ProgressBar } from "@/app/_components/charts";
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
import { getDictionary } from "@/app/_lib/dictionaries";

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
  const dict = (await getDictionary(locale)).dashboard;
  const session = await getSession();
  const firstName = (session?.name ?? "there").split(" ")[0];
  const totalSessions = activitySeries.reduce((a, b) => a + b, 0);
  const today = activitySeries[activitySeries.length - 1];

  // Compact summary chips replace the four-identical-StatCard grid (de-SaaS):
  // a quiet info strip rather than a row of KPI counters.
  const summary = [
    {
      label: dict.kpiPlan,
      value: subscription.plan.name,
      icon: "spark" as const,
    },
    {
      label: dict.kpiSeats,
      value: `${subscription.seatsUsed}/${subscription.seatsTotal}`,
      icon: "users" as const,
    },
    {
      label: dict.kpiSessions,
      value: String(totalSessions),
      icon: "pulse" as const,
    },
    {
      label: dict.kpiDevices,
      value: String(devices.length),
      icon: "glasses" as const,
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.welcome.replace("{name}", firstName)}
        subtitle={dict.subtitle}
        action={
          <ButtonLink href={href("/billing")} variant="secondary" icon="card">
            {dict.managePlan}
          </ButtonLink>
        }
      />

      {/* Primary: activity (emphasis) + subscription summary */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel
          title={dict.activityTitle}
          className="lg:col-span-2"
          action={<StatusPill status="ok" label={dict.healthy} />}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-navy">
              {today}
            </span>
            <span className="text-sm text-muted">{dict.sessionsToday}</span>
          </div>
          <div className="mt-4">
            <Sparkline
              data={activitySeries}
              height={96}
              label={dict.activityDesc}
            />
          </div>
          <p className="mt-2 text-xs text-muted">{dict.last14}</p>

          {/* Quiet summary strip — varies emphasis vs. four identical cards */}
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-border bg-border sm:grid-cols-4">
            {summary.map((s) => (
              <div key={s.label} className="bg-white p-4">
                <dt className="flex items-center gap-1.5 text-xs text-muted">
                  <Icon name={s.icon} size={14} className="text-galaxy-700" />
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-xl font-bold text-navy">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        {/* Subscription summary */}
        <Panel title={dict.subscriptionTitle}>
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
              label={
                subscription.status === "active" ? dict.active : dict.pastDue
              }
            />
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{dict.renews}</dt>
              <dd className="font-medium text-navy">{subscription.renewsOn}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{dict.payment}</dt>
              <dd className="font-medium text-navy">
                {subscription.card.brand} •••• {subscription.card.last4}
              </dd>
            </div>
          </dl>
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-xs text-muted">
              <span>{dict.seatsUsed}</span>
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
            {dict.manageSubscription}
          </ButtonLink>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Usage */}
        <Panel title={dict.usageTitle} className="lg:col-span-2">
          {usageThisMonth.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">
              {dict.devicesEmpty}
            </p>
          ) : (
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
          )}
        </Panel>

        {/* Companion modes */}
        <Panel title={dict.modesTitle}>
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
          title={dict.devicesTitle}
          action={
            <ButtonLink href={href("/devices")} variant="ghost" icon="arrow">
              {dict.viewAll}
            </ButtonLink>
          }
        >
          {devices.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">
              {dict.devicesEmpty}
            </p>
          ) : (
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
                      <p className="text-sm font-semibold text-navy">
                        {d.name}
                      </p>
                      <p className="text-xs text-muted">
                        {d.type} · {d.firmware} · {dict.synced} {d.lastSync}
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
          )}
        </Panel>
      </div>
    </>
  );
}
