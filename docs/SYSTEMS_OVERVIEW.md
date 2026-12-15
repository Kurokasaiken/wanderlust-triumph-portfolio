# Systems overview

This page summarizes major systems by verified implementation maturity. The
labels are deliberately conservative:

- **Implemented** — working in the current build and covered by meaningful
  focused tests or runtime evidence.
- **Partial** — real foundations exist, but important player-facing integration
  or depth is missing.
- **Tooling / internal** — implemented as development or balancing tooling
  rather than a finished player-facing feature.
- **Experimental / gated** — implemented branch or harness exists, but rollout
  is intentionally disabled or not yet approved.

## World presentation — implemented, active

The current `/game` surface uses a PixiJS/WebGL world map with a staged boot,
warm-up, pan/zoom camera, anchors and layered visual effects. The audited
runtime capture booted without a page error and showed the painted world after
the startup sequence.

Important architectural qualities:

- world coordinates are separated from screen/HUD coordinates;
- visual layers can be enabled according to quality/device profile;
- boot is intentionally controlled so the player does not see a partially
  warmed surface;
- DOM overlays are used where React/input semantics are preferable;
- runtime probes can observe the actual canvas rather than relying only on
  source inspection.

Commercially sensitive art sources and editable assets are not included in this
portfolio.

## Village and settlement layer — implemented surface, partial simulation

The village surface exists as a current runtime screen with painted environment,
resource readout and time controls. Underneath it, the project contains engines
for production, economy, market, survival and injury pressure. These systems are
real, but the complete satisfying construction/economy loop is not yet assembled
into the intended final play experience.

This distinction matters: the village is not merely a mockup, but it is also not
yet a finished management game economy.

## Residents, workers and heroes — implemented, evolving

Residents can be modeled as people with availability, fatigue, health, wounds,
death state and expedition participation. The roster and assignment interfaces
are implemented and continue to evolve visually and mechanically.

Planned or partial depth includes richer equipment identity, more expressive
long-term progression and stronger integration between local work, hero growth
and expedition outcomes.

## Quest expeditions — implemented slice

The quest system has a real executable slice: an offer becomes an expedition;
the party travels; authored situations are encountered; choices and checks are
resolved; consequences are applied; the expedition can retreat, fail, lose
members or return with a report.

A scene-led quest presentation branch exists and has runtime/test-harness
captures. Its presentation is still under active validation, so it must be
described as experimental rather than final approved gameplay.

Sensitive material intentionally withheld: full quest definitions, event
scripts, narrative database, encounter catalog, loot tables and progression
content.

## Mission Planner — implemented and tested

The Mission Planner evaluates party/loadout combinations through an exact
probability model rather than relying only on repeated random samples. Dynamic
programming computes outcome distributions over possible check results. The
planner and stochastic resolver share model concepts so the preview and the
actual resolution path remain aligned.

Audit evidence: 47 focused tests passed in the mission planner math/engine and
resolver suites during the 2026-12-15 audit.

## Quest simulation and forecasting — implemented and tested

The quest simulation layer supports exact analysis for individual checks and
seeded Monte Carlo simulation through the real quest engine. Seeding makes
counterfactuals reproducible: the same party, quest state and seed produce the
same sequence of stochastic outcomes.

This is important both for validation and design review. It lets the project
answer questions such as “how often does this party survive?” without treating
one lucky run as evidence.

Audit evidence: 67 focused tests passed in the quest run/forecast suites during
the 2026-12-15 audit.

## Time progression — partial, with disclosed test debt

Time, day/night state, speed controls and tick-driven behavior exist in the
application. However, the focused legacy TimeEngine suite currently exposes unresolved semantics around activity outcomes, stat progression, auto-repeat and fatigue recovery. The audit does
not present those failures as proof that the current `/game` clock is broken;
they may reflect old contracts or superseded integration. They are nevertheless
real test failures and are disclosed in the validation document.

## Combat and balancing laboratory — implemented as tooling

The combat system includes turn-based simulation primitives, aggregation and
Monte Carlo balancing analysis. It is useful for exploring outcome
distributions, confidence intervals, stalemate detection and stat sensitivity.

At the current stage this is strongest as a balancing laboratory. It should not
yet be represented as a finished player-facing combat experience.

## Persistence — implemented foundations, mixed legacy validation

Persistence uses an asynchronous storage abstraction and a versioned snapshot
envelope. Snapshots carry schema/version information and integrity checks, and
migration logic can upgrade older payloads. Zod validation is used at important
boundaries.

The modern focused serializer suite passes. At the same time, some legacy
persistence tests are stale or currently failing, including a syntax-broken
chaos harness. The portfolio therefore claims solid foundations, not universal
persistence maturity.

## Configuration, skins and localization — implemented infrastructure

The project has a strong config-first culture: balance and UI parameters are
separated from implementation where practical. It also contains skin/theme
infrastructure and react-i18next localization. These systems matter because
they let design iteration happen without rewriting core logic.

The complete proprietary balance configuration is not published.
