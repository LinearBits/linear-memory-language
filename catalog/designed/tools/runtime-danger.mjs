import { climbRows } from './lib.mjs';

export const HISTORICAL_CLIMBS = new Map([
  ['O(1)', 'a flat garden path with one step to a gate'],
  ['O(log n)', 'four shrinking switchback flights with 4, 3, 2, 1 treads'],
  ['O(n)', 'one straight diagonal run of evenly spaced garden steps'],
  ['O(n log n)', 'one long diagonal run with a short switchback at each landing'],
  ['O(n²)', 'a square spiral of flights, each side as long as the first flight'],
  ['O(2ⁿ)', 'outdoor flights forking two-by-two three levels deep across a hillside'],
  ['O(n!)', 'garden steps fanning into four or five at every turn, an unreadable spray'],
]);

const legacyInferences = new Set(['aged-wait', 'cache-carrier', 'shared-result', 'lazy-work', 'shared-handle', 'undo-checkpoint']);
const hasCurrentInference = (spec) => spec.inferences?.some((cue) => !legacyInferences.has(cue.id));

export function roomGrammarVersion(spec, current) {
  return spec.grammar ?? (spec.danger || hasCurrentInference(spec) ? current : 'legacy');
}

export function usesRuntimeDanger(spec, current) {
  const authoredVersion = roomGrammarVersion(spec, current);
  if (authoredVersion === 'legacy') {
    if (spec.danger || hasCurrentInference(spec)) throw new Error(`${spec.id}: current room cues cannot use a legacy grammar version`);
    return false;
  }
  const version = /^v?(\d+)\.(\d+)$/.exec(authoredVersion);
  if (!version) throw new Error(`${spec.id}: invalid room grammar version`);
  const atLeast = (minor) => Number(version[1]) > 2 || (Number(version[1]) === 2 && Number(version[2]) >= minor);
  if (hasCurrentInference(spec) && !atLeast(5)) throw new Error(`${spec.id}: approved inference requires grammar v2.5 or later`);
  if (spec.danger && !atLeast(4)) throw new Error(`${spec.id}: runtime danger requires grammar v2.4 or later`);
  return atLeast(4);
}

export function resolveRuntimeDanger(spec, grammar) {
  const danger = spec.danger;
  if (!danger || typeof danger.complexity !== 'string' || !danger.complexity.trim()) {
    throw new Error(`${spec.id}: current room grammar requires danger.complexity from the verified reference solution`);
  }
  const exact = danger.complexity.trim();
  const compact = exact.replace(/\s+/g, '').replace(/²/g, '^2').replace(/ⁿ/g, '^n').replace(/[×·]/g, '*').toLowerCase();
  const known = new Map([
    ['o(1)', 'O(1)'], ['o(logn)', 'O(log n)'], ['o(n)', 'O(n)'],
    ['o(nlogn)', 'O(n log n)'], ['o(n*logn)', 'O(n log n)'],
    ['o(nlogk)', 'O(n log n)'], ['o(n*logk)', 'O(n log n)'],
    ['o(n^2)', 'O(n²)'], ['o(2^n)', 'O(2ⁿ)'], ['o(n*2^n)', 'O(2ⁿ)'],
    ['o(n!)', 'O(n!)'], ['o(v+e)', 'O(n)'], ['o(rows*cols)', 'O(n)'],
  ]);
  const signatures = climbRows(grammar);
  const automatic = known.get(compact);
  const family = danger.family ?? automatic;
  if (!family || !signatures.has(family)) {
    throw new Error(`${spec.id}: unlisted runtime ${exact} requires a reviewed danger.family and notes`);
  }
  if (automatic && family !== automatic) throw new Error(`${spec.id}: danger.family contradicts the verified runtime ${exact}`);
  if (!automatic && !String(spec.notes ?? '').trim()) {
    throw new Error(`${spec.id}: reviewed runtime family assignment requires notes preserving the exact bound and variables`);
  }
  const bound = danger.bound ?? 'worst-case';
  const qualifier = /\b(expected|amortized)\b/i.exec(exact)?.[1]?.toLowerCase();
  if (qualifier && bound !== qualifier) throw new Error(`${spec.id}: exact runtime qualification contradicts danger.bound`);
  if (!['worst-case', 'expected', 'amortized'].includes(bound)) {
    throw new Error(`${spec.id}: danger.bound must be worst-case, expected, or amortized`);
  }
  if (bound !== 'worst-case' && !String(danger.assumptions ?? '').trim()) {
    throw new Error(`${spec.id}: ${bound} runtime requires danger.assumptions`);
  }
  return { family, exact, bound, description: signatures.get(family) };
}
