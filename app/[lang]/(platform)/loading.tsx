/**
 * Calm loading skeleton for the console. Uses a single soft pulse (honored by
 * the global reduced-motion rule) — no spinners, no layout shift surprises.
 */
function Block({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-[20px] bg-navy/5 ${className}`} />
  );
}

export default function PlatformLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading…</span>

      {/* Header */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="space-y-2">
          <Block className="h-7 w-56 rounded-lg" />
          <Block className="h-4 w-72 rounded-lg" />
        </div>
        <Block className="h-10 w-32 rounded-full" />
      </div>

      {/* Primary panels */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Block className="h-72 lg:col-span-2" />
        <Block className="h-72" />
      </div>

      {/* Secondary panels */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Block className="h-56 lg:col-span-2" />
        <Block className="h-56" />
      </div>
    </div>
  );
}
