import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { BarChart, Donut } from "@/app/_components/charts";
import { StatusPill, ButtonLink } from "@/app/_components/ui";
import {
  adminKpis,
  mrrSeries,
  planMix,
  systemServices,
  liveEvents,
} from "@/app/_lib/mock-data";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { getSession, can } from "@/app/_lib/auth";

export const metadata: Metadata = {
  title: "Admin · Monitoring",
  robots: { index: false, follow: false },
};

export default async function AdminMonitoringPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  // Granular guard: monitoring overview requires view_monitoring.
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!can(session.role, "view_monitoring")) redirect(`/${locale}/dashboard`);

  const dict = (await getDictionary(locale)).admin;
  const incidents = systemServices.filter((s) => s.status !== "ok").length;

  // Redundant text cue for the color-only severity dots in the activity feed.
  const severityLabel = (level: "ok" | "warn") =>
    level === "warn"
      ? locale === "th"
        ? "ต้องตรวจสอบ"
        : "Attention"
      : locale === "th"
        ? "ปกติ"
        : "Healthy";

  return (
    <>
      <PageHeader
        title={dict.overviewTitle}
        subtitle={dict.overviewSubtitle}
        action={
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3 py-1.5 text-sm font-semibold text-ok-700">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden />
            {dict.updated.replace("{time}", "12:04")}
          </span>
        }
      />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminKpis.map((k) => (
          <StatCard
            key={k.label}
            label={k.label}
            value={k.value}
            delta={k.delta}
            trend={k.trend}
            icon="pulse"
          />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* MRR bar chart */}
        <Panel
          title={dict.mrrTitle}
          className="lg:col-span-2"
          action={
            <ButtonLink
              href={localized(locale, "/admin/revenue")}
              variant="ghost"
              icon="arrow"
            >
              {dict.details}
            </ButtonLink>
          }
        >
          <BarChart data={mrrSeries} />
          <p className="mt-3 text-xs text-muted">{dict.mrrCaption}</p>
        </Panel>

        {/* Plan mix donut */}
        <Panel title={dict.planMix}>
          <div className="flex flex-col items-center gap-5">
            <Donut data={planMix} />
            <ul className="w-full space-y-2">
              {planMix.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="inline-flex items-center gap-2 text-navy">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: p.color }}
                      aria-hidden
                    />
                    {p.name}
                  </span>
                  <span className="font-medium text-muted">{p.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* System health */}
        <Panel
          title={dict.systemHealth}
          className="lg:col-span-2"
          action={
            <StatusPill
              status={incidents ? "warn" : "ok"}
              label={
                incidents
                  ? dict.degraded.replace("{count}", String(incidents))
                  : dict.allOperational
              }
            />
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted">
                  <th className="pb-3 font-semibold">{dict.colService}</th>
                  <th className="pb-3 font-semibold">{dict.colUptime}</th>
                  <th className="pb-3 font-semibold">{dict.colLatency}</th>
                  <th className="pb-3 text-right font-semibold">
                    {dict.colStatus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {systemServices.map((s) => (
                  <tr key={s.name}>
                    <td className="py-3 font-medium text-navy">{s.name}</td>
                    <td className="py-3 text-muted">{s.uptime}</td>
                    <td className="py-3 text-muted">{s.latency}</td>
                    <td className="py-3 text-right">
                      <StatusPill status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Recent activity feed */}
        <Panel title={dict.activityTitle}>
          <ul className="space-y-4">
            {liveEvents.map((e, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    e.level === "warn" ? "bg-warn" : "bg-ok"
                  }`}
                  role="img"
                  aria-label={severityLabel(e.level)}
                />
                <div>
                  <p className="text-sm leading-snug text-navy">{e.text}</p>
                  <p className="text-xs text-muted">{e.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
