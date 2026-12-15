import assert from 'node:assert/strict';
import test from 'node:test';
import { solutionArrayRank, validateDimensionClones, dimensionCloneBlock } from './array-dimensions.mjs';

test('array rank separates matrices from independent arrays and tuple-key states', () => {
  assert.equal(solutionArrayRank('dp := make([][]int, m+1)'), 2);
  assert.equal(solutionArrayRank('dp := [2][3]int{}'), 2);
  assert.equal(solutionArrayRank('dp := [rows][cols]int{}'), 2);
  assert.equal(solutionArrayRank('cube := make([][][]int, depth)'), 3);
  assert.equal(solutionArrayRank('q := [][2]int{{0, 1}}; memo := map[[3]int]bool{}'), 0);
  assert.equal(solutionArrayRank('prev := make([]int, n); curr := make([]int, n)'), 0);
});

test('the scoped cue requires the correct full-size copies and separate axis positions', () => {
  const problem = { course: { id: 'dynamic-programming' }, referenceSolution: { text: 'dp := make([][]int, m+1)' } };
  const cue = { rank: 2, human: 'tya', positions: ['row edge', 'column edge'] };
  assert.deepEqual(validateDimensionClones({ grammar: 'v2.17', anchor: { performer: 'tya' }, dimensionClones: cue }, problem), []);
  assert.match(dimensionCloneBlock({ dimensionClones: cue }), /one full-size twin, exactly two identical people total/);
  assert.match(validateDimensionClones({ grammar: 'v2.17' }, problem)[0], /requires its character copies/);
  assert.match(validateDimensionClones({ grammar: 'v2.17', anchor: { performer: 'tya' }, dimensionClones: { ...cue, positions: ['row edge', 'row edge'] } }, problem)[0], /positions must differ/);
  assert.match(validateDimensionClones({ grammar: 'v2.17', anchor: { performer: 'ness' }, dimensionClones: cue }, problem)[0], /clone the original/);
});

test('three-dimensional arrays require the original plus three matching clones', () => {
  const problem = { course: { id: 'arrays' }, referenceSolution: { text: 'cube := make([][][]int, depth)' } };
  const cue = { rank: 3, human: 'dex', positions: ['x', 'y', 'z', 'origin'] };
  assert.deepEqual(validateDimensionClones({ grammar: 'v2.17', anchor: { performer: 'dex' }, dimensionClones: cue }, problem), []);
  assert.match(dimensionCloneBlock({ dimensionClones: cue }), /three full-size clones, exactly four identical people total/);
  assert.match(validateDimensionClones({ grammar: 'v2.17', anchor: { performer: 'dex' }, dimensionClones: { ...cue, positions: ['x', 'y', 'z'] } }, problem)[0], /4 distinct axis positions/);
});

test('rooms authored before v2.17 neither need nor carry character copies', () => {
  const problem = { course: { id: 'dynamic-programming' }, referenceSolution: { text: 'dp := make([][]int, m+1)' } };
  assert.deepEqual(validateDimensionClones({ grammar: 'v2.15' }, problem, 'v2.16'), []);
  assert.deepEqual(validateDimensionClones({}, problem, 'v2.16'), []);
  assert.match(validateDimensionClones({ grammar: 'v2.15', dimensionClones: { rank: 2 } }, problem, 'v2.16')[0], /v2\.17\+/);
});
