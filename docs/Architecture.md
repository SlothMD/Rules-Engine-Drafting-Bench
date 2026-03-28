# Architecture

## Repo Shape

- `apps/web`
  - interactive drafting bench UI
- `packages/contracts`
  - shared types for machine specs, traces, simulation summaries, and rule proposals
- `packages/core`
  - machine loading, trace aggregation, overlay derivation, comparison helpers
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

### 2. Trace Event

Normalized per-run event stream:

- node entered
- node exited
- transition traversed
- action fired
- resource changed
- simulation ended

### 3. Overlay Summary

Aggregated simulation metrics attachable to graph elements:

- visits per node
- traversals per edge
- average resource delta
- average phase duration
- win/loss/end trigger incidence

### 4. Rule Proposal

Candidate rule patch against a named baseline:

- metadata
- rationale
- machine/rule changes
- simulation config
- baseline summary
- candidate summary
- comparison result

## Adapter Contract Direction

The bench should not require a game to adopt a specific rendering layer.

Each game adapter should provide:

- `loadBaseline()`
- `buildMachine(baseline)`
- `runSimulationBatch(baseline, config)`
- `applyProposal(baseline, proposal)`
- `summarizeOutcome(batch)`

## First Milestone

Build the bench shell with:

- placeholder machine graph
- placeholder overlay data
- placeholder proposal loop
- no migrated game logic yet

