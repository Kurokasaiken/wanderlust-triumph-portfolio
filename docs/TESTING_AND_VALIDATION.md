# Testing and validation

This document reports the verification evidence used for the portfolio. It is
intentionally conservative: focused passing tests are meaningful evidence for
specific systems, but they are not proof that the whole game is finished.

**Audit date:** 2026-12-15  
**Build check:** passed  
**Runtime witness:** `/game` booted headlessly with WebGL/SwiftShader and reached
the painted world surface without page errors during capture.

## Verification philosophy

The project distinguishes several kinds of evidence:

| Claim type | Appropriate evidence |
|---|---|
| Pure probability mathematics | deterministic focused tests |
| Stochastic quest behavior | seeded reproducibility + Monte Carlo aggregation |
| Persistence integrity | schema/version/checksum/corruption tests |
| UI interaction | component tests and browser probes |
| Visual/world rendering | runtime capture that can be inspected |
| Overall integration | build check plus targeted runtime witnesses |
| Performance | device measurements — **not yet claimed here** |

A test file count by itself is not treated as a quality metric because the
private project contains historical tests from superseded designs.

## Focused audit results

| Area | Result | Interpretation |
|---|---:|---|
| Mission Planner math/engine/resolver | **47/47 passing** (19 math, 17 engine, 11 resolver) | Strong focused evidence for exact planner math and resolver alignment. |
| Quest run/forecast simulation | **67/67 passing** (36 run-engine, 31 simulation) | Strong focused evidence for deterministic/seeded quest simulation behavior. |
| Snapshot serializer | **17/17 passing** | Modern persistence envelope/serializer foundation passes focused tests. |
| Selected persistence/HUD/XP/chaos suites | **46 passing, 9 failing** | HUD and resident-XP persistence passed in the selection; all failures were in the activity-slot chaos suite and require test/harness triage. |
| Legacy village-sandbox persistence selection | **9 passing, 10 failing** | Legacy persistence behavior fails broadly and requires triage against current save contracts. |
| Combat Monte Carlo | **6/6 passing** | Focused aggregation/statistical behavior passes. |
| Rendering/world focused probes | **45 passing, 2 failing** | Most behavior passed; two failures are brittle source-text assertions after implementation drift, classified as tests needing update rather than proven visual regressions. |
| Time-of-day/time-dial focused probes plus legacy TimeEngine | **31 passing, 4 failing, 4 skipped** | Current time-of-day/dial probes passed; all four failures were in the legacy `TimeEngine` unit suite around activity/fatigue semantics. |
| Static build check | **passed** | The audited project builds according to its configured build-check command. |
| `/game` runtime boot witness | **passed for captured path** | Headless browser reached the world surface; no page errors observed during capture. |

## Disclosed failures and test debt

The audit did not hide failures. Important examples:

1. **Persistence chaos harness syntax failure**  
   A legacy chaos-harness suite contains an `await` inside a non-async function,
   so the suite cannot execute. This is a real test-infrastructure defect. It is
   not evidence that the runtime persistence path is broken, but it does mean
   that chaos coverage is currently unavailable until repaired.

2. **Legacy TimeEngine semantics failures**  
   Focused legacy TimeEngine tests expose unresolved behavior around activity
   outcomes, stat progression, auto-repeat and fatigue recovery. These failures may reflect obsolete contracts, incomplete
   migration to the current clock integration, or genuine regressions. They need
   triage before being interpreted as product defects. They are disclosed because
   they are current test failures.

3. **Rendering source-contract failures**  
   Two rendering tests assert exact source snippets. The implementation drifted,
   while a runtime boot witness still succeeds. These are best classified as
   brittle tests needing conversion to behavior-level assertions.

4. **Legacy persistence integration failures**  
   A selected activity-slot chaos suite currently fails 9 tests, including schema
   and simulated-crash handling failures. A legacy village-sandbox persistence
   selection also fails 10 of 19 tests, and one legacy storage-example suite does
   not load because of a missing import. These require deliberate harness and
   contract triage rather than being counted as either clean passes or
   automatically confirmed product bugs.

## Categories used for triage

The portfolio distinguishes:

- **Obsolete tests** — encode superseded behavior and should be removed or
  rewritten.
- **Tests needing update** — still protect a valid requirement but inspect old
  implementation details or stale fixtures.
- **Genuine regressions** — current behavior violates current intended contract.
- **Missing coverage** — new functionality without adequate behavioral tests.

That triage is still in progress in the private project. This portfolio does not
claim it is complete.

## Runtime witnesses

Runtime evidence matters because a world renderer can compile while still
failing visually. The audit captured:

- the current `/game` world surface after boot;
- the current village implementation surface;
- an experimental scene-led quest composition in a test harness.

The world capture was produced headlessly, consistent with the project's rule
that automated browser sessions must not steal the owner's foreground focus.

## What is not claimed

- No claim that every historical test passes.
- No claim that the game is production-ready.
- No claim of full type-safety or complete coverage.
- No universal performance/FPS claim.
- No claim that the experimental quest presentation is the final approved player
  experience.
- No claim that persistence chaos testing is currently operational.

## Why this is credible rather than inflated

The strongest evidence is narrow but real: exact probability tests, seeded
simulation tests, serializer tests, combat Monte Carlo tests, build success and
runtime visual witnesses. The weaknesses are also explicit: legacy failure debt,
incomplete integration and missing broad device/performance validation.
