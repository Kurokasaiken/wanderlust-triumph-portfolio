# Architecture

This is a high-level architectural description of Wanderlust: Triumph. It is
written for technical evaluation and intentionally avoids exposing production
source code, proprietary rule parameters, complete content schemas or exact
balance tables.

![System context](../diagrams/system-context.png)

## Architectural shape

The project is a TypeScript single-page application with a strong separation
between:

- **presentation** — React panels, HUD elements, expedition interfaces and the
  PixiJS world surface;
- **state orchestration** — shared stores, selectors, UI/session bridges and
  config-driven assembly;
- **domain/simulation systems** — quests, time/jobs, economy, combat analysis,
  probabilistic resolution and persistence;
- **validation tooling** — focused unit tests, component tests, deterministic
  simulation tests, browser probes and build verification.

The codebase is large and actively evolving. The useful architectural story is
therefore not “one perfect layered monolith”; it is an explicit effort to keep
rules, configuration, presentation and verification separable while the game
design is still moving.

## Technology stack

| Area | Technology in the audited build |
|---|---|
| Application/UI | React 19.2.x, TypeScript 5.9.x |
| Build/dev tooling | Vite 6.x |
| World rendering | PixiJS 8.22.x, WebGL |
| Shared state | Zustand 5.x plus local React state/context where appropriate |
| Validation schemas | Zod 4.x |
| Styling | Tailwind CSS 4.x and project-specific skin/theme variables |
| Localization | i18next 26.x, react-i18next 17.x |
| Unit/component tests | Vitest 4.x, Testing Library |
| Browser/runtime tests | Playwright 1.56.x |
| Desktop integration | Tauri API 2.x, with browser storage fallback |

These are versions declared in the audited project on 2026-12-15, not a claim
that every surface uses every dependency in the same way.

## Presentation architecture

The presentation layer is split into two broad families:

1. **React/UI surfaces** — HUD, menus, roster, quest panels, dialogs, settings
   and report presentation. React is used where accessibility, input structure,
   localization and rapid interface iteration matter.
2. **GPU world surface** — the painted world map is rendered through PixiJS.
   It owns camera movement, visual layers, shader/mesh effects, staged warmup
   and quality-aware asset activation.

DOM overlays remain deliberately present for some world-space interactions. The
project does not treat “everything must be canvas” as a virtue; React elements
are used when they are the clearer semantic tool.

## State orchestration

Shared game state is coordinated through stores and selectors rather than being
distributed ad hoc across components. Local UI state remains local where that
is the correct boundary. Session-level objects bridge domain simulation into
UI-consumable shapes.

The intended benefits are:

- testable transitions outside React;
- explicit subscriptions instead of broad render cascades;
- clearer seams for saving/loading;
- controlled integration between simulation clocks and presentation.

The project has not finished consolidating every legacy path. This is normal
for the current stage, but it is one reason the portfolio avoids claims of
final production architecture.

## Domain systems

The main domain systems are designed as separable modules. At a high level:

- **Mission Planner** computes exact outcome distributions for possible party
  and loadout choices using dynamic programming.
- **Quest execution** applies time, encounters, choices, consequences and run
  state transitions.
- **Quest simulation** reuses the real execution engine under seeded randomness
  for reproducible Monte Carlo analysis.
- **Combat tooling** simulates turn-based engagements and aggregates many runs
  for balancing insight.
- **Economy/jobs/survival systems** model parts of settlement pressure, though
  their final player-facing loop remains incomplete.

A recurring architectural principle is that a forecast should not be a separate
fantasy model. Where possible, planning, resolution and validation share the
same conceptual model so the player-facing prediction has a meaningful relation
to what the game does.

## Configuration boundary

The project follows a config-first direction: balance values, UI parameters,
quality tiers, timing and presentation configuration should live in typed or
schema-visible configuration rather than being hidden throughout components.

This has two advantages:

- design iteration can be reviewed as data rather than scattered control flow;
- AI coding agents can be constrained by explicit contracts and invariants.

The complete production balancing configuration is commercially sensitive and
is not included in this portfolio.

## Persistence architecture

![Persistence envelope](../diagrams/persistence-envelope.png)

Persistence is organized around asynchronous storage adapters and versioned
snapshot envelopes. The simplified lifecycle is:

1. serialize domain state into a versioned envelope;
2. validate the shape at the boundary;
3. attach integrity metadata;
4. write through the available storage adapter;
5. on load, parse, verify integrity, migrate if needed and reject invalid data.

The important design decision is to treat persistence as a boundary problem,
not as `JSON.stringify` sprinkled through gameplay code. Corrupt or incompatible
payloads should fail loudly enough to protect the player state.

## Validation architecture

Validation is not only “run the test suite”. The project uses several layers:

- focused pure-function tests for probability mathematics;
- deterministic seeded simulation tests for reproducibility;
- component tests for important UI contracts;
- browser/runtime witnesses for rendered surfaces;
- static build checks;
- simulation aggregation for balancing.

Some test files are legacy implementation-contract tests that inspect source
text or old behavior. These need maintenance and are disclosed in
[TESTING_AND_VALIDATION.md](TESTING_AND_VALIDATION.md).

## Rendering architecture

The world renderer uses PixiJS as a controlled rendering surface rather than a
loose collection of sprites. Important architectural concerns include:

- staged boot and warmup;
- quality tiers and device-aware asset activation;
- zoom bounds and device-scale constraints;
- layered atmospheric treatment and a dev-gated day/night transition;
- DOM world overlays for interaction where appropriate;
- runtime probes that verify a real booted surface.

The world renderer is one of the strongest visible engineering areas, but the
portfolio does not expose the original artwork pipeline, editable assets or
production rendering code.

## Security/IP boundary in this portfolio

The public portfolio contains only:

- explanatory documentation;
- simplified diagrams created specifically for presentation;
- flattened screenshots;
- small synthetic illustrative examples.

It does not contain production source files, original Git history, full quest
or event definitions, progression tables, balance parameters, editable artwork,
private agent instructions or complete implementation details.
