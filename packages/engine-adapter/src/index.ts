import type { MachineSpec, OverlaySummary } from "@rules-bench/contracts";

export type SimulationBatchConfig = {
  count: number;
  seedBase?: number;
};

export type RuleProposal = {
  id: string;
  label: string;
  rationale?: string;
  patch: unknown;
};

export type EngineAdapter<Baseline, BatchResult> = {
  loadBaseline(): Promise<Baseline> | Baseline;
  buildMachine(baseline: Baseline): Promise<MachineSpec> | MachineSpec;
  runSimulationBatch(baseline: Baseline, config: SimulationBatchConfig): Promise<BatchResult> | BatchResult;
  summarizeBatch(batch: BatchResult): Promise<OverlaySummary> | OverlaySummary;
  applyProposal(baseline: Baseline, proposal: RuleProposal): Promise<Baseline> | Baseline;
};
