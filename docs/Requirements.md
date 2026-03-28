# Requirements

## Product Goal

Stand up a separate rules-engine drafting bench that can:

1. model game flow as an executable state machine
2. visualize that flow as an interactive graph
3. run simulation batches against the current rules
4. project observed value flow and pressure flow onto graph nodes and edges
5. let a user propose a rules change and rerun simulations against that proposal
6. compare baseline vs candidate outcomes before accepting or discarding the change

Detailed constraints are defined in [Constraints](./Constraints.md).

## Core User Stories

### 1. Machine Authoring

- As a designer, I can define game phases, transitions, guards, actions, and context in a machine-first format.
- As a designer, I can inspect that machine visually without having to read raw code.
- As a designer, I can trace where rules live: state entry, state exit, actions, or evaluators.
- As a designer, I can read the formal encoding in a human-legible form rather than only as low-level machine structure.

### 2. Simulation Overlay

- As a designer, I can run batches of simulated games against the current rule set.
- As a designer, I can see observed values overlaid on the machine:
  - node visit counts
  - transition frequency
  - average resource deltas
  - failure/termination hotspots
  - average duration/turn count by phase
- As a designer, I can inspect key resource and signal metrics by phase and over time:
  - median values
  - variance
  - changes over time
  - changes by phase
  - attribution back to the rule or rules driving the flow
- As a designer, I can switch between multiple overlay lenses such as:
  - money flow
  - pressure flow
  - event flow
  - action-frequency flow
  - token and tracker flow

### 3. Rule Proposal Loop

- As a designer, I can propose a rule change without committing it immediately.
- As a designer, I can rerun simulations against the proposal.
- As a designer, I can compare baseline vs proposed outcomes visually and numerically.
- As a designer, I can see the actual impact of a proposal stated plainly in text, such as a rule change shifting the median and variance of a resource during a specific phase.
- As a designer, I can accept the proposal into the working rules set, discard it, or keep iterating.

### 4. Engine Hooking

- As a developer, I can plug an existing game engine into the bench through a stable adapter contract.
- As a developer, I can emit simulation traces in a normalized format that the bench can render without game-specific UI code.
- As a developer, I can keep the bench repo independent from any one game implementation.

### 5. Rules Ingestion And Clarification

- As a designer, I can provide rules in natural language from a broad range of source formats.
- As a designer, I can receive a best-guess formal encoding rather than having to hand-author every machine detail from scratch.
- As a designer, I can see ambiguities and contradictions flagged immediately.
- As a designer, I can correct those ambiguities directly in the tool.
- As a designer, I can be asked targeted clarification questions when the system cannot confidently infer intent.

## Non-Goals For Initial Scaffold

- migrating EcoMoguls engine code yet
- production-grade multiplayer or collaboration
- persistence-heavy authoring workflows
- generalized plugin marketplace

## MVP Scope

The MVP is narrowly focused on:

- ingesting existing rules
- formalizing them into machine-readable flow
- rendering the resulting state machine visually
- allowing user correction
- running automated testing against the encoded rules
- surfacing ambiguities, contradictions, and dead ends in that encoding

Explicitly out of MVP:

- recommendations for how to improve the design
- automated comparison of actual rules behavior against natural-language goals and intent
- advanced prescriptive tuning guidance

## Initial Functional Requirements

### State Machine Layer

- Must support executable machine definitions.
- Must support hierarchical states and explicit transitions.
- Must support guards and actions.
- Must expose graph metadata that can be rendered in a custom UI.
- Must optimize for machine traversability for both simulation and graph rendering.
- Must retain a human-readable representation alongside the machine-facing structure.
- Must surface ambiguities, contradictions, unreachable states, and dead ends as first-class diagnostics.
- Must use a narrow, opinionated schema in MVP to preserve determinism and validation quality.

### Simulation Trace Layer

- Must define a normalized event/trace format.
- Must support:
  - node entries
  - transition traversals
  - action execution
  - resource deltas
  - simulation end reason
- Must support tagging trace events with phase, turn/round, actor, and originating rule references when available.
- Must aggregate traces into comparable metrics.
- Must stay cheap enough to support relatively large-repetition simulation runs without bespoke per-game UI work.

### Rule Proposal Layer

- Must treat rule proposals as isolated candidates against a baseline.
- Must support baseline run set and candidate run set side-by-side.
- Must expose a clear accept/discard flow.
- Must generate both visual and textual explanations of observed proposal impact.
- Must support statements in the form:
  - rule changed
  - metric changed
  - phase or time window affected
  - baseline median/variance
  - candidate median/variance

### Rules Ingestion Layer

- Must accept natural-language rules input.
- Must be designed to support multiple source formats over time.
- Must emit a best-guess formal representation instead of requiring perfect structured input.
- Must normalize into a constrained schema rather than a free-form intermediate representation.
- Must surface ambiguities and contradictions clearly.
- Must support user correction of inferred structure.
- Must preserve enough provenance that the user can see what source text led to what formal inference.
- Must preserve enough semantic structure that the encoded result can be translated back into human-readable rule text.
- Should be designed so an ambiguity-resolution interview layer can be added without rewriting the core pipeline.

### Deployment And Service Layer

- Must be compatible with an API-first architecture for ingestion, simulation, comparison, and explanation workflows.
- Must not require the web presentation layer to be the canonical execution host for business logic.
- Must still allow local in-process execution for Electron and local-only workflows.

### Visualization Layer

- Must render the state machine on a web canvas/graph surface.
- Must support overlays on nodes and edges.
- Must support layout recomputation.
- Must support selecting a node/edge to inspect detailed metrics.
- Must make breakpoints, dead ends, and high-traffic loops visually legible.
- Must support phase-aware and time-aware resource views.
- Must be able to show how information signals move through the game engine, not only whether a path was traversed.

### Metrics Layer

- Must treat phases and every tracked in-game signal as analyzable metrics domains.
- Must support resources and signals such as:
  - tokens
  - victory points
  - trackers
  - any other marker or value explicitly defined by the game rules
- Must expose, at minimum:
  - median
  - variance
  - change over time
  - change by phase
  - run count
- Must support drilling from an aggregate metric back to the rule or rules most directly responsible for the observed flow.

## Initial Technical Direction

- Machine engine: `xstate`
- Machine graph helpers: `@xstate/graph`
- Visual graph surface: `@xyflow/react`
- Layout engine: `elkjs`

Detailed success criteria are defined in [Success Criteria](./Success-Criteria.md).
