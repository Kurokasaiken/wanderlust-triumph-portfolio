# Game overview

Wanderlust: Triumph is an independent fantasy strategy and settlement-management
game directed by Fausto Boni. Its identity is expressed by the loop:

**PREPARE · ENDURE · TRIUMPH**

The game is not a pure idle clicker and not a conventional party RPG. It is a
management layer wrapped around expeditions: the settlement gives meaning to
the people who leave, and the expeditions give meaning to the settlement that
waits for them.

## Current player-facing concept

The player is the steward/director of a small frontier settlement. The
settlement contains residents who can become workers, specialists or heroes.
The player reads threats and opportunities on the map, assigns people, prepares
a party, sends it away and lives with the result.

The expedition model deliberately treats outcomes as distributions rather than
single authored verdicts. Before departure the player can inspect forecast
information derived from the same underlying model used by the resolver. During
the run, authored situations, skill checks, travel pressure, injuries, deaths
and retreat decisions produce concrete consequences. On return, rewards and
losses feed back into the settlement and the roster.

This gives the game three simultaneous tensions:

- **Economic tension** — people assigned to an expedition are not available for
  local work, and local work sustains future expeditions.
- **Human tension** — a strong hero is valuable, but also mortal, tired,
  wounded and sometimes irreplaceable.
- **Information tension** — forecasts are useful, but the player must decide
  whether a risk profile is acceptable for this party at this moment.

## What exists in the current build

The audited development build includes:

- a painted, navigable world surface rendered in PixiJS/WebGL;
- a village surface with resource/time HUD and management interactions;
- residents/heroes with status, fatigue, health, wounds and expedition state;
- quest offers and expedition sessions;
- travel, event, choice, retreat/flee, death and report mechanics;
- a probabilistic mission planner with exact forecast distributions;
- seeded quest-run simulation used for analysis and testing;
- combat simulation and Monte Carlo balancing tools;
- persistence foundations based on versioned, integrity-checked snapshots;
- localization, skin/theme and configuration infrastructure.

## What is not yet complete

The project is active development software, not a finished release. Important
incomplete areas include:

- the full minute-to-minute core loop is not yet assembled end to end;
- building construction and deep settlement economy interactions are partial;
- equipment depth and long-term hero build identity are incomplete;
- combat is stronger as a balancing laboratory than as a finished player-facing
  encounter experience;
- content breadth is limited compared with the intended commercial game;
- some legacy tests encode superseded behavior and need deliberate pruning or
  updating.

## Distinctive design direction

The project tries to combine:

1. **A legible management surface** — the player should understand where time,
   people and resources are going.
2. **Meaningful uncertainty** — probability is part of decision-making, not a
   hidden decorative dice roll.
3. **Consequential return** — an expedition is not successful merely because it
   grants loot; it can also cost people, health, time and future capacity.
4. **A living painted world** — the presentation aims for warmth, materiality
   and atmosphere rather than abstract UI panels alone.
5. **Systemic validation** — design decisions are checked through focused unit
   tests, simulations, runtime probes and explicit owner review.

## Narrative and emotional direction

The intended emotional register is grounded fantasy: warmth and beauty in the
settlement, uncertainty outside it, and bittersweet consequences when the two
meet. Triumph is valuable because endurance was costly.

The portfolio intentionally does not expose the narrative database, quest
catalog, event scripts, names, progression tables or complete world content.
Those materials are part of the protected game.
