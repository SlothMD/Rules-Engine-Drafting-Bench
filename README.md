# Rules Engine Drafting Bench

Separate workspace for building a rules-engine manager and drafting bench around executable state machines, simulation analysis, and rule-iteration workflows.

## Current Goal

Create a clean landing place for:

- executable game-flow state machines
- simulation overlays that show value flow through those machines
- rule-change proposals and rerun workflows
- future engine adapters for games such as EcoMoguls

## Current Stack Direction

- `xstate`: executable state machine model
- `@xstate/graph`: graph/path utilities for machine inspection
- `@xyflow/react`: interactive node canvas for custom bench UI
- `elkjs`: auto-layout for graph views

## Current Status

- scaffolded workspace only
- requirements and architecture docs in `docs/`
- no migrated game engine code yet

