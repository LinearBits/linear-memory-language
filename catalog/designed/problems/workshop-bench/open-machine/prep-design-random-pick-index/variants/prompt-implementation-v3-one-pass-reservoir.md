# Random Pick Index — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-random-pick-index`; code SHA-256 `ec7523bc23134ec2b6e10cece3bf8a2531c431975e8b82020c60d6e08e3b7668`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: reservoir sampling; one-pass match counter.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-random-pick-index/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-one-pass-reservoir.png` (SHA-256 `964ce1d8e49bf47c5a4e22785ff7d9bfbb69a79eb74934e1482e8197c76ed88b`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: original array, match count, and one reservoir index.
- Required visual cue: single pass counts matches and replaces reservoir choice with fair odds.
- Worked candidate trace: Array [1,2,3,3,3], target3; matching indices 2,3,4; shown sample returns3.
- Visible motion: Prof. Quest rolls among three matching positions and replaces the one saved index with 3.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) per pick time · O(1) extra space

## Causal inference

- Visual paradox: Only one held index remains after three possible matches.
- Constraint question: How can every matching index remain equally likely without storing them?
- Invariant rule: After the scan has met k matches, res holds each of those k indices with probability exactly 1/k — which is why the k-th match takes the seat with probability 1/k.
- Code mapping (condensed): `count++; if rand.Intn(count)==0 { picked=i } for each value==target.`
- Counterfactual: Keep every match in a separate list. The algorithm uses extra space when one reservoir is enough.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the original array, match count, and one reservoir index a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
