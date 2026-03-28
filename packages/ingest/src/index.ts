import type { MachineSpec } from "@rules-bench/contracts";

export type IngestedRuleFragment = {
  id: string;
  sourceText: string;
  inferredMeaning: string;
};

export type IngestedAmbiguity = {
  id: string;
  message: string;
  relatedFragmentIds: string[];
};

export type IngestionDraft = {
  sourceText: string;
  fragments: IngestedRuleFragment[];
  ambiguities: IngestedAmbiguity[];
  contradictions: string[];
  machine: MachineSpec;
};

export function createPlaceholderIngestionDraft(sourceText: string, machine: MachineSpec): IngestionDraft {
  return {
    sourceText,
    fragments: [],
    ambiguities: [],
    contradictions: [],
    machine,
  };
}
