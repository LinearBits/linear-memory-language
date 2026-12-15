# Detect Squares — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-detect-squares`; code SHA-256 `d15a0495ce75523acc8d03989a835a7e969d2e6646facc9a5a7eb6ddfb0a20e4`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: point-frequency hash map; diagonal-corner enumeration.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-detect-squares/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-point-counts-square.png` (SHA-256 `04ec16693bbedb2b5c68091e79d49aed74e6aef008ceef71b65caa3b5bbe166e`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: point-frequency hash map and diagonal-corner selector.
- Required visual cue: The canonical cabinet stores exactly three counted points (0,0), (0,1), and (1,0); a hollow amber query ring at (1,1) is visibly distinct from those stored blue points, while the diagonal pointer fixes the two side-corner lookups.
- Worked candidate trace: Add (0,0),(0,1),(1,0); count query (1,1) gives 1.
- Visible motion: H points to the hollow query ring at (1,1); the diagonal pointer reaches stored (0,0), forcing lookups of the two side corners.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) add, O(p) count over p distinct points · O(p) space

## Causal inference

- Visual paradox: A point not in the map still completes a counted square.
- Constraint question: Why does a diagonal stored point determine both missing-corner lookups?
- Invariant rule: cnt[(x, y)] always equals how many times (x, y) was added, so each diagonal corner p contributes cnt[p] × cnt[(px, qy)] × cnt[(qx, py)] squares.
- Code mapping (condensed): `res += freq * cnt[[2]int{px,qy}] * cnt[[2]int{qx,py}] when px!=qx and |px-qx|==|py-qy|.`
- Counterfactual: Count a zero-side diagonal or ignore duplicate frequency. The square total is inflated or repeated points are undercounted.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the point-frequency hash map and diagonal-corner selector a natural physical part of the open machine; show the lower-right query as a hollow amber ring, distinct from the three stored blue points and absent from the cabinet; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
