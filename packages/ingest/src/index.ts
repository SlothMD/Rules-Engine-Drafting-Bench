import type {
  BenchDiagnostic,
  MachineSpec,
  ProvenanceLink,
  SourceReference,
} from "@rules-bench/contracts";

export type IngestedRuleFragment = {
  id: string;
  sourceText: string;
  inferredMeaning: string;
  provenance: ProvenanceLink[];
  proposedRuleIds: string[];
};

export type ClarificationPrompt = {
  id: string;
  question: string;
  relatedFragmentIds: string[];
  relatedDiagnosticIds: string[];
};

export type IngestionDraft = {
  sourceText: string;
  sourceReferences: SourceReference[];
  fragments: IngestedRuleFragment[];
  diagnostics: BenchDiagnostic[];
  clarificationPrompts: ClarificationPrompt[];
  machine: MachineSpec;
};

export function createPlaceholderIngestionDraft(
  sourceText: string,
  machine: MachineSpec,
): IngestionDraft {
  return {
    sourceText,
    sourceReferences: machine.sourceReferences,
    fragments: [],
    diagnostics: machine.diagnostics,
    clarificationPrompts: [],
    machine,
  };
}
