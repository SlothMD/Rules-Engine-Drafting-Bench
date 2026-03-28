export type EntityKind = "game" | "phase" | "state" | "transition" | "rule" | "signal" | "action";

export type NodeKind = "phase" | "decision" | "terminal";

export type DiagnosticSeverity = "info" | "warning" | "error";

export type DiagnosticKind =
  | "ambiguity"
  | "contradiction"
  | "dead_end"
  | "unreachable"
  | "missing_reference"
  | "incomplete_encoding";

export type MetricWindow = "whole_run" | "per_turn" | "per_round" | "per_phase" | "time_series";

export type SourceReference = {
  id: string;
  label: string;
  sourceType: "plain_text" | "markdown" | "pdf_extract" | "doc_extract" | "manual_entry" | "other";
  excerpt?: string;
  locationHint?: string;
};

export type ProvenanceLink = {
  sourceRefId: string;
  confidence?: number;
  notes?: string;
};

export type RuleReference = {
  ruleId: string;
  role?: "defines" | "gates" | "modifies" | "observes" | "terminates" | "explains";
};

export type HumanReadableBlock = {
  title: string;
  text: string;
};

export type BenchDiagnostic = {
  id: string;
  kind: DiagnosticKind;
  severity: DiagnosticSeverity;
  message: string;
  relatedEntityIds: string[];
  relatedRuleIds: string[];
  relatedSourceRefIds: string[];
  suggestedResolution?: string;
};

export type SignalDefinition = {
  id: string;
  label: string;
  description?: string;
  unit?: string;
  category: "resource" | "pressure" | "tracker" | "score" | "state_flag" | "custom";
  aggregations: Array<"median" | "mean" | "variance" | "min" | "max" | "delta" | "count">;
};

export type MachineRule = {
  id: string;
  label: string;
  summary: string;
  humanText: string;
  appliesToNodeIds?: string[];
  appliesToEdgeIds?: string[];
  readsSignalIds?: string[];
  writesSignalIds?: string[];
  provenance: ProvenanceLink[];
};

export type MachineNode = {
  id: string;
  label: string;
  kind?: NodeKind;
  summary?: string;
  humanText?: string;
  phaseId?: string;
  ruleRefs?: RuleReference[];
  diagnostics?: string[];
};

export type MachineEdge = {
  id: string;
  source: string;
  target: string;
  label: string;
  summary?: string;
  humanText?: string;
  guardText?: string;
  ruleRefs?: RuleReference[];
  diagnostics?: string[];
};

export type MachineSpec = {
  id: string;
  title: string;
  description?: string;
  startNodeId?: string;
  humanReadable: HumanReadableBlock[];
  sourceReferences: SourceReference[];
  signals: SignalDefinition[];
  rules: MachineRule[];
  diagnostics: BenchDiagnostic[];
  nodes: MachineNode[];
  edges: MachineEdge[];
};

export type TraceActorRef = {
  id: string;
  label?: string;
  type?: "player" | "system" | "ai" | "environment" | "other";
};

export type TraceResourceDelta = {
  signalId: string;
  amount: number;
  before?: number;
  after?: number;
  scopeId?: string;
};

export type TraceEventType =
  | "node_entered"
  | "node_exited"
  | "transition_traversed"
  | "rule_applied"
  | "action_fired"
  | "signal_changed"
  | "simulation_ended";

export type TraceEvent = {
  id: string;
  type: TraceEventType;
  runId: string;
  sequence: number;
  turn?: number;
  round?: number;
  phaseId?: string;
  nodeId?: string;
  edgeId?: string;
  actor?: TraceActorRef;
  signalDelta?: TraceResourceDelta;
  ruleRefs?: RuleReference[];
  notes?: string;
  timestampHint?: number;
  endReason?: string;
};

export type SignalMetricSummary = {
  signalId: string;
  window: MetricWindow;
  phaseId?: string;
  timeIndex?: number;
  runCount: number;
  median?: number;
  mean?: number;
  variance?: number;
  min?: number;
  max?: number;
  deltaMedian?: number;
};

export type OverlayNodeMetrics = {
  nodeId: string;
  visits: number;
  avgValueDelta: number;
  medianDuration?: number;
  deadEndRate?: number;
  topRuleRefs?: RuleReference[];
};

export type OverlayEdgeMetrics = {
  edgeId: string;
  traversals: number;
  selectionRate?: number;
  topRuleRefs?: RuleReference[];
};

export type OverlaySummary = {
  nodes: OverlayNodeMetrics[];
  edges: OverlayEdgeMetrics[];
  signalMetrics: SignalMetricSummary[];
  diagnostics: BenchDiagnostic[];
};

export type RulePatchOperation =
  | "update_rule_text"
  | "update_guard"
  | "update_action"
  | "update_signal"
  | "add_node"
  | "remove_node"
  | "add_edge"
  | "remove_edge"
  | "custom";

export type RulePatch = {
  id: string;
  operation: RulePatchOperation;
  targetEntityId: string;
  before?: unknown;
  after?: unknown;
  rationale?: string;
};

export type ProposalImpactStatement = {
  id: string;
  ruleId?: string;
  signalId?: string;
  phaseId?: string;
  summary: string;
  baselineMedian?: number;
  baselineVariance?: number;
  candidateMedian?: number;
  candidateVariance?: number;
};

export type ProposalComparison = {
  changedRuleIds: string[];
  impactStatements: ProposalImpactStatement[];
  baseline: OverlaySummary;
  candidate: OverlaySummary;
};

export const PLACEHOLDER_MACHINE: MachineSpec = {
  id: "drafting-loop",
  title: "Drafting Loop Placeholder",
  description: "Placeholder drafting loop for the bench shell.",
  startNodeId: "setup",
  humanReadable: [
    {
      title: "Loop Summary",
      text: "Load a scenario, draft or choose actions, resolve rules, analyze the result, then either continue into another round or stop and export the outcome.",
    },
  ],
  sourceReferences: [
    {
      id: "src-placeholder-1",
      label: "Placeholder Scenario Notes",
      sourceType: "manual_entry",
      excerpt: "Players cycle through setup, drafting, resolution, analysis, and either continue or stop.",
    },
  ],
  signals: [
    {
      id: "value-flow",
      label: "Value Flow",
      description: "Placeholder aggregate resource flow through the machine.",
      unit: "points",
      category: "resource",
      aggregations: ["median", "mean", "variance", "delta", "count"],
    },
    {
      id: "round-count",
      label: "Round Count",
      description: "Observed round depth before termination.",
      unit: "rounds",
      category: "tracker",
      aggregations: ["median", "mean", "variance", "min", "max"],
    },
  ],
  rules: [
    {
      id: "rule-loop-continue",
      label: "Continue While Stop Condition Is False",
      summary: "After analysis, the system either returns to draft or ends the run.",
      humanText: "If the stop condition has not been met, continue into another round. Otherwise end the simulation.",
      appliesToNodeIds: ["loop"],
      appliesToEdgeIds: ["loop-draft", "loop-end"],
      readsSignalIds: ["round-count"],
      provenance: [{ sourceRefId: "src-placeholder-1", confidence: 1 }],
    },
  ],
  diagnostics: [],
  nodes: [
    {
      id: "setup",
      label: "Setup / Load Scenario",
      kind: "phase",
      summary: "Load the starting conditions for the run.",
      humanText: "Set up the scenario before play begins.",
      phaseId: "setup",
      ruleRefs: [{ ruleId: "rule-loop-continue", role: "explains" }],
    },
    {
      id: "draft",
      label: "Draft / Select Actions",
      kind: "phase",
      summary: "Collect player or AI action choices.",
      humanText: "Choose the actions that will be resolved this round.",
      phaseId: "action-selection",
    },
    {
      id: "resolve",
      label: "Resolve Rules",
      kind: "phase",
      summary: "Apply rule effects and update tracked signals.",
      humanText: "Resolve the chosen actions according to the rules.",
      phaseId: "resolution",
    },
    {
      id: "analyze",
      label: "Analyze Outcome",
      kind: "decision",
      summary: "Summarize what changed during the round.",
      humanText: "Review what the round did to resources, pressure, and flow.",
      phaseId: "analysis",
    },
    {
      id: "loop",
      label: "Another Turn / Round?",
      kind: "decision",
      summary: "Check whether the run should continue.",
      humanText: "Decide whether to continue into another round or stop.",
      phaseId: "loop-check",
      ruleRefs: [{ ruleId: "rule-loop-continue", role: "defines" }],
    },
    {
      id: "end",
      label: "End / Score / Export",
      kind: "terminal",
      summary: "Terminate the run and emit its result.",
      humanText: "End the simulation and record the outcome.",
      phaseId: "end",
    },
  ],
  edges: [
    {
      id: "setup-draft",
      source: "setup",
      target: "draft",
      label: "scenario ready",
      humanText: "Move into drafting once setup is complete.",
    },
    {
      id: "draft-resolve",
      source: "draft",
      target: "resolve",
      label: "inputs locked",
      humanText: "Resolve once action choices are locked.",
    },
    {
      id: "resolve-analyze",
      source: "resolve",
      target: "analyze",
      label: "trace emitted",
      humanText: "Analyze the state after the rules have resolved.",
    },
    {
      id: "analyze-loop",
      source: "analyze",
      target: "loop",
      label: "metrics summarized",
      humanText: "After analysis, evaluate whether to continue.",
    },
    {
      id: "loop-draft",
      source: "loop",
      target: "draft",
      label: "continue",
      humanText: "Continue into another round.",
      guardText: "stop condition is false",
      ruleRefs: [{ ruleId: "rule-loop-continue", role: "defines" }],
    },
    {
      id: "loop-end",
      source: "loop",
      target: "end",
      label: "stop condition",
      humanText: "End the run once the stop condition is true.",
      guardText: "stop condition is true",
      ruleRefs: [{ ruleId: "rule-loop-continue", role: "terminates" }],
    },
  ],
};
