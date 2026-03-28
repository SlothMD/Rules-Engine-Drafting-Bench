# AI And Resolution Notes

## Purpose

Record the intended role of LLM-assisted behavior in the bench so the product does not drift into either:

- pretending everything is deterministic when it is not
- treating the model as a magical opaque authority

## Design Intent

The bench should fall back to heuristic and deterministic logic wherever that is sufficient.

The bench is also explicitly intended to lean on LLM support where that is the right tool, especially for:

- encoding natural-language rulesets into normalized rule blocks
- identifying ambiguities and contradictions in messy source material
- interviewing the user to resolve unclear intent
- restating formalized rules in clear human-readable language

## Authority Boundary

LLM output is not canonical truth by itself.

The intended flow is:

1. ingest free text or source material
2. use deterministic parsing and heuristics where possible
3. use LLM assistance where needed to infer likely structure or ask clarification questions
4. normalize the result into formal rule blocks
5. require user confirmation or correction before treating the normalized result as canonical

## Local-First Preference

The product should be architected so LLM support can be local-first.

For this project owner in particular, the preferred operating mode is local-only whenever practical.

The product should still be able to support remote LLM providers later as a configurable option.

This means the architecture should avoid hard-coding cloud-only assumptions into:

- ingestion
- clarification interviews
- rule normalization
- explanation layers

Examples of acceptable future remote providers include hosted APIs such as Google Cloud or OpenRouter, provided they remain optional and replaceable.

## Practical Implication

The system should separate:

- deterministic transformation steps
- heuristic parsing steps
- LLM-assisted inference and clarification steps

That separation keeps the pipeline inspectable, replaceable, and compatible with local-only model backends later.
