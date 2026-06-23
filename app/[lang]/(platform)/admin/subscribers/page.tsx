import type { Metadata } from "next";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { StatusPill, Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { recentSubscribers } from "@/app/_lib/mock-data";

export const metadata: Metadata = {
  title: "Admin · Subscribers",
  robots: { index: false, follow: false },
};

const statusMap = {
  active: "ok",
  past_due: "warn",
  canceled: "down",
} as const;

export default function SubscribersPage() {
  const active = recentSubscribers.filter((s) => s.status === "active").length;
  const pastDue = recentSubscribers.filter(
    (s) => s.status === "past_due",
  ).length;

  return (
    <>
      <PageHeader
        title="Subscribers"
        subtitle="Manage subscriber accounts, plans and billing status."
        action={
          <Button icon="search" variant="secondary">
            Search subscribers
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total subscribers" value="48,210" icon="users" />
        <StatCard label="Active" value={`${active} shown`} icon="check" />
        <StatCard label="Past due" value={`${pastDue} shown`} icon="bell" />
        <StatCard
          label="New (7d)"
          value="1,204"
          delta="+8.2%"
          trend="up"
          icon="chart"
        />
      </div>

      <Panel title="Recent subscribers">
        {/* Filter chips (visual) */}
        <div className="mb-4 flex flex-wrap gap-2">
          {["All", "Active", "Past due", "Canceled", "Family", "Plus"].map(
            (f, i) => (
              <button
                key={f}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  i === 0
                    ? "bg-galaxy text-white"
                    : "bg-navy/5 text-navy-soft hover:bg-navy/10"
                }`}
              >
                {f}
              </button>
            ),
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted">
                <th className="pb-3 font-semibold">Subscriber</th>
                <th className="pb-3 font-semibold">Plan</th>
                <th className="pb-3 font-semibold">MRR</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentSubscribers.map((s) => (
                <tr key={s.email}>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lavender-soft text-xs font-semibold text-galaxy-700">
                        {s.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="font-medium text-navy">{s.name}</p>
                        <p className="text-xs text-muted">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-navy">{s.plan}</td>
                  <td className="py-3 text-navy">${s.mrr}/mo</td>
                  <td className="py-3">
                    <StatusPill
                      status={statusMap[s.status]}
                      label={s.status.replace("_", " ")}
                    />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-navy/5 hover:text-navy"
                      aria-label={`Manage ${s.name}`}
                    >
                      <Icon name="gear" size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
