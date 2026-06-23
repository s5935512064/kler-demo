import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { Icon } from "@/app/_components/icons";
import { currentUser, familyMembers } from "@/app/_lib/mock-data";
import { isLocale, defaultLocale, type Locale } from "@/app/_lib/i18n";
import { getDictionary } from "@/app/_lib/dictionaries";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

function Toggle({
  label,
  desc,
  defaultChecked,
}: {
  label: string;
  desc: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span>
        <span className="block text-sm font-medium text-navy">{label}</span>
        <span className="block text-xs text-muted">{desc}</span>
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          type="checkbox"
          defaultChecked={defaultChecked}
          className="peer sr-only"
        />
        <span className="h-6 w-11 rounded-full bg-navy/15 transition-colors peer-checked:bg-galaxy peer-focus-visible:ring-2 peer-focus-visible:ring-galaxy peer-focus-visible:ring-offset-2" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = (await getDictionary(locale)).settings;

  const roleLabel: Record<(typeof familyMembers)[number]["role"], string> = {
    owner: dict.roleOwner,
    member: dict.roleMember,
    careRecipient: dict.roleCareRecipient,
  };

  return (
    <>
      <PageHeader title={dict.title} subtitle={dict.subtitle} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile */}
        <Panel title={dict.profile}>
          <div className="mb-5 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-galaxy to-mint text-lg font-semibold text-white">
              {currentUser.initials}
            </span>
            <div>
              <p className="font-semibold text-navy">{currentUser.name}</p>
              <p className="text-sm text-muted">
                {dict.memberSince.replace("{date}", currentUser.joined)}
              </p>
            </div>
          </div>
          <ProfileForm
            defaultName={currentUser.name}
            defaultEmail={currentUser.email}
            labels={{
              fullName: dict.fullName,
              email: dict.email,
              save: dict.save,
              saving: dict.saving,
              saved: dict.saved,
            }}
          />
        </Panel>

        {/* Family */}
        <Panel
          title={dict.family}
          action={
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-galaxy-700 hover:bg-lavender-soft"
            >
              <Icon name="users" size={16} /> {dict.invite}
            </button>
          }
        >
          <ul className="divide-y divide-border">
            {familyMembers.map((m) => (
              <li key={m.name} className="flex items-center gap-3 py-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lavender-soft text-sm font-semibold text-galaxy-700">
                  {m.initials}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{m.name}</p>
                  <p className="text-xs text-muted">{roleLabel[m.role]}</p>
                </div>
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-navy-soft hover:bg-navy/5 hover:text-navy"
                >
                  {dict.manage}
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Notifications */}
        <Panel title={dict.notifications}>
          <div className="divide-y divide-border">
            <Toggle
              label={dict.toggleEmergency}
              desc={dict.toggleEmergencyDesc}
              defaultChecked
            />
            <Toggle
              label={dict.toggleMedication}
              desc={dict.toggleMedicationDesc}
              defaultChecked
            />
            <Toggle
              label={dict.toggleDigest}
              desc={dict.toggleDigestDesc}
              defaultChecked
            />
            <Toggle label={dict.toggleUpdates} desc={dict.toggleUpdatesDesc} />
          </div>
        </Panel>

        {/* Accessibility */}
        <Panel title={dict.accessibility}>
          <div className="divide-y divide-border">
            <Toggle
              label={dict.toggleLargeText}
              desc={dict.toggleLargeTextDesc}
            />
            <Toggle
              label={dict.toggleContrast}
              desc={dict.toggleContrastDesc}
            />
            <Toggle
              label={dict.toggleVoice}
              desc={dict.toggleVoiceDesc}
              defaultChecked
            />
            <Toggle
              label={dict.toggleReduceMotion}
              desc={dict.toggleReduceMotionDesc}
            />
          </div>
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-mint-soft px-3 py-2 text-xs font-medium text-ok-700">
            <Icon name="shield" size={14} /> {dict.wcag}
          </p>
        </Panel>
      </div>
    </>
  );
}
