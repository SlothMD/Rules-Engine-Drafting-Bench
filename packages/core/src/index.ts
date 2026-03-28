import type { OverlaySummary } from "@rules-bench/contracts";

export function derivePlaceholderOverlay(): OverlaySummary {
  return {
    nodes: [
      { nodeId: "draft", visits: 100, avgValueDelta: 0 },
      { nodeId: "resolve", visits: 100, avgValueDelta: 6.4 },
      { nodeId: "score", visits: 100, avgValueDelta: -1.2 }
    ]
  };
}

