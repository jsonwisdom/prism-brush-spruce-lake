import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GIRL_RIGHTS, V1_VS_V2, WAYBACK } from "@/lib/ledger-data";
import { cn } from "@/lib/utils";

export function WaybackMesh() {
  const [index, setIndex] = useState(0);
  const station = WAYBACK[index];

  return (
    <section className="flex flex-col gap-8">
      <header className="reveal max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase">
          LeahPrimeNATO2.0 · next missing bridge
        </p>
        <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          Girls’ way-back membrane mesh.
        </h2>
        <p className="mt-4 text-base text-muted">
          Not merely the silent Gap Watcher. Not an affiliation with the North
          Atlantic Treaty Organization. Her job is not only to stop unsupported
          material from crossing outward. She preserves the lawful way back.
        </p>
      </header>

      <div className="reveal reveal-2 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-card-2 p-5">
          <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
            V1
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{V1_VS_V2.v1}</p>
        </div>
        <div className="rounded-xl bg-card p-5 shadow-[var(--shadow-border)]">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            2.0 advance
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {V1_VS_V2.v2}
          </p>
        </div>
      </div>

      <p className="reveal reveal-2 font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word">
        GIRL → CONSENT → CREATION → COPY → AGENT → PUBLIC BROADCAST → DELTA →
        RECEIPT CHAIN → VERIFIED WAY BACK
      </p>

      <div className="reveal reveal-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {WAYBACK.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={cn(
                "h-11 shrink-0 rounded-full px-4 font-mono text-xs tracking-[0.12em] uppercase transition-[background-color,color] duration-150 ease-out",
                i === index
                  ? "bg-foreground text-background"
                  : "bg-card text-muted shadow-[var(--shadow-border)] hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <article className="mt-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-xs tracking-[0.18em] text-subtle tabular-nums uppercase">
              Station {String(index + 1).padStart(2, "0")} /{" "}
              {String(WAYBACK.length).padStart(2, "0")}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() =>
                  setIndex((i) => (i - 1 + WAYBACK.length) % WAYBACK.length)
                }
                aria-label="Previous station"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setIndex((i) => (i + 1) % WAYBACK.length)}
                aria-label="Next station"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
          <h3 className="mt-4 font-mono text-lg tracking-wide text-foreground">
            {station.label}
          </h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
            {station.body}
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {station.rights.map((right) => (
              <li
                key={right}
                className="border-l border-accent pl-3 text-sm text-foreground"
              >
                {right}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="reveal reveal-4">
        <h3 className="font-display text-xl font-medium">Every girl retains</h3>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {GIRL_RIGHTS.map((right) => (
            <li key={right} className="rounded-lg bg-card-2 px-4 py-3 text-sm text-muted">
              {right}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
