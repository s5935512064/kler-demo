import type { Metadata } from "next";
import { PageHeader, Panel, StatCard } from "@/app/_components/platform-ui";
import { BarChart, Donut, ProgressBar } from "@/app/_components/charts";
import { mrrSeries, planMix } from "@/app/_lib/mock-data";

export const metadata: Metadata = {
  title: "Admin · Revenue",
  robots: { index: false, follow: false },
};

const arpuByPlan = [
  { name: "Family", value: 29, share: 62 },
  { name: "Plus", value: 12, share: 31 },
  { name: "Companion", value: 0, share: 7 },
];

export default function RevenuePage() {
  const latest = mrrSeries[mrrSeries.length - 1].value;
  const prev = mrrSeries[mrrSeries.length - 2].value;
  const growth = (((latest - prev) / prev) * 100).toFixed(1);

  return (
    <>
      <PageHeader
        title="Revenue"
        subtitle="Recurring revenue, growth and plan economics."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="MRR"
          value={`$${latest}k`}
          delta={`+${growth}%`}
          trend="up"
          icon="chart"
        />
        <StatCard
          label="ARR (run-rate)"
          value={`$${(latest * 12).toLocaleString()}k`}
          icon="pulse"
        />
        <StatCard
          label="ARPU"
          value="$12.70"
          delta="+1.4%"
          trend="up"
          icon="card"
        />
        <StatCard
          label="LTV"
          value="$486"
          delta="+3.0%"
          trend="up"
          icon="heart"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="MRR growth" className="lg:col-span-2">
          <BarChart data={mrrSeries} height={240} />
          <p className="mt-3 text-xs text-muted">
            USD thousands · last 12 months
          </p>
        </Panel>

        <Panel title="Revenue by plan">
          <div className="flex flex-col items-center gap-5">
            <Donut data={planMix} />
            <ul className="w-full space-y-3">
              {arpuByPlan.map((p) => (
                <li key={p.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-navy">{p.name}</span>
                    <span className="text-muted">${p.value}/mo</span>
                  </div>
                  <ProgressBar value={p.share} tone="galaxy" />
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </>
  );
}
