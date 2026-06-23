"use client";

import { useState } from "react";
import { Button } from "@/app/_components/ui";

/**
 * Demo cancel control: confirms with the user, then shows a brief pending
 * state. No real mutation runs (demo), but the UX mirrors a real flow.
 */
export function CancelButton({
  label,
  pendingLabel,
  confirmText,
}: {
  label: string;
  pendingLabel: string;
  confirmText: string;
}) {
  const [pending, setPending] = useState(false);

  return (
    <Button
      variant="secondary"
      disabled={pending}
      onClick={() => {
        if (!window.confirm(confirmText)) return;
        setPending(true);
      }}
    >
      {pending ? pendingLabel : label}
    </Button>
  );
}
