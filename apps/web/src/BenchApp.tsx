import { PLACEHOLDER_MACHINE } from "@rules-bench/contracts";
import { derivePlaceholderOverlay } from "@rules-bench/core";

export function BenchApp() {
  const overlay = derivePlaceholderOverlay();

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Rules Engine Drafting Bench</p>
          <h1>State-machine bench scaffold</h1>
          <p className="lede">
            Clean landing place for executable game-flow machines, simulation overlays,
            and rule-proposal comparison.
          </p>
        </div>
      </header>

      <section className="panel-grid">
        <section className="panel">
          <h2>Baseline Machine</h2>
          <p>Placeholder machine until the first engine adapter lands.</p>
          <pre>{JSON.stringify(PLACEHOLDER_MACHINE, null, 2)}</pre>
        </section>

        <section className="panel">
          <h2>Overlay Summary</h2>
          <p>Placeholder aggregated run output for the future graph overlay layer.</p>
          <pre>{JSON.stringify(overlay, null, 2)}</pre>
        </section>

        <section className="panel">
          <h2>Next Hook</h2>
          <ul>
            <li>Render machine nodes on a graph surface.</li>
            <li>Bind overlay metrics to nodes and edges.</li>
            <li>Add baseline vs proposal run comparison.</li>
          </ul>
        </section>
      </section>
    </main>
  );
}

