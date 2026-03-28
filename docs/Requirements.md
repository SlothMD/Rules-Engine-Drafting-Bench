# Requirements

## Product Goal

Stand up a separate rules-engine drafting bench that can:

1. model game flow as an executable state machine
2. visualize that flow as an interactive graph
3. run simulation batches against the current rules
4. project observed value flow and pressure flow onto graph nodes and edges
5. let a user propose a rules change and rerun simulations against that proposal
6. compare baseline vs candidate outcomes before accepting or discarding the change

## Core User Stories

### 1. Machine Authoring

- As a designer, I can define game phases, transitions, guards, actions, and context in a machine-first format.
- As a designer, I can inspect that machine visually without having to read raw code.
- As a designer, I can trace where rules live: state entry, state exit, actions, or evaluators.

### 2. Simulation Overlay

- As a designer, I can run batches of simulated games against the current rule set.
- As a designer, I can see observed values overlaid on the machine:
  - node visit counts
  - transition frequency
  - average resource deltas
  - failure/termination hotspots
  - average duration/turn count by phase
- As a designer, I can switch between multiple overlay lenses such as:
  - money flow
  - pressure flow
  - event flow
  - action-frequency flow

### 3. Rule Proposal Loop

- As a designer, I can propose a rule change without committing it immediately.
- As a designer, I can rerun simulations against the proposal.
- As a designer, I can compare baseline vs proposed outcomes visually and numerically.
- As a designer, I can accept the proposal into the working rules set, discard it, or keep iterating.

### 4. Engine Hooking

- As a developer, I can plug an existing game engine into the bench through a stable adapter contract.
- As a developer, I can emit simulation traces in a normalized format that the bench can render without game-specific UI code.
- As a developer, I can keep the bench repo independent from any one game implementation.

## Non-Goals For Initial Scaffold

- migrating EcoMoguls engine code yet
- production-grade multiplayer or collaboration
- persistence-heavy authoring workflows
- generalized plugin marketplace

## Initial Functional Requirements

### State Machine Layer

- Must support executable machine definitions.
- Must support hierarchical states and explicit transitions.
- Must support guards and actions.
- Must expose graph metadata that can be rendered in a custom UI.

### Simulation Trace Layer

- Must define a normalized event/trace format.
- Must support:
  - node entries
  - transition traversals
  - action execution
  - resource deltas
  - simulation end reason
- Must aggregate traces into comparable metrics.

### Rule Proposal Layer

- Must treat rule proposals as isolated candidates against a baseline.
- Must support baseline run set and candidate run set side-by-side.
- Must expose a clear accept/discard flow.

### Visualization Layer

- Must render the state machine on a web canvas/graph surface.
- Must support overlays on nodes and edges.
- Must support layout recomputation.
- Must support selecting a node/edge to inspect detailed metrics.

## Initial Technical Direction

- Machine engine: `xstate`
- Machine graph helpers: `@xstate/graph`
- Visual graph surface: `@xyflow/react`
- Layout engine: `elkjs`

