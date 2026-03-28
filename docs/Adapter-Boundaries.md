# Adapter Boundaries

## Purpose

Define the smart/flexible boundary between:

- raw rule input
- inferred formal logic
- simulation/execution engines
- user correction and clarification workflows

## Boundary 1: Rules Ingestion

This boundary is responsible for accepting rules in natural language and producing the first formal draft of the machine.

### Minimum Required Behavior

- Accept natural-language rules from a broad array of formats over time.
- Make a best-guess attempt at formal encoding.
- Display the encoded rules visually to the user.
- Immediately flag ambiguities.
- Immediately flag contradictions.
- Allow the user to correct the inferred encoding.
- Preserve traceability from source rule statement to inferred machine element whenever possible.
- Preserve enough semantics that the formal encoding can be translated back into human-readable rules.

### Ideal Future Behavior

- When ambiguities or contradictions are found, intelligently interview the user to resolve them.
- Narrow the interview to the smallest set of high-impact clarification questions.
- Feed confirmed answers back into the formal model without forcing the user to re-enter all rules from scratch.
- Learn from confirmed corrections inside the current working draft so the same ambiguity is not repeatedly surfaced.

### Output Of This Boundary

- candidate machine spec
- extracted rule fragments
- ambiguity list
- contradiction list
- clarification prompts

## Boundary 2: Engine Execution

This boundary is responsible for taking a formalized machine/rules model and executing or simulating it.

### Minimum Required Behavior

- Build an executable machine from the current formalized rules.
- Run automated simulation batches.
- Emit normalized traces that can be visualized by the bench.
- Return stable aggregate summaries for comparison.
- Support relatively large-repetition runs with low setup friction.
- Emit enough metadata to tie observed flow back to the rule or rules that caused it.

### Ideal Future Behavior

- Support multiple engines and game genres through a common adapter contract.
- Allow hot-swapping between baseline and candidate rule sets.
- Support richer evaluation scenarios without changing the bench UI model.
- Support expected-versus-actual comparisons once intent modeling exists, without invalidating the base trace contract.

## Boundary 3: User Correction Layer

This boundary is where the designer corrects or accepts inferred structure.

### Minimum Required Behavior

- Let the user inspect the machine draft.
- Let the user correct states, transitions, and semantics.
- Let the user resolve ambiguities manually.

### Ideal Future Behavior

- Suggest minimal correction sets.
- Explain why a rule is ambiguous.
- Preserve a correction history for comparison and rollback.

## Design Principle For Boundaries

- The ingestion layer should be generous.
- The machine model should be explicit.
- The engine layer should be deterministic.
- The correction layer should keep the human clearly in charge.
- The boundary should preserve enough provenance that inferred logic can always be challenged and corrected.
