import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { Sparkline } from "@/app/_components/charts";
import { StatusPill } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { systemServices } from "@/app/_lib/mock-data";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { getSession, can } from "@/app/_lib/auth";

export const metadata: Metadata = {
  title: "Admin · System Health",
  robots: { index: false, follow: false },
};

// Per-service latency trend (ms) for the row sparklines.
const latencyTrend: Record<string, number[]> = {
  "Companion API": [108, 110, 112, 109, 114, 112, 111],
  "Vision pipeline": [235, 240, 250, 244, 238, 240, 242],
  "Smart Glasses sync": [300, 320, 360, 388, 372, 388, 395],
  "Billing service": [86, 88, 90, 87, 88, 85, 88],
  "Notification service": [60, 64, 62, 66, 64, 63, 64],
};

const incidents = [
  {
    title: "Elevated sync latency — AP-Southeast",
    service: "Smart Glasses sync",
    status: "warn" as const,
    time: "Ongoing · started 11:58",
  },
  {
    title: "Vision pipeline auto-scaled up",
    service: "Vision pipeline",
    status: "ok" as const,
    time: "Resolved · 09:21",
  },
];

export default async function SystemHealthPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  // Granular guard: requires view_system.
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!can(session.role, "view_system")) redirect(`/${locale}/dashboard`);

  const dict = (await getDictionary(locale)).admin;
  const degraded = systemServices.filter((s) => s.status !== "ok").length;

  return (
    <>
      <PageHeader
        title={dict.systemTitle}
        subtitle={dict.systemSubtitle}
        action={
          <StatusPill
            status={degraded ? "warn" : "ok"}
            label={
              degraded
                ? dict.degraded.replace("{count}", String(degraded))
                : dict.allOperational
            }
          />
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={dict.services}
          value={String(systemServices.length)}
          icon="server"
        />
        <StatCard label={dict.avgUptime} value="99.94%" icon="shield" />
        <StatCard
          label={dict.openIncidents}
          value={String(degraded)}
          icon="bell"
        />
        <StatCard
          label={dict.errorRate}
          value="0.04%"
          delta="-0.01%"
          trend="up"
          icon="pulse"
        />
      </div>

      <Panel title={dict.services} className="mb-6">
        <ul className="divide-y divide-border">
          {systemServices.map((s) => (
            <li
              key={s.name}
              className="grid grid-cols-2 items-center gap-4 py-4 sm:grid-cols-4"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-soft text-galaxy-700">
                  <Icon name="server" size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{s.name}</p>
                  <p className="text-xs text-muted">
                    {dict.uptimeLabel.replace("{value}", s.uptime)}
                  </p>
                </div>
              </div>
              <div className="hidden sm:block">
                <Sparkline
                  data={latencyTrend[s.name]}
                  height={40}
                  label={dict.latencyTrendAria.replace("{name}", s.name)}
                />
              </div>
              <div className="text-sm text-muted">{s.latency}</div>
              <div className="text-right">
                <StatusPill status={s.status} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={dict.incidentHistory}>
        <ul className="divide-y divide-border">
          {incidents.map((inc) => (
            <li
              key={inc.title}
              className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                    inc.status === "warn" ? "bg-warn" : "bg-ok"
                  }`}
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-semibold text-navy">{inc.title}</p>
                  <p className="text-xs text-muted">
                    {inc.service} · {inc.time}
                  </p>
                </div>
              </div>
              <StatusPill
                status={inc.status}
                label={
                  inc.status === "warn" ? dict.investigating : dict.resolved
                }
              />
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
