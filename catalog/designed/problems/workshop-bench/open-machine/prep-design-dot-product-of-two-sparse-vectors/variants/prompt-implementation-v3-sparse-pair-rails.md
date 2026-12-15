# Dot Product of Two Sparse Vectors — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-dot-product-of-two-sparse-vectors`; code SHA-256 `7d865a732996cd26e98f0886d6d7aeb720ed08877b6156e87f4ffadf23f7d10b`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: sorted sparse pair arrays; two pointers.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-dot-product-of-two-sparse-vectors/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-sparse-pair-rails.png` (SHA-256 `47883d166b2a6951b15a07c1426699527af1f7f63afdfd8c6edade63ea2d3d64`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: two sorted sparse index-value pair slices.
- Required visual cue: two nonzero-pair rails advance only the smaller index.
- Worked candidate trace: [1,0,0,2,3]·[0,3,0,4,0]=2×4=8 at shared index 3.
- Visible motion: Tya aligns the two index-3 pairs and drops 2×4 into the sum cup.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(a + b) time per dotProduct after O(n) construction · O(a + b) space

## Causal inference

- Visual paradox: Five-slot vectors meet using only stored nonzero pairs.
- Constraint question: Which cursor moves when the two current indices differ?
- Invariant rule: Each vector keeps its nonzero (index, value) pairs in increasing index order, and every pair behind either cursor has already been multiplied or shown to have no partner.
- Code mapping (condensed): `if a[i].index < b[j].index { i++ } else if greater { j++ } else { sum += a[i].value*b[j].value; i++; j++ }.`
- Counterfactual: Multiply values merely because their pair positions match. Different original indices contribute a false product.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the two sorted sparse index-value pair slices a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
