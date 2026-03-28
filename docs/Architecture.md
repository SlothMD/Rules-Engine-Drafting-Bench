# Architecture

## Repo Shape

- `apps/api` or equivalent future service layer
  - API surface for ingestion, simulation, proposal comparison, and explanation workflows
- `apps/web`
  - interactive drafting bench UI
- `packages/contracts`
  - shared types for machine specs, traces, simulation summaries, and rule proposals
- `packages/core`
  - machine loading, trace aggregation, overlay derivation, comparison helpers
- `packages/ingest`
  - natural-language ingestion, rule parsing, ambiguity detection, and correction scaffolding
- `packages/engine-adapter`
  - stable adapter interface that game-specific engines will implement

## Core Model

### 1. Machine Spec

Canonical representation of:

- states
- transitions
- guards
- actions
- context shape
- semantic labels for visualization
- human-readable rule text or summaries derived from the same canonical structure
- provenance linking formal elements back to source statements

### 2. Trace Event

Normalized per-run event stream:

- node entered
- node exited
- transition traversed
- action fired
- resource changed
- simulation ended
- phase/time markers
- actor or scope when relevant
- originating rule references when available

### 3. Overlay Summary

Aggregated simulation metrics attachable to graph elements:

- visits per node
- traversals per edge
- average resource delta
- average phase duration
- win/loss/end trigger incidence
- per-phase metric summaries
- per-signal median and variance
- time-series slices for tracked resources
- attribution links back to the rules driving observed changes

### 4. Rule Proposal

Candidate rule patch against a named baseline:

- metadata
- rationale
- machine/rule changes
- simulation config
- baseline summary
- candidate summary
- comparison result
- visual diff annotations
- textual impact statements tied to concrete metrics

### 5. Ingestion Result

Normalized output of the rule-ingestion pipeline:

- source text
- source references and provenance
- extracted rules fragments
- inferred machine structure
- human-readable restatement of inferred rules
- ambiguity list
- contradiction list
- required user confirmations

## Adapter Contract Direction

The bench should not require a game to adopt a specific rendering layer.

The product should remain compatible with an API-first deployment model where:

- services expose ingestion, simulation, and comparison endpoints
- the web app is primarily a presentation and interaction layer
- local desktop packaging can still run the same logic in-process when desired

There are two adapter boundaries to plan for:

### 1. Ingestion Boundary

Transforms natural-language rules into a candidate formal model.

This boundary should eventually support:

- text pasted directly by the user
- uploaded rule documents after extraction
- multiple input formats over time
- best-guess machine inference
- immediate ambiguity and contradiction reporting
- provenance from source statement to inferred structure
- an interview-style clarification layer later
- deterministic and heuristic preprocessing before LLM-assisted inference where possible
- local-first LLM backends without requiring cloud-only architecture

### 2. Engine Boundary

Connects a formalized rule model to simulation and execution behavior.

Each game adapter should provide:

- `loadBaseline()`
- `buildMachine(baseline)`
- `runSimulationBatch(baseline, config)`
- `applyProposal(baseline, proposal)`
- `summarizeOutcome(batch)`

The adapter output should be rich enough to answer:

- what happened
- where it happened in the flow
- when it happened in the run
- which rule or rules caused it

## AI Support Stance

- Deterministic and heuristic logic should be used where it is sufficient.
- LLM support is an intended part of the product, especially for rule formalization and ambiguity-resolution interviews.
- Free text and raw LLM output are not canonical truth.
- Canonical truth must resolve into normalized formal rule blocks before execution and simulation.
- LLM provider access should be pluggable so local-first and remote API-backed modes can share the same upstream contracts.

## First Milestone

Build the bench shell with:

- placeholder machine graph
- placeholder overlay data
- placeholder proposal loop
- placeholder ingestion pipeline contract
- no migrated game logic yet
