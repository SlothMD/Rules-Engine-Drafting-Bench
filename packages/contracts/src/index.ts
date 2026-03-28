export type MachineNode = {
  id: string;
  label: string;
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

export type OverlaySummary = {
  nodes: OverlayNodeMetrics[];
};

export const PLACEHOLDER_MACHINE: MachineSpec = {
  id: "placeholder",
  title: "Placeholder Flow",
  nodes: [
    { id: "draft", label: "Draft" },
    { id: "resolve", label: "Resolve" },
    { id: "score", label: "Score" }
  ],
  edges: [
    { id: "draft-resolve", source: "draft", target: "resolve", label: "draft complete" },
    { id: "resolve-score", source: "resolve", target: "score", label: "round end" }
  ]
};

