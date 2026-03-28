# Canonical Spec

## Purpose

Define the bench-owned canonical representation that sits between:

- natural-language rule ingestion
- human-readable rule review
- executable machine generation
- simulation traces and proposal diffs

This is the most important modeling choice in the repo because it determines how easy the system is to:

- ingest from messy text
- correct by a human designer
- traverse as a machine
- compare before/after rule changes

## Hard Requirements

The canonical spec must:

- remain readable by a designer
- remain deterministic enough for machine traversal
- expose explicit phases, transitions, guards, actions, and tracked signals
- preserve provenance from source text to formal encoding
- surface ambiguities, contradictions, dead ends, and unreachable branches
- support proposal diffs without losing attribution to the changed rule
- never allow unresolved free text to become canonical truth
- prefer a narrow, opinionated schema in MVP so validation and simulation stay deterministic

## Candidate Shapes

### Option A: Machine-First

Primary authored object:

- states
- edges
- guards
- actions

Rules are attached as annotations to nodes and edges.

Strengths:

- strongest alignment with execution and graphing
- cleanest path to XState compilation
- straightforward traversal analysis

Weaknesses:

- weakest path for natural-language ingestion
- correction UI becomes graph-editing-first rather than rule-editing-first
- proposal changes read as topology edits even when the designer intended a simple rule tweak

### Option B: Rule-First

Primary authored object:

- rule blocks
- conditions
- effects
- tracked signals
- scope and timing

Machine nodes and edges are derived from those rule blocks.

Strengths:

- strongest alignment with how designers think and write
- easiest for ingestion from natural language
- best path for human-readable correction and proposal diffs

Weaknesses:

- machine generation is harder
- graph shape can become indirect or surprising if rule composition is complex
- execution layer needs a stronger compiler boundary

### Option C: Hybrid

Primary authored object:

- rule blocks as the source of truth
- explicit machine entities as first-class compiled artifacts inside the same canonical model

The canonical spec stores:

- rule blocks
- derived or confirmed machine nodes and edges
- links between rules and machine entities
- diagnostics when the rule view and machine view do not reconcile cleanly

Strengths:

- best balance of human readability and machine traversability
- best path for attribution from simulation results back to rule text
- supports both graph editing and rule editing
- supports low-friction ingestion while still keeping execution explicit

Weaknesses:

- more complex model
- needs explicit decisions about which side is authoritative when rule text and machine structure diverge

## Recommendation

Use the hybrid model.

More specifically:

- normalized rule blocks should be the only canonical source of truth
- free-text input should be treated as ingest material and evidence, not as an editable canonical layer
- rule blocks should be the primary authoring and correction surface
- explicit machine nodes and edges should be retained as first-class compiled artifacts
- the bench should preserve links in both directions:
  - source text -> rule block
  - rule block -> machine entities
  - simulation traces -> rule refs and machine refs

This gives the bench the properties it needs most:

- natural-language rules can be ingested into rule blocks
- designers can correct a legible rule surface instead of editing raw machine structure first
- the runtime still has an explicit machine model for graphing and simulation
- proposal diffs can say both:
  - which rule changed
  - which machine path changed

## Recommended Authority Model

If the hybrid model is used, the bench should default to this authority order:

1. source text is evidence, not authority
2. normalized rule blocks are the canonical editable truth
3. machine entities are compiled artifacts that may be adjusted only through constrained edits that reconcile back into rule blocks
4. any divergence between rule blocks and machine entities must create diagnostics until reconciled
5. free-text fields may explain, quote, or preserve source material, but they must not become authoritative execution inputs

This avoids making the raw source text authoritative after the designer has started formal correction work.

## Editability Constraint

The canonical layer should be editable, but not freely improvisational.

That means:

- users may correct normalized rule blocks
- users may confirm or reject inferred structure
- users may make constrained machine-side adjustments when needed
- users should not be editing arbitrary free text as if it were executable truth

If a user enters or changes free text, the system should treat that as new input to formalize and normalize, not as final resolved logic.

## Immediate Implications

If this direction is accepted, the next contract pass should add first-class types for:

- canonical rule block
- condition clause
- effect clause
- machine compilation link
- reconciliation diagnostic
- proposal patch targeting either a rule block or a machine artifact

The first schema should be intentionally narrow and opinionated.

That means:

- limited clause types
- explicit timing and scope fields
- explicit tracked-signal references
- explicit condition and effect shapes

Breadth can be added later, but MVP should optimize for determinism over flexibility.

## Blocking Decision

The remaining architecture decision is not whether to support both rule view and machine view.

It is this:

- should the primary editable truth be the rule blocks
- or should the primary editable truth be the machine graph

Decision taken:

- primary editable truth = normalized rule blocks
- machine graph = explicit compiled artifact that can still be manually corrected in constrained ways, provided those corrections reconcile back into canonical rule blocks
