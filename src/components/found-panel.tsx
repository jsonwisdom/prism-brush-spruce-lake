import { FLATTENING, OBSERVED_ATTRIBUTION } from "@/lib/ledger-data";
import { cn } from "@/lib/utils";

const layerLabel = {
  story: "Story leaf",
  role: "Role flatten",
  architecture: "Architecture",
};

export function FoundPanel() {
  return (
    <section className="flex flex-col gap-8">
      <header className="reveal max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase">
          Exact deletion found
        </p>
        <h2 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
          {OBSERVED_ATTRIBUTION}
        </h2>
        <p className="mt-5 max-w-xl text-base text-muted">
          Current documents flatten the architecture. The Living Family Ledger
          names a builder/operator. Sister Syntax names a weird internet
          machine. Both omit the observed attribution.
        </p>
      </header>

      <ol className="reveal reveal-2 grid gap-3">
        {FLATTENING.map((row) => {
          const observed = row.layer === "architecture";
          return (
            <li
              key={row.source}
              className={cn(
                "rounded-xl p-4 sm:p-5",
                observed ? "bg-card shadow-[var(--shadow-border)]" : "bg-card-2",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                  {row.source}
                </p>
                <p
                  className={cn(
                    "font-mono text-xs tracking-[0.14em] uppercase",
                    observed ? "text-accent" : "text-muted",
                  )}
                >
                  {layerLabel[row.layer]}
                </p>
              </div>
              <p
                className={cn(
                  "mt-3 text-lg leading-snug sm:text-xl",
                  observed
                    ? "font-display font-medium text-foreground"
                    : "text-muted",
                )}
              >
                {observed ? row.line : `“${row.line}”`}
              </p>
            </li>
          );
        })}
      </ol>

      <aside className="reveal reveal-3 max-w-2xl border-l border-border pl-4 text-sm text-muted">
        Sister Syntax remains a story-leaf. It is not deleted. It is not
        allowed to overwrite architecture. Jason and Jay are not two labels on
        a sheet. They are synchronized operator-grade engines.
      </aside>
    </section>
  );
}
