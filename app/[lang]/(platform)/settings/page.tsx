import type { Metadata } from "next";
import { PageHeader, Panel } from "@/app/_components/platform-ui";
import { Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";
import { currentUser } from "@/app/_lib/mock-data";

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
        <span className="h-6 w-11 rounded-full bg-navy/15 transition-colors peer-checked:bg-galaxy" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

const family = [
  { name: "Aria Chen", role: "Owner", initials: "AC" },
  { name: "David Chen", role: "Member", initials: "DC" },
  { name: "Grandpa Chen", role: "Care recipient", initials: "GC" },
];

const fieldClass =
  "mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-galaxy";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your account, family and preferences."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile */}
        <Panel title="Profile">
          <div className="mb-5 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-galaxy to-mint text-lg font-semibold text-white">
              {currentUser.initials}
            </span>
            <div>
              <p className="font-semibold text-navy">{currentUser.name}</p>
              <p className="text-sm text-muted">
                Member since {currentUser.joined}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="fullname"
                className="text-sm font-medium text-navy"
              >
                Full name
              </label>
              <input
                id="fullname"
                defaultValue={currentUser.name}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email2" className="text-sm font-medium text-navy">
                Email
              </label>
              <input
                id="email2"
                type="email"
                defaultValue={currentUser.email}
                className={fieldClass}
              />
            </div>
            <Button>Save changes</Button>
          </div>
        </Panel>

        {/* Family */}
        <Panel
          title="Family members"
          action={
            <button className="inline-flex items-center gap-1 text-sm font-semibold text-galaxy-700 hover:underline">
              <Icon name="users" size={16} /> Invite
            </button>
          }
        >
          <ul className="divide-y divide-border">
            {family.map((m) => (
              <li key={m.name} className="flex items-center gap-3 py-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lavender-soft text-sm font-semibold text-galaxy-700">
                  {m.initials}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{m.name}</p>
                  <p className="text-xs text-muted">{m.role}</p>
                </div>
                <button className="text-sm text-muted hover:text-navy">
                  Manage
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Notifications */}
        <Panel title="Notifications">
          <div className="divide-y divide-border">
            <Toggle
              label="Emergency alerts"
              desc="Falls & distress detected by KLER"
              defaultChecked
            />
            <Toggle
              label="Medication reminders"
              desc="Daily dose schedule notifications"
              defaultChecked
            />
            <Toggle
              label="Weekly family digest"
              desc="A gentle summary every Sunday"
              defaultChecked
            />
            <Toggle
              label="Product updates"
              desc="New companion features & tips"
            />
          </div>
        </Panel>

        {/* Accessibility */}
        <Panel title="Accessibility">
          <div className="divide-y divide-border">
            <Toggle
              label="Large text"
              desc="Increase text size across the app"
            />
            <Toggle
              label="High contrast"
              desc="Boost contrast for readability"
            />
            <Toggle
              label="Voice navigation"
              desc="Navigate KLER by voice"
              defaultChecked
            />
            <Toggle label="Reduce motion" desc="Minimise animations" />
          </div>
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-mint-soft px-3 py-2 text-xs font-medium text-ok">
            <Icon name="shield" size={14} /> KLER meets WCAG AA accessibility
            standards.
          </p>
        </Panel>
      </div>
    </>
  );
}
