# Rules Engine Drafting Bench

Separate workspace for building a rules-engine manager and drafting bench around executable state machines, simulation analysis, and rule-iteration workflows.

## Current Goal

Create a clean landing place for:

- executable game-flow state machines
- simulation overlays that show value flow through those machines
- rule-change proposals and rerun workflows
- future engine adapters for games such as EcoMoguls

## Core Docs

- [Vision](./docs/Vision.md)
- [Constraints](./docs/Constraints.md)
- [Success Criteria](./docs/Success-Criteria.md)
- [Requirements](./docs/Requirements.md)
- [Canonical Spec](./docs/Canonical-Spec.md)
- [AI And Resolution Notes](./docs/AI-And-Resolution-Notes.md)
- [Architecture](./docs/Architecture.md)
- [Adapter Boundaries](./docs/Adapter-Boundaries.md)
- [Migration Hook](./docs/Migration-Hook.md)

## Current Stack Direction

- `xstate`: executable state machine model
- `@xstate/graph`: graph/path utilities for machine inspection
- `@xyflow/react`: interactive node canvas for custom bench UI
- `elkjs`: auto-layout for graph views

## Current Status

- scaffolded workspace with a first-pass graph canvas
- product-definition docs in `docs/`
- placeholder ingestion boundary package present
- no migrated game engine code yet
