import { cn } from "@/lib/utils";
import type { FlywheelStep } from "@/lib/ledger-data";

type FlywheelRingProps = {
  steps: FlywheelStep[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
};

function polar(cx: number, cy: number, r: number, i: number, n: number) {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

export function FlywheelRing({ steps, active, onSelect, label }: FlywheelRingProps) {
  const n = steps.length;
  const cx = 160;
  const cy = 160;
  const r = 118;
  const inner = 72;
  const step = steps[active];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-72">
      <svg viewBox="0 0 320 320" className="size-full" role="img" aria-label={label}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          className="stroke-border"
          strokeWidth="1"
        />
        <circle
          cx={cx}
          cy={cy}
          r={inner}
          fill="none"
          className="stroke-border"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        {steps.map((item, i) => {
          const p = polar(cx, cy, r, i, n);
          const isActive = i === active;
          const coupled = Boolean(item.coupling);
          return (
            <circle
              key={item.id}
              cx={p.x}
              cy={p.y}
              r={isActive ? 10 : coupled ? 7 : 5.5}
              className={cn(
                isActive ? "fill-accent" : coupled ? "fill-foreground" : "fill-muted",
              )}
            />
          );
        })}
        <text
          x={cx}
          y={cy - 10}
          textAnchor="middle"
          className="fill-subtle"
          style={{ fontSize: 9, letterSpacing: "0.2em" }}
        >
          {label}
        </text>
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          className="fill-foreground"
          style={{
            fontSize: step.label.length > 8 ? 13 : 16,
            fontFamily: "IBM Plex Mono, ui-monospace, monospace",
            letterSpacing: "0.08em",
          }}
        >
          {step.label}
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0">
        {steps.map((item, i) => {
          const p = polar(cx, cy, r, i, n);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(i)}
              className="pointer-events-auto absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${(p.x / 320) * 100}%`,
                top: `${(p.y / 320) * 100}%`,
              }}
              aria-label={`${item.label}${item.coupling ? ", coupling point" : ""}`}
              aria-pressed={i === active}
            />
          );
        })}
      </div>
    </div>
  );
}
