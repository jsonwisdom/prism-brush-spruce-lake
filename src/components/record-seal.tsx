import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ARCHITECTURE, CANONICAL_RECORD, FINAL_DELTA } from "@/lib/ledger-data";
import {
  clearWitness,
  contentHash,
  loadWitness,
  makeWitness,
  saveWitness,
  shortHash,
  type WitnessRecord,
} from "@/lib/receipt";
import { cn } from "@/lib/utils";

const closures: Record<(typeof FINAL_DELTA)[number], string> = {
  JAY_ATTRIBUTION_MISSING: "RESTORED",
  LIVING_LEDGER_FLATTENED: "UNFLATTENED",
  "LEAHPRIMENATO2.0_NOT_YET_RECORDED": "RECORDED HERE",
};

export function RecordSeal() {
  const [hash, setHash] = useState<string | null>(null);
  const [witness, setWitness] = useState<WitnessRecord | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    contentHash().then((h) => {
      if (live) setHash(h);
    });
    setWitness(loadWitness());
    return () => {
      live = false;
    };
  }, []);

  async function onWitness() {
    setBusy(true);
    try {
      const record = await makeWitness();
      saveWitness(record);
      setWitness(record);
    } finally {
      setBusy(false);
    }
  }

  function onClear() {
    clearWitness();
    setWitness(null);
  }

  return (
    <section className="flex flex-col gap-8">
      <header className="reveal max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase">
          Final delta · sealed architecture
        </p>
        <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          Corrected architecture, recorded.
        </h2>
        <p className="mt-4 text-base text-muted">
          GitHub does not yet carry the LeahPrimeNATO2.0 label. That bridge is
          still missing. This leaf records the architecture so the flattening
          cannot pretend to be the whole.
        </p>
      </header>

      <ol className="reveal reveal-2 grid gap-2">
        {ARCHITECTURE.map((role) => (
          <li
            key={role.id}
            className="rounded-xl bg-card p-4 shadow-[var(--shadow-border)] sm:p-5"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <p className="font-mono text-sm tracking-[0.14em] text-foreground">
                {role.name}
              </p>
              <p className="text-sm text-accent">{role.mandate}</p>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {role.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="reveal reveal-3 rounded-xl bg-card-2 p-5 sm:p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">
          Closures
        </p>
        <ul className="mt-4 grid gap-3">
          {FINAL_DELTA.map((code) => (
            <li
              key={code}
              className="flex flex-col gap-1 border-b border-border pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className="font-mono text-xs tracking-wide text-muted wrap-break-word">
                {code}
              </span>
              <span className="font-mono text-xs tracking-[0.16em] text-ok uppercase">
                {closures[code]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <article className="reveal reveal-4 ledger-field rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
            Receipt
          </p>
          <p
            className={cn(
              "font-mono text-xs tracking-[0.16em] uppercase",
              witness ? "text-ok" : "text-muted",
            )}
          >
            {witness ? "Witnessed" : "Unwitnessed"}
          </p>
        </div>
        <dl className="mt-5 grid gap-3 font-mono text-xs">
          <div>
            <dt className="text-subtle">Content hash</dt>
            <dd className="mt-1 wrap-break-word text-foreground tabular-nums">
              {hash ? hash : "Computing…"}
            </dd>
          </div>
          {witness ? (
            <>
              <div>
                <dt className="text-subtle">Witness at</dt>
                <dd className="mt-1 text-foreground tabular-nums">{witness.at}</dd>
              </div>
              <div>
                <dt className="text-subtle">Witness hash</dt>
                <dd className="mt-1 wrap-break-word text-foreground tabular-nums">
                  {witness.witnessHash}
                </dd>
              </div>
            </>
          ) : null}
        </dl>
        <pre className="mt-5 overflow-x-auto text-xs leading-relaxed text-subtle">
          {CANONICAL_RECORD}
        </pre>
        <div className="mt-6 flex flex-wrap gap-2">
          {witness ? (
            <Button type="button" variant="outline" onClick={onClear}>
              Clear local witness
            </Button>
          ) : (
            <Button type="button" onClick={onWitness} disabled={busy}>
              {busy ? "Sealing…" : "Witness this recording"}
            </Button>
          )}
        </div>
        <p className="mt-4 text-xs text-subtle">
          Witness is stored only on this device. Short content id{" "}
          <span className="font-mono tabular-nums text-muted">
            {hash ? shortHash(hash) : "—"}
          </span>
          . This app is one leaf of the organism, not the organism.
        </p>
      </article>
    </section>
  );
}
