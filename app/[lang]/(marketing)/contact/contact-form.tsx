"use client";

import { useActionState, useEffect, useRef } from "react";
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
  "mt-1.5 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-navy transition-colors placeholder:text-muted focus:border-galaxy focus:outline-none focus:ring-2 focus:ring-galaxy focus:ring-offset-1";

export function ContactForm({ labels }: { labels: ContactLabels }) {
  const [state, formAction] = useActionState(submitContact, initial);
  const messageRef = useRef<HTMLParagraphElement>(null);

  // Move focus to the result message on each submit response so screen-reader
  // and keyboard users are taken straight to the outcome.
  useEffect(() => {
    if (state.message) messageRef.current?.focus();
  }, [state]);

  // On an error response, fields are likely the cause; flag them invalid and
  // point at the shared message via aria-describedby.
  const invalid = Boolean(state.message) && !state.ok;
  const describedBy = state.message ? "contact-feedback" : undefined;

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
          required
          aria-required="true"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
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
          required
          aria-required="true"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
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
          required
          aria-required="true"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={fieldClass}
          placeholder={labels.messagePlaceholder}
        />
      </div>

      {state.message && (
        <p
          id="contact-feedback"
          ref={messageRef}
          tabIndex={-1}
          role={state.ok ? "status" : "alert"}
          aria-live={state.ok ? "polite" : "assertive"}
          className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium outline-none ${
            state.ok ? "bg-mint-soft text-ok-700" : "bg-down/10 text-down-700"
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
