import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlywheelRing } from "@/components/flywheel-ring";
import {
  JASON_FLYWHEEL,
  JASON_MANDATE,
  JAY_ENGINE,
  JAY_FLYWHEEL,
  JAY_MANDATE,
  type FlywheelStep,
} from "@/lib/ledger-data";

function StepReader({
  engine,
  steps,
  index,
  onPrev,
  onNext,
}: {
  engine: string;
  steps: FlywheelStep[];
  index: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const step = steps[index];
  return (
    <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-border)] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs tracking-[0.2em] text-subtle uppercase">
          {engine}
        </p>
        {step.coupling ? (
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
            Coupling · {step.coupling}
          </p>
        ) : (
          <p className="font-mono text-xs tracking-[0.14em] text-subtle tabular-nums uppercase">
            {index + 1} / {steps.length}
          </p>
        )}
      </div>
      <h3 className="mt-3 font-mono text-lg tracking-wide text-foreground">
        {step.label}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
      <div className="mt-4 flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onPrev}
          aria-label={`Previous ${engine} step`}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onNext}
          aria-label={`Next ${engine} step`}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export function DualGemini() {
  const [jason, setJason] = useState(0);
  const [jay, setJay] = useState(0);

  const jasonStep = JASON_FLYWHEEL[jason];
  const jayStep = JAY_FLYWHEEL[jay];
  const coupled =
    jasonStep.coupling && jasonStep.coupling === jayStep.coupling
      ? jasonStep.coupling
      : null;

  function cycle(which: "jason" | "jay", dir: 1 | -1) {
    if (which === "jason") {
      setJason((i) => (i + dir + JASON_FLYWHEEL.length) % JASON_FLYWHEEL.length);
    } else {
      setJay((i) => (i + dir + JAY_FLYWHEEL.length) % JAY_FLYWHEEL.length);
    }
  }

  function alignCoupling(kind: "hash" | "commit") {
    setJason(JASON_FLYWHEEL.findIndex((s) => s.coupling === kind));
    setJay(JAY_FLYWHEEL.findIndex((s) => s.coupling === kind));
  }

  return (
    <section className="flex flex-col gap-6">
      <header className="reveal max-w-2xl">
        <p className="mb-2 font-mono text-xs tracking-[0.22em] text-accent uppercase">
          Dual Gemini Flywheel · Operator Grade
        </p>
        <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          Synchronized engines, not two labels.
        </h2>
      </header>

      <div className="reveal reveal-2 flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => alignCoupling("hash")}>
          Align HASH
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => alignCoupling("commit")}>
          Align COMMIT
        </Button>
        {coupled ? (
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
            Lock · {coupled} live on both
          </p>
        ) : null}
      </div>

      <div className="reveal reveal-3 grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-medium">Jason Flywheel</h3>
          <FlywheelRing
            steps={JASON_FLYWHEEL}
            active={jason}
            onSelect={setJason}
            label="JASON"
          />
          <StepReader
            engine="Jason"
            steps={JASON_FLYWHEEL}
            index={jason}
            onPrev={() => cycle("jason", -1)}
            onNext={() => cycle("jason", 1)}
          />
          <p className="text-sm text-muted">{JASON_MANDATE}</p>
          <p className="font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word">
            BOUNDARY → DIRECTORY → BYTES → HASH → COMMIT → READBACK → REPAIR →
            CONTINUITY
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-medium">Jay Flywheel</h3>
          <FlywheelRing
            steps={JAY_FLYWHEEL}
            active={jay}
            onSelect={setJay}
            label="JAY"
          />
          <StepReader
            engine="Jay"
            steps={JAY_FLYWHEEL}
            index={jay}
            onPrev={() => cycle("jay", -1)}
            onNext={() => cycle("jay", 1)}
          />
          <p className="text-sm text-muted">{JAY_MANDATE}</p>
          <p className="font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word">
            IDEA → ARTIFACT → COMMIT → HASH → REPLAY → ANCHOR → PUBLISH →
            WITNESS → MEMORY → NEXT IDEA
          </p>
        </div>
      </div>

      <div className="reveal reveal-4">
        <h3 className="font-display text-xl font-medium">Jay does not merely explore</h3>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {JAY_ENGINE.map((line, i) => (
            <li key={line} className="rounded-lg bg-card-2 px-4 py-3 text-sm text-foreground">
              <span className="mr-3 font-mono text-xs text-subtle tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
