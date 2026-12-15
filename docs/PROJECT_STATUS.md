# Project status

**Audit date:** 2026-12-15  
**Status label:** active independent development; pre-release; not production-ready.

## Current state in one paragraph

Wanderlust: Triumph has real implemented systems and a strong technical
foundation, but it is not yet a complete commercial game loop. The most mature
areas are the painted world surface, quest/expedition execution slice,
probabilistic mission planning, seeded simulation, balancing tooling and parts
of persistence/configuration infrastructure. The least mature areas are the
fully integrated settlement economy, equipment depth, player-facing combat
experience, broad content and final polish.

## Verified positive evidence

- `/game` world surface booted in a headless WebGL runtime witness.
- Static build check passed.
- Mission Planner focused suites passed.
- Quest run/forecast focused suites passed.
- Snapshot serializer focused suite passed.
- Combat Monte Carlo focused suite passed.
- Current runtime screenshots exist for world and village surfaces.
- Experimental scene-led quest composition exists in a harness capture.

## Honest limitations

- Runtime captures reflect the local development tree at audit time, not a
  numbered release build; the project is actively changing.
- The full core loop is not yet assembled into a complete release experience.
- Some village/economy systems are implemented as engines or partial surfaces
  rather than deep finished play.
- Combat is currently stronger as a balancing laboratory than as final gameplay.
- Some tests are obsolete, brittle source-contract tests or currently failing.
- No universal FPS/performance claim is made; no broad device matrix has been
  validated for this portfolio.
- The project should not be described as fully type-safe, fully tested or
  production-ready.

## Near-term product priorities

These are inferred from the current state and are not a public roadmap promise:

1. assemble a more complete minute-to-minute settlement/expedition loop;
2. deepen building, economy and equipment interactions;
3. decide the future of the experimental quest presentation branch;
4. repair or prune legacy failing tests;
5. expand content only after the core loop is satisfying;
6. continue visual/runtime verification on real target devices.

## What this repository is

This repository is a curated portfolio edition. It exists to communicate the
project, the engineering decisions and the owner's direction. It does not
provide the game, production source code or permission to reuse project
materials.
