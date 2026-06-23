import type { Metadata } from "next";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { Sparkline } from "@/app/_components/charts";
import { StatusPill } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { systemServices } from "@/app/_lib/mock-data";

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

export default function SystemHealthPage() {
  const degraded = systemServices.filter((s) => s.status !== "ok").length;

  return (
    <>
      <PageHeader
        title="System health"
        subtitle="Service uptime, latency and incident history."
        action={
          <StatusPill
            status={degraded ? "warn" : "ok"}
            label={degraded ? `${degraded} degraded` : "All operational"}
          />
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Services"
          value={String(systemServices.length)}
          icon="server"
        />
        <StatCard label="Avg uptime (30d)" value="99.94%" icon="shield" />
        <StatCard label="Open incidents" value={String(degraded)} icon="bell" />
        <StatCard
          label="Error rate"
          value="0.04%"
          delta="-0.01%"
          trend="up"
          icon="pulse"
        />
      </div>

      <Panel title="Services" className="mb-6">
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
                  <p className="text-xs text-muted">uptime {s.uptime}</p>
                </div>
              </div>
              <div className="hidden sm:block">
                <Sparkline data={latencyTrend[s.name]} height={40} />
              </div>
              <div className="text-sm text-muted">{s.latency}</div>
              <div className="text-right">
                <StatusPill status={s.status} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Incident history">
        <ul className="space-y-3">
          {incidents.map((inc) => (
            <li
              key={inc.title}
              className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-moon p-4"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                    inc.status === "warn" ? "bg-warn" : "bg-ok"
                  }`}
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
                label={inc.status === "warn" ? "Investigating" : "Resolved"}
              />
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
