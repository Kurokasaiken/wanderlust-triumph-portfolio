# Development approach

Wanderlust: Triumph is an independent game directed by **Fausto Boni** and
implemented through a deliberate human-directed, AI-assisted workflow.

This document exists because the honest division of labor is part of the
engineering story. The project neither claims that the owner personally wrote
every line of source code nor reduces the owner's role to “prompting AI”.

## Ownership and direction

The owner is responsible for:

- product vision and fantasy;
- game-system goals and constraints;
- prioritization and scope control;
- acceptance criteria;
- technical direction and architectural boundaries;
- evaluation of trade-offs proposed by agents;
- final decisions between alternatives;
- review of implementation results;
- validation standards and integration decisions;
- protection of proprietary content and commercial potential.

Final decisions are not delegated: product, design, technical and validation
decisions are made by the owner. In practice, this means the owner decides not
only *what* should exist but also
what evidence is required before a claim is accepted. A visually attractive
mockup, a passing but obsolete test, or a plausible agent explanation is not
treated as sufficient proof by itself.

## AI coding agents as implementation force

AI coding agents are used extensively for:

- implementing features and refactors;
- writing and repairing tests;
- exploring implementation alternatives;
- analyzing existing architecture;
- constructing harnesses, probes and diagnostic tooling;
- documentation drafts and consistency checks;
- repetitive mechanical work under explicit constraints.

Agents are most effective when the owner supplies sharp boundaries: invariants,
forbidden actions, examples of desired behavior, verification commands and
clear statements of what must not change.

## Why this workflow is used

The project is large for a solo independent developer: the audited private
codebase contains roughly **2,700+ TypeScript/TSX source files** and hundreds of
thousands of lines of application/test/support code. AI assistance makes that
scope tractable, but it also creates risks:

- confident but incorrect explanations;
- implementation drift from product intent;
- tests that inspect implementation details rather than behavior;
- over-expansion of scope;
- plausible refactors that break subtle contracts;
- accidental exposure of proprietary material.

The development process is therefore built around direction, constraints and
verification rather than blind delegation.

## Decision loop

A typical loop looks like this:

1. **Owner intent** — the owner states desired behavior, aesthetic direction or
   a system requirement.
2. **Context grounding** — existing code, docs, tests and prior decisions are
   inspected; assumptions are corrected.
3. **Options and trade-offs** — implementation approaches are compared. The
   owner may request alternatives rather than accepting the first proposal.
4. **Bounded implementation** — agents implement a narrow slice under explicit
   constraints.
5. **Verification** — focused tests, build checks, deterministic simulations or
   runtime witnesses are run.
6. **Owner review** — the owner evaluates whether the result is the intended
   product behavior, not merely whether a command exited successfully.
7. **Integration or rejection** — the result is kept, revised, gated or rejected.

## Validation culture

The project favors evidence appropriate to the claim:

- pure mathematics → focused deterministic unit tests;
- stochastic behavior → seeded reproducibility and Monte Carlo aggregation;
- persistence correctness → schema/integrity tests and corruption cases;
- UI behavior → component tests and browser-level probes;
- visual/world claims → runtime captures that can actually be inspected;
- build integration → static build checks.

The owner does not treat raw test-file counts as proof of quality. Historical
tests may be obsolete, brittle or excluded. Current verification status is more
important than impressive totals.

## Configuration-first and governance constraints

The project uses config-first patterns, typed boundaries and project-specific
rules to reduce uncontrolled agent edits. This is especially important when AI
agents are fast but lack durable product judgment.

The exact internal agent instructions and governance files are private because
they can reveal proprietary workflow details and project internals. Their
existence is relevant here only as evidence that AI usage is disciplined rather
than casual.

## What this demonstrates

The portfolio is intended to demonstrate that the owner can:

- define complex game systems;
- choose between engineering trade-offs;
- direct AI implementation without surrendering product judgment;
- read validation evidence critically;
- distinguish implemented functionality from aspiration;
- protect intellectual property while still communicating technical substance.
