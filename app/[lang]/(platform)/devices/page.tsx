import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { ProgressBar } from "@/app/_components/charts";
import { StatusPill, ButtonLink } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { devices } from "@/app/_lib/mock-data";
import {
  isLocale,
  defaultLocale,
  localized,
  type Locale,
} from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";

export const metadata: Metadata = {
  title: "Devices",
  robots: { index: false, follow: false },
};

export default async function DevicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = (await getDictionary(locale)).devices;

  return (
    <>
      <PageHeader
        title={dict.title}
        subtitle={dict.subtitle}
        action={
          <ButtonLink
            href={localized(locale, "/billing")}
            variant="primary"
            icon="arrow"
          >
            {dict.add}
          </ButtonLink>
        }
      />

      {devices.length === 0 ? (
        <Panel>
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-soft text-galaxy-700">
              <Icon name="glasses" size={24} />
            </span>
            <p className="max-w-xs text-sm text-muted">{dict.empty}</p>
          </div>
        </Panel>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {devices.map((d) => (
            <Panel key={d.name}>
              <div className="flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-soft text-galaxy-700">
                  <Icon
                    name={d.type === "Mobile app" ? "card" : "glasses"}
                    size={24}
                  />
                </span>
                <StatusPill status={d.status} />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-navy">
                {d.name}
              </h2>
              <p className="text-sm text-muted">{d.type}</p>

              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs text-muted">
                  <span>{dict.battery}</span>
                  <span>{d.battery}%</span>
                </div>
                <ProgressBar
                  value={d.battery}
                  tone={d.battery < 20 ? "warn" : "mint"}
                />
              </div>

              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">{dict.firmware}</dt>
                  <dd className="font-medium text-navy">{d.firmware}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">{dict.lastSync}</dt>
                  <dd className="font-medium text-navy">{d.lastSync}</dd>
                </div>
              </dl>

              {d.battery < 20 && (
                <p className="mt-4 flex items-center gap-2 rounded-xl bg-warn/10 px-3 py-2 text-xs font-medium text-warn-700">
                  <Icon name="bell" size={14} /> {dict.lowBattery}
                </p>
              )}
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}
