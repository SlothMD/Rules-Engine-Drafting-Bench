# Migration Hook

## Purpose

Define the clean landing place for future engine migration without moving code yet.

## First Target

EcoMoguls is the first expected adapter consumer, but this repo should remain game-agnostic.

## What Will Move Later

- state/phase definitions
- round-loop transitions
- simulation entry points
- rule-summary generation
- normalized telemetry adapters

## What Should Not Move Blindly

- DOM/UI rendering
- art or branding assets
- game-specific content files unless needed for adapter tests
- simulator copy intended only for current player-facing pages

## Adapter Boundary

Migration should only begin after:

1. machine spec contract exists
2. simulation trace contract exists
3. proposal comparison contract exists
4. web bench can render placeholder data end-to-end
5. ingestion boundary can emit a candidate machine with ambiguities and provenance
