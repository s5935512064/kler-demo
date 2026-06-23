import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { ProgressBar } from "@/app/_components/charts";
import { StatusPill, ButtonLink, Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { subscription, invoices } from "@/app/_lib/mock-data";
import { plans } from "@/app/_lib/plans";

export const metadata: Metadata = {
  title: "Billing & Subscription",
  robots: { index: false, follow: false },
};

export default function BillingPage() {
  return (
    <>
      <PageHeader
        title="Billing & subscription"
        subtitle="Manage your plan, payment method and invoices."
      />

      {/* Current plan */}
      <Panel className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-xl font-bold text-navy">
                {subscription.plan.name} plan
              </h2>
              <StatusPill
                status={subscription.status === "active" ? "ok" : "warn"}
                label={subscription.status === "active" ? "Active" : "Past due"}
              />
            </div>
            <p className="mt-1 text-sm text-muted">
              ${subscription.plan.price}/month · renews {subscription.renewsOn}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary">Cancel</Button>
            <ButtonLink href="#plans" variant="primary" icon="arrow">
              Change plan
            </ButtonLink>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-muted">
              <span>Family seats</span>
              <span>
                {subscription.seatsUsed}/{subscription.seatsTotal}
              </span>
            </div>
            <ProgressBar
              value={subscription.seatsUsed}
              max={subscription.seatsTotal}
            />
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-moon px-4 py-3">
            <Icon name="card" size={22} className="text-galaxy" />
            <div className="text-sm">
              <p className="font-semibold text-navy">
                {subscription.card.brand} ending {subscription.card.last4}
              </p>
              <p className="text-muted">Expires {subscription.card.exp}</p>
            </div>
            <button className="ml-auto text-sm font-semibold text-galaxy-700 hover:underline">
              Update
            </button>
          </div>
        </div>
      </Panel>

      {/* Plan options */}
      <h2
        id="plans"
        className="mb-3 scroll-mt-20 font-display text-lg font-semibold text-navy"
      >
        Available plans
      </h2>
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => {
          const current = p.id === subscription.plan.id;
          return (
            <div
              key={p.id}
              className={`rounded-[20px] border bg-white p-5 shadow-soft ${
                current
                  ? "border-galaxy ring-1 ring-galaxy/30"
                  : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-navy">
                  {p.name}
                </h3>
                {current && (
                  <span className="rounded-full bg-lavender-soft px-2.5 py-1 text-xs font-semibold text-galaxy-700">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-navy">
                ${p.price}
                <span className="text-sm font-normal text-muted">/mo</span>
              </p>
              <ul className="mt-4 space-y-2">
                {p.features.slice(0, 4).map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-navy-soft"
                  >
                    <Icon
                      name="check"
                      size={16}
                      className="mt-0.5 shrink-0 text-mint"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={current ? "secondary" : "primary"}
                disabled={current}
                className="mt-5 w-full"
              >
                {current ? "Current plan" : `Switch to ${p.name}`}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Invoices */}
      <Panel title="Invoices">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted">
                <th className="pb-3 font-semibold">Invoice</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="py-3 font-medium text-navy">{inv.id}</td>
                  <td className="py-3 text-muted">{inv.date}</td>
                  <td className="py-3 text-navy">${inv.amount}.00</td>
                  <td className="py-3">
                    <StatusPill
                      status={inv.status === "Paid" ? "ok" : "neutral"}
                      label={inv.status}
                    />
                  </td>
                  <td className="py-3 text-right">
                    <button className="text-sm font-semibold text-galaxy-700 hover:underline">
                      Download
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
