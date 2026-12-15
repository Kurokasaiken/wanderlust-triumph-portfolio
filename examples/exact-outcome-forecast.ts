/**
 * Synthetic portfolio example — NOT the production implementation.
 *
 * This example illustrates the *kind* of dynamic-programming idea used by the
 * Mission Planner: instead of simulating many random parties, collapse repeated
 * outcome states and compute an exact distribution over a finite event space.
 *
 * It deliberately uses invented labels, invented inputs and a simplified state-transition
 * model. It exposes no proprietary rules, parameters, content or formulas
 * from Wanderlust: Triumph.
 */

type OutcomeKey = 'success' | 'partial' | 'failure';

type Distribution = Map<OutcomeKey, number>;

function addScaled(into: Distribution, from: Distribution, scale: number): void {
  for (const [key, probability] of from) {
    into.set(key, (into.get(key) ?? 0) + probability * scale);
  }
}

/**
 * Toy illustrative model: each step moves between success/partial/failure
 * states according to a small invented transition table.
 * A real planner may memoize richer states and compose multiple checks.
 */
export function exactToyForecast(stepCount: number): Distribution {
  let states: Distribution = new Map([['partial', 1]]);

  for (let step = 0; step < stepCount; step += 1) {
    const next: Distribution = new Map();
    for (const [state, probability] of states) {
      // Synthetic transition rows, each normalized to 1.0.
      const branchesByState: Record<OutcomeKey, Distribution> = {
        success: new Map([['success', 0.55], ['partial', 0.3], ['failure', 0.15]]),
        partial: new Map([['success', 0.35], ['partial', 0.4], ['failure', 0.25]]),
        failure: new Map([['success', 0.15], ['partial', 0.35], ['failure', 0.5]]),
      };
      const branches = branchesByState[state];
      addScaled(next, branches, probability);
    }
    states = next;
  }

  return states;
}

export function normalize(distribution: Distribution): Distribution {
  const total = [...distribution.values()].reduce((sum, value) => sum + value, 0);
  return new Map([...distribution].map(([key, value]) => [key, total === 0 ? 0 : value / total]));
}
