import type {
  MachineSpec,
  OverlaySummary,
  ProposalComparison,
  RulePatch,
  TraceEvent,
} from "@rules-bench/contracts";

export type SimulationBatchConfig = {
  count: number;
  seedBase?: number;
  maxTurns?: number;
  trackedSignalIds?: string[];
};

export type RuleProposal = {
  id: string;
  label: string;
  rationale?: string;
  patches: RulePatch[];
};

export type SimulationBatchResult = {
  batchId: string;
  runCount: number;
  traces: TraceEvent[];
};

export type EngineAdapter<Baseline> = {
  loadBaseline(): Promise<Baseline> | Baseline;
  buildMachine(baseline: Baseline): Promise<MachineSpec> | MachineSpec;
  runSimulationBatch(
    baseline: Baseline,
    config: SimulationBatchConfig,
  ): Promise<SimulationBatchResult> | SimulationBatchResult;
  summarizeBatch(
    batch: SimulationBatchResult,
    machine: MachineSpec,
  ): Promise<OverlaySummary> | OverlaySummary;
  applyProposal(baseline: Baseline, proposal: RuleProposal): Promise<Baseline> | Baseline;
  compareProposal(
    baselineSummary: OverlaySummary,
    candidateSummary: OverlaySummary,
    proposal: RuleProposal,
  ): Promise<ProposalComparison> | ProposalComparison;
};
