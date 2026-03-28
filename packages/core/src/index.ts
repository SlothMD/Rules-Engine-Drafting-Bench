import type { OverlaySummary } from "@rules-bench/contracts";

export function derivePlaceholderOverlay(): OverlaySummary {
  return {
    nodes: [
      { nodeId: "setup", visits: 100, avgValueDelta: 0 },
      { nodeId: "draft", visits: 100, avgValueDelta: 1.8 },
      { nodeId: "resolve", visits: 100, avgValueDelta: 6.4 },
      { nodeId: "analyze", visits: 100, avgValueDelta: -0.6 },
      { nodeId: "loop", visits: 100, avgValueDelta: 0 },
      { nodeId: "end", visits: 100, avgValueDelta: -1.2 }
    ],
    edges: [
      { edgeId: "setup-draft", traversals: 100 },
      { edgeId: "draft-resolve", traversals: 100 },
      { edgeId: "resolve-analyze", traversals: 100 },
      { edgeId: "analyze-loop", traversals: 100 },
      { edgeId: "loop-draft", traversals: 72 },
      { edgeId: "loop-end", traversals: 28 }
    ]
  };
}
