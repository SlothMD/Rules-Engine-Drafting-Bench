export type MachineNode = {
  id: string;
  label: string;
  kind?: "phase" | "decision" | "terminal";
};

export type MachineEdge = {
  id: string;
  source: string;
  target: string;
  label: string;
};

export type MachineSpec = {
  id: string;
  title: string;
  nodes: MachineNode[];
  edges: MachineEdge[];
};

export type OverlayNodeMetrics = {
  nodeId: string;
  visits: number;
  avgValueDelta: number;
};

export type OverlayEdgeMetrics = {
  edgeId: string;
  traversals: number;
};

export type OverlaySummary = {
  nodes: OverlayNodeMetrics[];
  edges: OverlayEdgeMetrics[];
};

export const PLACEHOLDER_MACHINE: MachineSpec = {
  id: "drafting-loop",
  title: "Drafting Loop Placeholder",
  nodes: [
    { id: "setup", label: "Setup / Load Scenario", kind: "phase" },
    { id: "draft", label: "Draft / Select Actions", kind: "phase" },
    { id: "resolve", label: "Resolve Rules", kind: "phase" },
    { id: "analyze", label: "Analyze Outcome", kind: "decision" },
    { id: "loop", label: "Another Turn / Round?", kind: "decision" },
    { id: "end", label: "End / Score / Export", kind: "terminal" }
  ],
  edges: [
    { id: "setup-draft", source: "setup", target: "draft", label: "scenario ready" },
    { id: "draft-resolve", source: "draft", target: "resolve", label: "inputs locked" },
    { id: "resolve-analyze", source: "resolve", target: "analyze", label: "trace emitted" },
    { id: "analyze-loop", source: "analyze", target: "loop", label: "metrics summarized" },
    { id: "loop-draft", source: "loop", target: "draft", label: "continue" },
    { id: "loop-end", source: "loop", target: "end", label: "stop condition" }
  ]
};
