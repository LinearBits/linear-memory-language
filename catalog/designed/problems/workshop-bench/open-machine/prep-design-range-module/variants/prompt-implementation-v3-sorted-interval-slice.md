# Range Module — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-range-module`; code SHA-256 `4f99494ed00f3c4e2c1d11827d7f2d302c4e9c140c1037c0b27b73c500aee916`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: sorted disjoint interval slice; binary search query; merge and split.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-range-module/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-sorted-interval-slice.png` (SHA-256 `a1da9bbf69f740105d4dfb3b0319b3318e95f3ffd5dcf7dd835476dc88e7d4b0`).

## Physical contract

- Performer: Bruno; wing: workshop-bench/open-machine.
- Major data structure: sorted disjoint interval slice.
- Required visual cue: Current sorted intervals [10,14) and [16,25) flank uncovered [14,16); first mid 1 probes the right stored interval, then mid 0 probes the left interval containing query [11,13), while a BEFORE-removal shelf holds merged [10,25).
- Worked candidate trace: Add [10,20),[15,25)→[10,25); remove [14,16)→[10,14),[16,25); query [11,13) binary-searches the sorted pair and returns true from [10,14).
- Visible motion: Bruno confirms query [11,13) inside [10,14) after the two correctly placed midpoint probes; the lower [10,25) shelf is explicitly earlier.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) add/remove, O(log n) query time · O(n) space

## Causal inference

- Visual paradox: One physical interval splits into two without losing the surrounding coverage.
- Constraint question: Which overlap boundaries survive removal?
- Invariant rule: The intervals stay sorted, disjoint and non-touching, so [l, r) is tracked exactly when one single interval contains all of it.
- Code mapping (condensed): `Add merges overlapping intervals; Remove emits [left,removeStart) and [removeEnd,right); Query binary-searches coverage.`
- Counterfactual: Track every integer point separately. Huge coordinate bounds make the representation unscalable.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the sorted disjoint interval slice a natural physical part of the open machine. Mark the lower intact [10,25) bar BEFORE removal, then show current [10,14) and [16,25) separated by [14,16); place first mid 1 over the right interval and then mid 0 over the left interval; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
