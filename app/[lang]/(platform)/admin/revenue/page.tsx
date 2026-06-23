import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { BarChart, Donut, ProgressBar } from "@/app/_components/charts";
import { mrrSeries, planEconomics } from "@/app/_lib/mock-data";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { getSession, can } from "@/app/_lib/auth";

export const metadata: Metadata = {
  title: "Admin · Revenue",
  robots: { index: false, follow: false },
};

export default async function RevenuePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;

  // Granular guard: revenue requires view_revenue.
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!can(session.role, "view_revenue")) redirect(`/${locale}/dashboard`);

  const dict = (await getDictionary(locale)).admin;
  const latest = mrrSeries[mrrSeries.length - 1].value;
  const prev = mrrSeries[mrrSeries.length - 2].value;
  const growth = (((latest - prev) / prev) * 100).toFixed(1);

  // Donut and the per-plan list are both driven by revenueShare so they agree.
  const donutData = planEconomics.map((p) => ({
    name: p.name,
    share: p.revenueShare,
    color: p.color,
  }));

  return (
    <>
      <PageHeader title={dict.revenueTitle} subtitle={dict.revenueSubtitle} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={dict.mrr}
          value={`$${latest}k`}
          delta={`+${growth}%`}
          trend="up"
          icon="chart"
        />
        <StatCard
          label={dict.arr}
          value={`$${(latest * 12).toLocaleString()}k`}
          icon="pulse"
        />
        <StatCard
          label={dict.arpu}
          value="$12.70"
          delta="+1.4%"
          trend="up"
          icon="card"
        />
        <StatCard
          label={dict.ltv}
          value="$486"
          delta="+3.0%"
          trend="up"
          icon="heart"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title={dict.mrrGrowth} className="lg:col-span-2">
          <BarChart data={mrrSeries} height={240} />
          <p className="mt-3 text-xs text-muted">{dict.mrrCaption}</p>
        </Panel>

        <Panel title={dict.revenueByPlan}>
          <div className="flex flex-col items-center gap-5">
            <Donut data={donutData} />
            <ul className="w-full space-y-3">
              {planEconomics.map((p) => (
                <li key={p.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="inline-flex items-center gap-2 text-navy">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: p.color }}
                        aria-hidden
                      />
                      {p.name}
                    </span>
                    <span className="text-muted">
                      ${p.arpu}
                      {dict.perMonth} · {p.revenueShare}%
                    </span>
                  </div>
                  <ProgressBar value={p.revenueShare} tone="galaxy" />
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </>
  );
}
