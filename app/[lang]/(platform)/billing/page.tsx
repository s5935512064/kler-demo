import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { ProgressBar } from "@/app/_components/charts";
import { StatusPill, ButtonLink, Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { subscription, invoices } from "@/app/_lib/mock-data";
import { plans } from "@/app/_lib/plans";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { CancelButton } from "./cancel-button";

export const metadata: Metadata = {
  title: "Billing & Subscription",
  robots: { index: false, follow: false },
};

export default async function BillingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = (await getDictionary(locale)).billing;
  const free = locale === "th" ? "ฟรี" : "Free";
  const canceling = locale === "th" ? "กำลังยกเลิก…" : "Canceling…";

  const formatAmount = (amount: number) =>
    amount === 0 ? free : `$${amount}.00`;
  const statusLabel = (status: string) =>
    status === "Paid" ? dict.paid : status === "Trial" ? dict.trial : status;

  return (
    <>
      <PageHeader title={dict.title} subtitle={dict.subtitle} />

      {/* Current plan */}
      <Panel className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-xl font-bold text-navy">
                {subscription.plan.name} {dict.planSuffix}
              </h2>
              <StatusPill
                status={subscription.status === "active" ? "ok" : "warn"}
                label={
                  subscription.status === "active" ? dict.active : dict.pastDue
                }
              />
            </div>
            <p className="mt-1 text-sm text-muted">
              ${subscription.plan.price}
              {dict.perMonth} · {dict.renews} {subscription.renewsOn}
            </p>
          </div>
          <div className="flex gap-2">
            <CancelButton
              label={dict.cancel}
              pendingLabel={canceling}
              confirmText={dict.cancelConfirm}
            />
            <ButtonLink href="#plans" variant="primary" icon="arrow">
              {dict.changePlan}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-muted">
              <span>{dict.seats}</span>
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
                {subscription.card.brand} {dict.ending}{" "}
                {subscription.card.last4}
              </p>
              <p className="text-muted">
                {dict.expires} {subscription.card.exp}
              </p>
            </div>
            <button
              type="button"
              className="ml-auto inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-galaxy-700 hover:bg-lavender-soft"
            >
              {dict.update}
            </button>
          </div>
        </div>
      </Panel>

      {/* Plan options */}
      <h2
        id="plans"
        className="mb-3 scroll-mt-20 font-display text-lg font-semibold text-navy"
      >
        {dict.availablePlans}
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
                    {dict.current}
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-navy">
                ${p.price}
                <span className="text-sm font-normal text-muted">
                  {dict.perMonth}
                </span>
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
                {current
                  ? dict.currentPlan
                  : dict.switchTo.replace("{name}", p.name)}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Invoices */}
      <Panel title={dict.invoices}>
        {invoices.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            {dict.invoicesEmpty}
          </p>
        ) : (
          <>
            {/* Mobile: stacked cards */}
            <ul className="space-y-3 sm:hidden">
              {invoices.map((inv) => (
                <li
                  key={inv.id}
                  className="rounded-[16px] border border-border p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-navy">{inv.id}</span>
                    <StatusPill
                      status={inv.status === "Paid" ? "ok" : "neutral"}
                      label={statusLabel(inv.status)}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">{inv.date}</span>
                    <span className="text-navy">
                      {formatAmount(inv.amount)}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={dict.downloadAria.replace("{id}", inv.id)}
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-galaxy-700 hover:bg-lavender-soft"
                  >
                    <Icon name="arrow" size={16} className="rotate-90" />
                    {dict.download}
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop: table */}
            <div className="hidden sm:block">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-muted">
                    <th className="pb-3 font-semibold">{dict.colInvoice}</th>
                    <th className="pb-3 font-semibold">{dict.colDate}</th>
                    <th className="pb-3 font-semibold">{dict.colAmount}</th>
                    <th className="pb-3 font-semibold">{dict.colStatus}</th>
                    <th className="pb-3 text-right font-semibold">
                      {dict.colReceipt}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-3 font-medium text-navy">{inv.id}</td>
                      <td className="py-3 text-muted">{inv.date}</td>
                      <td className="py-3 text-navy">
                        {formatAmount(inv.amount)}
                      </td>
                      <td className="py-3">
                        <StatusPill
                          status={inv.status === "Paid" ? "ok" : "neutral"}
                          label={statusLabel(inv.status)}
                        />
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          aria-label={dict.downloadAria.replace("{id}", inv.id)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-galaxy-700 hover:bg-lavender-soft"
                        >
                          {dict.download}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Panel>
    </>
  );
}
