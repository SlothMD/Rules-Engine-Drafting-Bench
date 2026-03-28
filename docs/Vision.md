# Vision

## Product Vision

Rules Engine Drafting Bench is a design tool that helps game developers formalize, inspect, and refine their game engine through an explicit state-machine and systems-thinking workflow.

It should allow a designer to:

- feed game rules into the system
- encode those rules into formal logic as a state machine
- see the game flow modeled visually
- gain visibility into gaps, breakpoints, and pressure points in the design
- adjust rules and flow from a data-driven, systems-oriented perspective

## Product POV

- The point of view is grounded in board-game design.
- The tool should still remain applicable to both board games and computer games.
- The emphasis is not on rendering a game for players.
- The emphasis is on helping designers understand and improve the structure of the game engine itself.

## Target Audience

- professional game designers
- amateur game designers
- developers working closely with designers on formalizing rules and simulation behavior

## Intended Outcome

The product should make it easier for a designer to move from:

- intuitive or text-only rules

to:

- explicit machine-readable flow
- observable simulation behavior
- structured rule iteration with visible consequences

## Bench Direction

In its strongest form, the bench should support a workflow where a user can:

1. inspect the visual state machine
2. run simulation batches
3. observe value and pressure flow across nodes and edges
4. propose a rules change
5. rerun simulations against that proposal
6. compare baseline vs candidate flow
7. accept, discard, or continue iterating

## MVP Focus

The MVP is intentionally narrow.

It should focus on:

- encoding existing rules
- formalizing those rules into machine-readable logic
- visually presenting the rules as a state machine
- allowing the user to correct the machine representation
- enabling automated testing against those rules

The MVP should not try to solve everything at once.

Specifically post-MVP:

- recommendations for rule improvement
- comparison of observed rules performance against natural-language goals and design intent
- deeper tuning guidance layers beyond correction and validation

## Scope Guidance

- This is expressly a design and engine-inspection tool.
- It is not primarily a content-authoring suite, player-facing companion, or polished game client.
- Its value comes from turning rules into inspectable structure and turning outcomes into comparable evidence.
- Free text is an input and evidence layer, not canonical executable truth.
- The tool is intended to use deterministic logic where possible and LLM assistance where needed, especially in rule encoding and ambiguity resolution.
- Detailed project constraints live in [Constraints](./Constraints.md).
- Adoption goals live in [Success Criteria](./Success-Criteria.md).
- AI and resolution notes live in [AI And Resolution Notes](./AI-And-Resolution-Notes.md).
