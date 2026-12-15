# Random Pick With Weight — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-random-pick-with-weight`; code SHA-256 `c2758217699395eed7a3ea5f3b3a9807ec38dad8b137d770eaf4c9eecd8e4415`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: prefix sums; binary search lower bound; random target.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-random-pick-with-weight/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-prefix-binary-search.png` (SHA-256 `d01f1d5a662a41b8bffc65a28fd8de82b19061028129aa8d5bd8502901845ef2`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: prefix-sum array and lower-bound binary search.
- Required visual cue: prefix row shows tested midpoint, rejected half, and selected lower bound.
- Worked candidate trace: Weights [1,3], prefix [1,4]; ticket1→0, ticket4→1.
- Visible motion: Link narrows ticket 4 to the first cumulative peg at or above it: index 1.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) build, O(log n) per pick time · O(n) space

## Causal inference

- Visual paradox: One index owns three times as many uniform tickets as the other.
- Constraint question: How does a uniform ticket become a weighted choice?
- Invariant rule: prefix[i] = w[0] + … + w[i], so index i owns exactly the tickets prefix[i−1]+1 … prefix[i]: the ranges tile 1..total once, each as wide as its weight.
- Code mapping (condensed): `prefix[i] += weight[i]; ticket := rand.Intn(total)+1; return sort.SearchInts(prefix,ticket).`
- Counterfactual: Choose an index uniformly or scan each weight on every pick. The chosen distribution is wrong or repeated picks are slower.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the prefix-sum array and lower-bound binary search a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
