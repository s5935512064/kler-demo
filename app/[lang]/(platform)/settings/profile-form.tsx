"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/app/_components/ui";
import { saveProfile, type ProfileState } from "./actions";

const fieldClass =
  "mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-galaxy focus-visible:ring-2 focus-visible:ring-galaxy/40";

function SubmitButton({ label, saving }: { label: string; saving: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? saving : label}
    </Button>
  );
}

export function ProfileForm({
  defaultName,
  defaultEmail,
  labels,
}: {
  defaultName: string;
  defaultEmail: string;
  labels: {
    fullName: string;
    email: string;
    save: string;
    saving: string;
    saved: string;
  };
}) {
  const [state, formAction] = useActionState<ProfileState, FormData>(
    saveProfile,
    { ok: false },
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="fullname" className="text-sm font-medium text-navy">
          {labels.fullName}
        </label>
        <input
          id="fullname"
          name="fullname"
          required
          autoComplete="name"
          defaultValue={defaultName}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-navy">
          {labels.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={defaultEmail}
          className={fieldClass}
        />
      </div>
      <div className="flex items-center gap-3">
        <SubmitButton label={labels.save} saving={labels.saving} />
        {state.ok && (
          <p
            role="status"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ok-700"
          >
            {labels.saved}
          </p>
        )}
      </div>
    </form>
  );
}
