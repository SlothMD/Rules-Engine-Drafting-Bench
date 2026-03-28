import { PLACEHOLDER_MACHINE } from "@rules-bench/contracts";
import { derivePlaceholderOverlay } from "@rules-bench/core";
import { GraphCanvas } from "./GraphCanvas";

export function BenchApp() {
  const overlay = derivePlaceholderOverlay();

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Rules Engine Drafting Bench</p>
          <h1>Formalize rules. Expose flow. Iterate with evidence.</h1>
          <p className="lede">
            Design tool for turning game rules into executable state machines, visualizing
            system flow, and rerunning simulations against rule changes before committing them.
          </p>
        </div>
      </header>

      <section className="panel-grid">
        <section className="panel canvas-panel">
          <h2>Flow Canvas</h2>
          <p>
            First-pass graph surface for machine flow, trace overlays, breakpoint inspection,
            and baseline-versus-candidate comparison.
          </p>
          <GraphCanvas machine={PLACEHOLDER_MACHINE} overlay={overlay} />
        </section>

        <section className="panel">
          <h2>Machine Draft</h2>
          <p>Placeholder machine spec standing in for the future ingestion and adapter pipeline.</p>
          <pre>{JSON.stringify(PLACEHOLDER_MACHINE, null, 2)}</pre>
        </section>

        <section className="panel">
          <h2>Simulation Overlay</h2>
          <p>Placeholder aggregated run output for the future value-flow and pressure-flow lenses.</p>
          <pre>{JSON.stringify(overlay, null, 2)}</pre>
        </section>

        <section className="panel">
          <h2>Bench Loop</h2>
          <ul>
            <li>Ingest natural-language rules into a candidate machine draft.</li>
            <li>Flag ambiguities and contradictions with source provenance.</li>
            <li>Run baseline and proposal simulations against the same bench surface.</li>
          </ul>
        </section>
      </section>
    </main>
  );
}
