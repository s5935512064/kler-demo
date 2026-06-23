"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "./actions";
import { Button } from "@/app/_components/ui";
import { Icon } from "@/app/_components/icons";

const initial: ContactState = { ok: false, message: "" };

export type ContactLabels = {
  lang: string;
  name: string;
  namePlaceholder: string;
  email: string;
  message: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
};

function SubmitButton({ send, sending }: { send: string; sending: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" icon="arrow" disabled={pending} className="w-full">
      {pending ? sending : send}
    </Button>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/70 focus:border-galaxy";

export function ContactForm({ labels }: { labels: ContactLabels }) {
  const [state, formAction] = useActionState(submitContact, initial);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="lang" value={labels.lang} />
      <div>
        <label htmlFor="name" className="text-sm font-medium text-navy">
          {labels.name}
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={fieldClass}
          placeholder={labels.namePlaceholder}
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
          autoComplete="email"
          className={fieldClass}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={fieldClass}
          placeholder={labels.messagePlaceholder}
        />
      </div>

      {state.message && (
        <p
          role="status"
          className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${
            state.ok ? "bg-mint-soft text-ok" : "bg-down/10 text-down"
          }`}
        >
          <Icon name={state.ok ? "check" : "bell"} size={16} />
          {state.message}
        </p>
      )}

      <SubmitButton send={labels.send} sending={labels.sending} />
    </form>
  );
}
