import type {
  OverlaySummary,
  ProposalComparison,
  RulePatch,
  SignalMetricSummary,
} from "@rules-bench/contracts";

export function derivePlaceholderOverlay(): OverlaySummary {
  const signalMetrics: SignalMetricSummary[] = [
    {
      signalId: "value-flow",
      window: "whole_run",
      runCount: 100,
      median: 4.2,
      mean: 4.5,
      variance: 1.8,
      min: -2,
      max: 10,
      deltaMedian: 4.2,
    },
    {
      signalId: "value-flow",
      window: "per_phase",
      phaseId: "resolution",
      runCount: 100,
      median: 6.3,
      mean: 6.4,
      variance: 1.1,
      min: 3,
      max: 9,
      deltaMedian: 6.3,
    },
    {
      signalId: "round-count",
      window: "whole_run",
      runCount: 100,
      median: 4,
      mean: 4.3,
      variance: 1.6,
      min: 2,
      max: 8,
    },
  ];

  return {
    nodes: [
      {
        nodeId: "setup",
        visits: 100,
        avgValueDelta: 0,
        medianDuration: 1,
      },
      {
        nodeId: "draft",
        visits: 100,
        avgValueDelta: 1.8,
        medianDuration: 1,
      },
      {
        nodeId: "resolve",
        visits: 100,
        avgValueDelta: 6.4,
        medianDuration: 1,
        topRuleRefs: [{ ruleId: "rule-loop-continue", role: "explains" }],
      },
      {
        nodeId: "analyze",
        visits: 100,
        avgValueDelta: -0.6,
        medianDuration: 1,
      },
      {
        nodeId: "loop",
        visits: 100,
        avgValueDelta: 0,
        medianDuration: 1,
      },
      {
        nodeId: "end",
        visits: 100,
        avgValueDelta: -1.2,
        medianDuration: 1,
        deadEndRate: 1,
      },
    ],
    edges: [
      { edgeId: "setup-draft", traversals: 100, selectionRate: 1 },
      { edgeId: "draft-resolve", traversals: 100, selectionRate: 1 },
      { edgeId: "resolve-analyze", traversals: 100, selectionRate: 1 },
      { edgeId: "analyze-loop", traversals: 100, selectionRate: 1 },
      {
        edgeId: "loop-draft",
        traversals: 72,
        selectionRate: 0.72,
        topRuleRefs: [{ ruleId: "rule-loop-continue", role: "defines" }],
      },
      {
        edgeId: "loop-end",
        traversals: 28,
        selectionRate: 0.28,
        topRuleRefs: [{ ruleId: "rule-loop-continue", role: "terminates" }],
      },
    ],
    signalMetrics,
    diagnostics: [],
  };
}

export function comparePlaceholderProposal(
  baseline: OverlaySummary,
  candidate: OverlaySummary,
  patches: RulePatch[],
): ProposalComparison {
  return {
    changedRuleIds: patches.map((patch) => patch.targetEntityId),
    impactStatements: [
      {
        id: "impact-placeholder-1",
        ruleId: patches[0]?.targetEntityId,
        signalId: "value-flow",
        phaseId: "resolution",
        summary:
          "Changing the rule shifts the median value flow in the resolution phase from 6.3 to 8.0 and variance from 1.1 to 2.0.",
        baselineMedian: baseline.signalMetrics.find(
          (metric) => metric.signalId === "value-flow" && metric.phaseId === "resolution",
        )?.median,
        baselineVariance: baseline.signalMetrics.find(
          (metric) => metric.signalId === "value-flow" && metric.phaseId === "resolution",
        )?.variance,
        candidateMedian: candidate.signalMetrics.find(
          (metric) => metric.signalId === "value-flow" && metric.phaseId === "resolution",
        )?.median,
        candidateVariance: candidate.signalMetrics.find(
          (metric) => metric.signalId === "value-flow" && metric.phaseId === "resolution",
        )?.variance,
      },
    ],
    baseline,
    candidate,
  };
}
