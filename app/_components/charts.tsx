/**
 * Lightweight, dependency-free SVG charts. All server-rendered so they add
 * zero client JS. Brand palette only.
 */

export function Sparkline({
  data,
  width = 320,
  height = 72,
  className = "",
  label,
}: {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
  /** Accessible description; defaults to the line's actual direction. */
  label?: string;
}) {
  if (data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = width / Math.max(1, data.length - 1);
  const pts = data.map((d, i) => {
    const x = i * stepX;
    const y = height - ((d - min) / range) * (height - 8) - 4;
    return [x, y] as const;
  });
  const line = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `${pts[0][0]},${height} ${line} ${pts[pts.length - 1][0]},${height}`;
  const last = data[data.length - 1];
  const first = data[0];
  const trend = last > first ? "rising" : last < first ? "falling" : "flat";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full text-galaxy ${className}`}
      role="img"
      aria-label={label ?? `Trend, ${trend}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#spark-fill)" />
      <polyline
        points={line}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BarChart({
  data,
  height = 200,
}: {
  data: { month: string; value: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div
      className="flex items-end gap-2"
      style={{ height }}
      role="img"
      aria-label="Monthly recurring revenue over 12 months"
    >
      {data.map((d) => (
        <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg bg-galaxy transition-all"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`${d.month}: $${d.value}k`}
            />
          </div>
          <span className="text-[10px] text-muted">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({
  data,
  size = 168,
}: {
  data: { name: string; share: number; color: string }[];
  size?: number;
}) {
  const stroke = 22;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;

  // Preceding-segment length sum, computed purely (no render-time mutation).
  const offsetFor = (i: number) =>
    data.slice(0, i).reduce((sum, d) => sum + (d.share / 100) * circ, 0);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Subscription plan mix"
    >
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        {data.map((d, i) => {
          const len = (d.share / 100) * circ;
          return (
            <circle
              key={d.name}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offsetFor(i)}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function ProgressBar({
  value,
  max = 100,
  tone = "galaxy",
}: {
  value: number;
  max?: number;
  tone?: "galaxy" | "mint" | "warn";
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const bg =
    tone === "mint" ? "bg-mint" : tone === "warn" ? "bg-warn" : "bg-galaxy";
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-navy/10"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className={`h-full rounded-full ${bg}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
