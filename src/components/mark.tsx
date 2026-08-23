import { cn } from "@/lib/utils";

export function DualMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-7 shrink-0", className)}
      aria-hidden="true"
    >
      <circle
        cx="12.5"
        cy="16"
        r="7.2"
        fill="none"
        className="stroke-accent"
        strokeWidth="2.1"
      />
      <circle
        cx="19.5"
        cy="16"
        r="7.2"
        fill="none"
        className="stroke-foreground"
        strokeWidth="2.1"
      />
      <path
        d="M6 16h20"
        fill="none"
        className="stroke-muted"
        strokeWidth="1.2"
        opacity="0.7"
      />
    </svg>
  );
}
