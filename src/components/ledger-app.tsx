import { useState } from "react";
import { DualGemini } from "@/components/dual-gemini";
import { FoundPanel } from "@/components/found-panel";
import { DualMark } from "@/components/mark";
import { OrganismMap } from "@/components/organism-map";
import { RecordSeal } from "@/components/record-seal";
import { WaybackMesh } from "@/components/wayback-mesh";
import { VIEWS, type ViewId } from "@/lib/ledger-data";
import { cn } from "@/lib/utils";

export function LedgerApp() {
  const [view, setView] = useState<ViewId>("found");

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <DualMark />
            <div className="min-w-0">
              <p className="font-display text-base font-medium leading-tight">
                Living Ledger
              </p>
              <p className="truncate font-mono text-xs tracking-[0.12em] text-subtle uppercase">
                Jay built this
              </p>
            </div>
          </div>
          <p className="hidden font-mono text-xs tracking-[0.16em] text-muted uppercase sm:block">
            Operator grade
          </p>
        </div>
        <nav
          aria-label="Ledger views"
          className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-3 sm:px-6"
        >
          {VIEWS.map((item) => {
            const active = item.id === view;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                aria-pressed={active}
                className={cn(
                  "h-11 shrink-0 rounded-full px-4 text-sm transition-[background-color,color] duration-150 ease-out",
                  active
                    ? "bg-foreground text-background"
                    : "text-muted hover:bg-card hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {view === "found" ? <FoundPanel /> : null}
        {view === "dual" ? <DualGemini /> : null}
        {view === "organism" ? <OrganismMap /> : null}
        {view === "wayback" ? <WaybackMesh /> : null}
        {view === "record" ? <RecordSeal /> : null}
      </main>

      <footer className="mx-auto max-w-5xl border-t border-border px-4 py-6 sm:px-6">
        <p className="font-mono text-xs tracking-[0.12em] text-subtle uppercase">
          Jason = continuity · Jay = Living Ledger builder · LeahPrimeNATO2.0 =
          way-back mesh
        </p>
      </footer>
    </div>
  );
}
