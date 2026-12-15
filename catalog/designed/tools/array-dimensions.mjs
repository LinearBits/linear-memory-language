import { roomGrammarVersion } from './runtime-danger.mjs';

const SCOPED_COURSES = new Set(['arrays', 'dynamic-programming']);
const ARRAY_TYPE = /((?:\[(?:\d+|[A-Za-z_]\w*)?\]){2,})\*?[A-Za-z_]\w*/g;

export function solutionArrayRank(goCode = '') {
  let rank = 0;
  for (const match of String(goCode).matchAll(ARRAY_TYPE)) {
    const brackets = [...match[1].matchAll(/\[([^\]]*)\]/g)].map((part) => part[1]);
    // A queue of position/speed pairs is one sequence of state tuples, not a matrix.
    if (brackets.length === 2 && brackets[0] === '' && brackets[1] !== '') continue;
    rank = Math.max(rank, brackets.length);
  }
  return rank;
}

export function scopedArrayRank(problem) {
  if (!SCOPED_COURSES.has(problem?.course?.id)) return 0;
  return solutionArrayRank(problem.referenceSolution?.text);
}

export function requiresDimensionClones(spec, currentVersion) {
  const authored = roomGrammarVersion(spec, currentVersion);
  const match = /^v?(\d+)\.(\d+)$/.exec(authored);
  return Boolean(match) && (Number(match[1]) > 2 || (Number(match[1]) === 2 && Number(match[2]) >= 17));
}

export function validateDimensionClones(spec, problem, currentVersion) {
  const cue = spec.dimensionClones;
  if (!requiresDimensionClones(spec, currentVersion)) {
    return cue ? ['dimension clones require a room authored at grammar v2.17+'] : [];
  }
  const rank = scopedArrayRank(problem);
  if (rank < 2) return cue ? ['dimension clones require a 2D or 3D array in the designated Go solution'] : [];
  if (rank > 3) return [`${rank}D arrays need an explicit room review`];
  if (!cue) return [`${rank}D solution array requires its character copies`];
  const errors = [];
  if (cue.rank !== rank) errors.push(`character copies declare ${cue.rank}D but the solution uses ${rank}D`);
  if (cue.human !== spec.anchor?.performer) errors.push('character copies must clone the original anchor performer');
  if (!Array.isArray(cue.positions) || cue.positions.length !== (rank === 2 ? 2 : 4)
    || cue.positions.some((position) => typeof position !== 'string' || !position.trim())) {
    errors.push(`${rank}D character copies need ${rank === 2 ? 2 : 4} distinct axis positions`);
  }
  if (Array.isArray(cue.positions) && new Set(cue.positions).size !== cue.positions.length) {
    errors.push('character copy positions must differ');
  }
  return errors;
}

export function dimensionCloneBlock(spec) {
  const cue = spec.dimensionClones;
  if (!cue) return null;
  const copies = cue.rank === 2 ? 'one full-size twin, exactly two identical people total' : 'three full-size clones, exactly four identical people total';
  return `[DIMENSIONS] ${cue.rank}D array: ${cue.human} plus ${copies}. Same face, hair, costume and technique-body silhouette; no tiny minions. ${cue.positions.join('; ')}. Keep the array and answer uncovered.`;
}

export function extraDimensionBodies(spec) {
  return spec.dimensionClones?.rank === 2 ? 1 : spec.dimensionClones?.rank === 3 ? 3 : 0;
}
