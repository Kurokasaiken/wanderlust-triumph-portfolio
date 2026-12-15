# Technical case studies

These case studies are based on the audited implementation, but they are not a
source release. They explain problems, decisions and validation at a technical
level while withholding proprietary formulas, parameters, complete schemas and
content tables.

A small synthetic TypeScript example is included at
[`examples/exact-outcome-forecast.ts`](../examples/exact-outcome-forecast.ts).
It is clearly labeled as illustrative and is **not** the production algorithm.

---

## 1. Exact mission forecasting with dynamic programming

### Problem

A mission/quest decision is risky because a party is not simply “strong” or
“weak”. Different party compositions and loadouts create different probability
distributions over success, mixed outcomes, failure, injury and loss.

A purely sample-based preview would be unstable: two players looking at the same
mission could see different estimates merely because random samples differed.
That would undermine trust in the planner.

### Design requirements

- Preview outcome risk before committing a party.
- Keep the planner conceptually aligned with the resolver.
- Support exact distributions where the finite state space makes that possible.
- Keep the model deterministic for a fixed input.
- Avoid exposing or depending on one particular UI presentation.

### High-level solution

The Mission Planner models finite outcome branches as a dynamic-programming
problem. Repeated states are collapsed, probabilities are accumulated exactly,
and the final distribution is exposed to the planning UI. A stochastic resolver
can then sample from the same conceptual model when an actual mission is played.

The audited implementation notes describe the exact model as approximately
`O(n · 3^m)` for the relevant finite branching structure. The important point
is not the exact asymptotic label; it is that the design consciously trades a
bounded exact computation for trustworthy forecast output.

A simplified public illustration of the *kind* of state-collapse idea is in
[`examples/exact-outcome-forecast.ts`](../examples/exact-outcome-forecast.ts).
It uses invented data and is not the production model.

### Trade-offs and constraints

- Exact DP is more constrained than free-form simulation; the state representation
  must remain finite and carefully bounded.
- Monte Carlo scales more easily to rich detail, but gives sampling noise.
- The planner must avoid becoming a separate game rules fork. Shared model
  concepts matter more than duplicated formulas.
- Exactness improves trust, but the UI still has to communicate uncertainty in
  human-readable terms.

### Validation

The 2026-12-15 audit ran focused Mission Planner suites for math, engine and
resolver behavior: **47 tests passed**. These tests verify distribution behavior,
planner integration and resolver alignment at the focused-unit level.

### Owner direction

The owner directed probability to be part of decision-making rather than hidden
decoration, and required the planner preview to be credible enough to support
real play decisions. The owner also chose not to expose the proprietary model or
its tuning parameters in public material.

### AI-agent contribution

AI coding agents were used extensively for implementation, refactoring and test
construction under project constraints. The owner evaluated architectural
fitness, requested validation and reviewed whether the resulting behavior was
the intended product behavior rather than merely code that compiled.

### Current status

**Implemented and focused-test verified.** Not exposed here: production formulas,
balancing inputs, complete outcome tables, reward coupling and UI integration
code.

---

## 2. Seeded quest simulation against the real engine

### Problem

A quest can be understood neither from one manual playthrough nor from isolated
unit tests alone. The project needs counterfactual answers such as:

- What happens if this party attempts this encounter?
- How often does a run end in retreat, injury or death?
- Is a change to a rule or configuration making the outcome distribution harsher
  in the intended way?

### Design requirements

- Run simulations through the real quest execution path rather than a parallel
  mock whenever possible.
- Make stochastic runs reproducible through explicit seeds.
- Support exact analysis for narrow single-check questions and Monte Carlo for
  full-run distributions.
- Preserve a useful separation between engine behavior and analysis/reporting.

### High-level solution

The quest simulation layer combines two approaches:

1. **Analytic evaluation** for isolated skill/check questions where exact
   enumeration is practical.
2. **Seeded Monte Carlo** for complete quest runs, using deterministic seeded
   randomness so the same scenario can be replayed exactly.

This lets the project distinguish “the model says this branch is possible” from
“this seed produced this particular narrative outcome”. It also makes regression
tests stable even when the underlying behavior is stochastic.

![Quest expedition flow](../diagrams/quest-expedition-flow.png)

### Trade-offs and constraints

- Seeded randomness improves reproducibility, but can create false confidence if
  one seed is treated as representative.
- Monte Carlo requires enough runs for the question being asked; the project does
  not treat small samples as proof.
- Running through the real engine is more faithful but slower and more sensitive
  to coupling than a reduced statistical model.
- Some quest presentation branches are still experimental/gated, so engine
  validity does not imply final UI approval.

### Validation

The audit ran focused quest run and forecast suites: **67 tests passed**. These
include deterministic behavior around quest execution and simulation alignment.
The seeded simulation path is a genuine validation tool, not merely a demo.

### Owner direction

The owner directed the team of agents to treat uncertainty as something that can
be inspected, compared and tested. This reflects a broader product decision:
risk should be legible enough for player planning and developer balancing without
removing the emotional uncertainty of expeditions.

### AI-agent contribution

AI agents implemented simulation harnesses, deterministic randomness plumbing,
test coverage and supporting tooling. The owner reviewed the resulting approach,
distinguishing useful evidence from superficially impressive but misleading
statistics.

### Current status

**Implemented and focused-test verified.** Not exposed here: full quest graph,
event definitions, consequence tables, narrative scripts, loot/reward data and
production engine internals.

---

## 3. Versioned, integrity-checked persistence envelopes

### Problem

A long-running management game depends on trust in saved state. Save corruption,
schema drift and silent partial loads are especially dangerous because they can
destroy hours of progress or produce subtle impossible states.

The project also runs in more than one storage context, so persistence cannot be
hard-coded to one browser API.

### Design requirements

- Asynchronous storage abstraction.
- Versioned snapshot envelope.
- Schema validation at the persistence boundary.
- Integrity metadata to detect corruption.
- Migration path for older snapshots.
- Clear failure behavior instead of silent corruption.

### High-level solution

Persistence is organized as an envelope around domain state. The envelope carries
version/schema metadata, payload data and integrity information. Load paths parse,
validate, verify and migrate before state is admitted back into the game.

![Persistence envelope](../diagrams/persistence-envelope.png)

### Trade-offs and constraints

- Strict validation protects state but increases maintenance when the domain
  evolves.
- Migrations add complexity, but are preferable to silently dropping player
  progress.
- Browser fallback and desktop filesystem behavior have different operational
  constraints.
- A checksum detects corruption; it is not a cryptographic anti-tamper system
  and is not presented as one.

### Validation

The focused snapshot serializer suite passed **17/17 tests** in the audit.
However, the wider persistence area has disclosed legacy failures, including a
chaos-harness suite with a syntax error and older suites that appear tied to
superseded contracts. The honest conclusion is therefore:

- modern serializer/envelope foundations are verified;
- the complete persistence surface is not yet uniformly green;
- legacy tests need deliberate pruning, repair or redesign.

### Owner direction

The owner required persistence to be treated as a reliability boundary, not an
afterthought. The owner also approved transparent reporting of mixed validation
rather than hiding broken legacy tests to make the project look cleaner.

### AI-agent contribution

AI agents implemented serialization, validation and test suites under the
owner's constraints. The owner's role included insisting on migration/versioning
concerns and evaluating failures as product-risk evidence rather than accepting
surface-level test counts.

### Current status

**Implemented foundations with mixed legacy validation.** Not exposed here:
complete production schemas, all payload fields, migration tables and full
storage implementation.

---

## 4. Monte Carlo combat balancing

### Problem

A single combat result is anecdote, not evidence. If a combat system includes
randomness, initiative, damage variation, stalemates or attrition, balancing
requires distributions: win rates, duration, resource loss and confidence in the
estimate.

### Design requirements

- Repeat simulated battles many times under controlled inputs.
- Aggregate outcome statistics rather than relying on one narrative result.
- Detect pathological long/stalemate outcomes.
- Provide enough statistical context to avoid over-reading noise.
- Keep combat analysis usable as a design/balancing laboratory.

### High-level solution

The combat laboratory simulates turn-based engagements and aggregates many runs.
It produces distributions and confidence-oriented summaries used to compare
stat setups, encounter designs or candidate balance changes.

This is engineering infrastructure for design judgment. It does not remove the
need for product decisions; it makes those decisions better informed.

### Trade-offs and constraints

- More samples reduce noise but cost time.
- A simulator can only validate the model it implements; it cannot prove that the
  final player-facing experience is fun.
- Aggregate metrics can hide important tail outcomes, so distributions matter.
- Combat balancing is not yet proof of a finished player-facing combat loop.

### Validation

The focused combat Monte Carlo suite passed **6/6 tests** in the audit. This
supports the correctness of aggregation/test behavior at the focused level. It
is not a claim that final combat tuning is complete.

### Owner direction

The owner directed combat to be treated as a system requiring evidence rather
than vibes. Monte Carlo analysis was chosen because it fits the game's broader
philosophy: uncertainty should be measurable enough to design with, while still
uncertain moment to moment.

### AI-agent contribution

AI agents implemented simulation and aggregation mechanics and tests. The owner
framed the balancing questions, evaluated whether the metrics answered useful
design questions and kept the distinction between tooling maturity and game
maturity explicit.

### Current status

**Implemented as balancing/validation tooling.** Not exposed here: stat
progression tables, exact combat formulas, enemy catalogs and tuning values.

---

## 5. PixiJS/WebGL world rendering

### Problem

The game needs a world surface that feels painted, atmospheric and alive without
sacrificing interaction clarity. A pure DOM implementation becomes awkward for
layered visual effects and large world-space composition; a pure canvas
implementation can make ordinary UI semantics harder.

The project therefore needs a hybrid architecture: GPU rendering for the world,
React/DOM where interaction and accessibility semantics are stronger.

### Design requirements

- Render the painted world through PixiJS/WebGL.
- Provide controlled boot/warmup instead of showing partially loaded visuals.
- Support pan/zoom and world-space anchors.
- Use quality tiers and device-aware constraints.
- Integrate atmospheric/day-night layers without turning the implementation into
  an untestable visual blob; the cinematic transition is currently dev-gated rather than default gameplay.
- Capture runtime witnesses rather than relying only on code inspection.

### High-level solution

The `/game` surface mounts a PixiJS world map inside the React application. The
world renderer owns canvas presentation and visual layers, while DOM overlays
and React panels provide interaction structure. Quality configuration controls
expensive visual features and asset activation.

A runtime audit capture on 2026-12-15 booted `/game` headlessly at 1600×900,
observed the world after the startup sequence and recorded no page error during
capture.

![Current world map](../media/screenshots/world-map-current.jpg)

### Trade-offs and constraints

- Hybrid DOM/canvas composition is powerful but requires careful coordinate and
  layering discipline.
- Visual richness increases asset/memory/boot cost, so quality tiers matter.
- Runtime screenshots prove a particular boot path, not universal performance on
  every device.
- Some rendering tests are brittle source-text contract tests and need to be
  converted into behavior-level witnesses.

### Validation

The focused rendering suite result in the audit was **45 passing / 2 failing**
across 47 tests. The two failures were assertions about exact source-text
implementation details after implementation drift. They are classified as
tests needing updating rather than confirmed visual regressions, because the
actual `/game` runtime boot witness succeeded.

The static build check also passed on 2026-12-15.

### Owner direction

The owner pushed for a world presentation with material atmosphere rather than a
generic placeholder UI. The owner also required visual claims to be backed by
runtime witnesses and prohibited foreground/headful automation during checks, so
verification must remain background/headless.

### AI-agent contribution

AI agents implemented renderer integration, layer wiring, quality controls and
test/probe infrastructure. The owner evaluated visual direction, approved or
rejected presentation candidates and directed the validation standard.

### Current status

**Implemented and runtime-witnessed, with visual work still evolving.** Not
exposed here: editable artwork, full asset pipeline, production renderer source,
proprietary visual configuration and unreleased presentation branches.
