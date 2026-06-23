"use client";

import { useFormStatus } from "react-dom";
import { Icon } from "@/app/_components/icons";

export function SubmitButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-galaxy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-galaxy-600 disabled:pointer-events-none disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
      {!pending && <Icon name="arrow" size={18} />}
    </button>
  );
}
