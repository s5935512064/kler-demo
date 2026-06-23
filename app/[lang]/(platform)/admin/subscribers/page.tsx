import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { StatusPill, Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { recentSubscribers } from "@/app/_lib/mock-data";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { getSession, can } from "@/app/_lib/auth";

export const metadata: Metadata = {
  title: "Admin · Subscribers",
  robots: { index: false, follow: false },
};

const statusMap = {
  active: "ok",
  past_due: "warn",
  canceled: "down",
} as const;

export default async function SubscribersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  // Granular guard: requires manage_subscribers.
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!can(session.role, "manage_subscribers")) {
    redirect(`/${locale}/dashboard`);
  }

  const dict = (await getDictionary(locale)).admin;
  const active = recentSubscribers.filter((s) => s.status === "active").length;
  const pastDue = recentSubscribers.filter(
    (s) => s.status === "past_due",
  ).length;

  const statusLabel: Record<
    (typeof recentSubscribers)[number]["status"],
    string
  > = {
    active: dict.statusActive,
    past_due: dict.statusPastDue,
    canceled: dict.statusCanceled,
  };

  // Demo filter chips (no real filtering). "All" is the active selection.
  const filters = [
    dict.filterAll,
    dict.filterActive,
    dict.filterPastDue,
    dict.filterCanceled,
    dict.filterFamily,
    dict.filterPlus,
  ];

  return (
    <>
      <PageHeader
        title={dict.subscribersTitle}
        subtitle={dict.subscribersSubtitle}
        action={
          <Button icon="search" variant="secondary" type="button">
            {dict.searchSubscribers}
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={dict.totalSubscribers} value="48,210" icon="users" />
        <StatCard
          label={dict.statusActive}
          value={dict.shown.replace("{count}", String(active))}
          icon="check"
        />
        <StatCard
          label={dict.statusPastDue}
          value={dict.shown.replace("{count}", String(pastDue))}
          icon="bell"
        />
        <StatCard
          label={dict.new7d}
          value="1,204"
          delta="+8.2%"
          trend="up"
          icon="chart"
        />
      </div>

      <Panel title={dict.recentSubscribers}>
        {/* Demo filter group */}
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label={dict.recentSubscribers}
        >
          {filters.map((f, i) => (
            <button
              key={f}
              type="button"
              aria-pressed={i === 0}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                i === 0
                  ? "bg-galaxy text-white"
                  : "bg-navy/5 text-navy-soft hover:bg-navy/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted">
                <th className="pb-3 font-semibold">{dict.colSubscriber}</th>
                <th className="pb-3 font-semibold">{dict.colPlan}</th>
                <th className="pb-3 font-semibold">{dict.colMrr}</th>
                <th className="pb-3 font-semibold">{dict.colStatus}</th>
                <th className="pb-3 text-right font-semibold">
                  {dict.colActions}
                </th>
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
                  <td className="py-3 text-navy">
                    ${s.mrr}
                    {dict.perMonth}
                  </td>
                  <td className="py-3">
                    <StatusPill
                      status={statusMap[s.status]}
                      label={statusLabel[s.status]}
                    />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-navy/5 hover:text-navy"
                      aria-label={dict.manageAria.replace("{name}", s.name)}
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
