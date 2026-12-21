# Wanderlust: Triumph

**PREPARE · ENDURE · TRIUMPH**

*An independently directed fantasy strategy and settlement-management game —
portfolio edition.*

![Wanderlust: Triumph world map, current development build](media/screenshots/world-map-current.jpg)

> **Status:** active independent development. The repository you are reading
> is a curated technical showcase, not a game download and not an open-source
> release. The production implementation is not part of this portfolio and remains proprietary.

## What is Wanderlust: Triumph?

Wanderlust: Triumph is a fantasy strategy and management game about keeping a
frontier settlement alive while sending fragile, developing heroes into a
hostile world.

The intended play loop is:

1. **Prepare** — read the world, assign workers, equip a party and evaluate
   risk before committing it.
2. **Endure** — expeditions unfold over time through travel, authored events,
   injuries, deaths, resource pressure and retreats.
3. **Triumph** — survivors return with loot, experience, scars and stories;
   the settlement converts those outcomes into growth, memory and new options.

The current development build already contains a navigable painted world
surface, a settlement screen, quest/expedition interfaces, party assignment,
skill-check resolution, probabilistic mission planning, deterministic seeded
quest execution, persistence infrastructure and a combat/balancing laboratory.
It is **not yet a complete commercial game loop**: building economy, hero
equipment depth, broader content and release polish remain in progress.

## Developed with Mind Weaver

Wanderlust: Triumph is a real-world application of
[Mind Weaver](https://github.com/Kurokasaiken/mind-weaver), Fausto Boni's
human-in-the-loop AI orchestration workflow. Product direction, game design,
requirements clarification, architectural decisions, agent implementation and
validation run through clarification and multi-AI deliberation first, explicit
human approval before execution, and persistent evidence afterwards.

This is not a controlled benchmark, and not every task used every Mind Weaver
component. The public Mind Weaver edition is sanitized and does not expose the
entire private implementation used here. For players: this section is about
how the game is directed and validated — the game itself is presented above.

## Selected current screens

![Village management screen, current development build](media/screenshots/village-screen-current.jpg)

<sub><b>Village surface.</b> Current runtime capture: painted settlement, resource readout and time controls.</sub>

![Experimental scene-led quest interface in the development harness](media/screenshots/quest-scene-experimental.jpg)

<sub><b>Quest expedition interface.</b> Implemented scene-led branch captured in the development harness; the composition is still under active validation and is not presented as final approved gameplay.</sub>

The screenshots are flattened raster captures for presentation only. They are
not editable source art and do not grant reuse rights.

## Implemented systems — honest maturity

| System | Current maturity | What is real today |
|---|---:|---|
| Painted world presentation | **Implemented, active** | PixiJS/WebGL world canvas, pan/zoom, ambient layers, map markers and HUD integration; the cinematic day/night transition exists but is currently dev-gated. |
| Village surface | **Implemented, partial simulation** | Painted village view and management UI exist; deeper construction/economy interactions are still being connected. |
| Heroes, workers and roster | **Implemented, evolving** | Residents have status, fatigue, HP, stats, wounds, death and expedition availability; full hero equipment depth is incomplete. |
| Quest expeditions | **Implemented slice** | Authored expedition runs, travel phases, choices, consequences, retreat/flee logic, wounds/death, reports and persistence seams. |
| Probabilistic mission planning | **Implemented and tested** | Exact dynamic-programming forecast for party composition and loadout; stochastic resolver samples the same model. |
| Quest simulation / forecasting | **Implemented and tested** | Exact single-check analysis plus seeded Monte Carlo through the real quest engine for counterfactual evaluation. |
| Time progression | **Partially implemented** | Tick/day/night concepts exist, but legacy TimeEngine tests currently expose unresolved activity/fatigue semantics; the integrated gameplay clock is still evolving. |
| Combat/balancing laboratory | **Implemented as a tool** | Turn-based combat simulation, Monte Carlo aggregation, confidence intervals and stat-analysis tooling. |
| Save/persistence | **Implemented foundations** | Async storage abstraction, versioned snapshot envelope, checksum validation and migration path; not all legacy persistence suites are current. |
| Settlement economy depth | **Partial / incomplete** | Production, market and survival engines exist in the codebase, but the complete satisfying economy loop is not assembled yet. |

## Technical stack

- **React 19 + TypeScript** for the application and UI.
- **Vite 6** for development/build tooling.
- **PixiJS 8 / WebGL** for the world surface and shader/mesh-driven rendering.
- **Zustand 5** for shared game state; React state/context for local UI state.
- **Zod 4** for configuration and snapshot validation.
- **react-i18next / i18next** for localization infrastructure.
- **Vitest 4 + Testing Library** for unit/component verification.
- **Playwright** for browser-level and visual/runtime probes.
- **Tauri APIs** are present as an optional desktop persistence/runtime path.

Exact dependency versions are documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Technical case studies

The portfolio focuses on verified engineering decisions rather than exposing
production code:

1. [Exact mission forecasting with dynamic programming](docs/TECHNICAL_CASE_STUDIES.md#1-exact-mission-forecasting-with-dynamic-programming) — analytical outcome distributions shared by planner preview and resolver.
2. [Seeded quest simulation against the real engine](docs/TECHNICAL_CASE_STUDIES.md#2-seeded-quest-simulation-against-the-real-engine) — reproducible counterfactuals and Monte Carlo validation.
3. [Versioned, integrity-checked persistence envelopes](docs/TECHNICAL_CASE_STUDIES.md#3-versioned-integrity-checked-persistence-envelopes) — schema-validated snapshots with migration and corruption detection.
4. [Monte Carlo combat balancing](docs/TECHNICAL_CASE_STUDIES.md#4-monte-carlo-combat-balancing) — statistical aggregation rather than single anecdotal battles.
5. [PixiJS/WebGL world rendering](docs/TECHNICAL_CASE_STUDIES.md#5-pixijswebgl-world-rendering) — one GPU world surface with boot warmup, layered effects and runtime probes.

## How the project is directed

Wanderlust: Triumph is directed by **Fausto Boni**, who defines the product
vision, game systems, functional requirements, design constraints and technical
direction. AI coding agents are used extensively for implementation. The owner
evaluates proposed approaches, requests alternatives and trade-offs when
needed, makes final decisions, reviews results and directs validation and
integration.

This is not presented as “the owner personally wrote every line of code”, nor
as mere prompting. The owner's role is product ownership, system design,
technical decision-making, agent coordination, review and validation direction.
Implementation details and the exact division of labor are discussed in
[docs/DEVELOPMENT_APPROACH.md](docs/DEVELOPMENT_APPROACH.md).

## Verification snapshot

A targeted audit was run on 2026-12-15 rather than relying on historical
claims. Highlights:

- Mission Planner focused suites: **47 passing tests** across math, engine and resolver.
- Quest run/forecast focused suites: **67 passing tests**.
- Snapshot serializer suite: **17/17 passing**.
- Combat Monte Carlo suite: **6/6 passing**.
- Rendering-focused unit probes: see current details in [docs/TESTING_AND_VALIDATION.md](docs/TESTING_AND_VALIDATION.md).
- The same audit found genuine unresolved issues in legacy time/persistence suites. They are disclosed, not hidden.

The project is therefore best described as a **large, ambitious, actively
validated development system**, not as production-ready software.

## Documentation

- [Game overview](docs/GAME_OVERVIEW.md)
- [Systems overview](docs/SYSTEMS_OVERVIEW.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Technical case studies](docs/TECHNICAL_CASE_STUDIES.md)
- [Development approach](docs/DEVELOPMENT_APPROACH.md)
- [Testing and validation](docs/TESTING_AND_VALIDATION.md)
- [Project status](docs/PROJECT_STATUS.md)
- [Copyright and IP](docs/COPYRIGHT_AND_IP.md)

## Copyright and permitted use

Copyright (c) 2026 Fausto Boni. All rights reserved.

This project and its original code, artwork, designs, documentation, game
content and other original materials are proprietary. No permission is granted
to reproduce, redistribute, modify, commercially exploit or create derivative
works from these materials without prior written permission, except where
applicable law provides otherwise. See [LICENSE](LICENSE).

This repository is a portfolio showcase. It is not an open-source release.
