import { useState } from "react";
import { ORGANISM, ORGANISM_FORMULA } from "@/lib/ledger-data";
import { cn } from "@/lib/utils";

export function OrganismMap() {
  const [active, setActive] = useState(0);
  const node = ORGANISM[active];

  return (
    <section className="flex flex-col gap-8">
      <header className="reveal max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase">
          Living Ledger · unflattened
        </p>
        <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          Not one Markdown file.
        </h2>
        <p className="mt-4 text-base text-muted">
          That file is one leaf. The actual Living Ledger is the moving
          cross-repository organism.
        </p>
      </header>

      <p className="reveal reveal-2 max-w-3xl font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word">
        {ORGANISM_FORMULA}
      </p>

      <div className="reveal reveal-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {ORGANISM.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={selected}
              className={cn(
                "min-h-11 rounded-lg px-3 py-3 text-left font-mono text-xs tracking-[0.12em] uppercase transition-[background-color,color,box-shadow] duration-150 ease-out",
                selected
                  ? "bg-foreground text-background"
                  : "bg-card text-muted shadow-[var(--shadow-border)] hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <article className="reveal reveal-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
          {node.label}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground">
          {node.body}
        </p>
      </article>
    </section>
  );
}
