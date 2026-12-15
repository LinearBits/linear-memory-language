# Insert Delete GetRandom O(1) — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Sorted values baseline (`sorted-values-baseline`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design4.ts`; source SHA-256 `7d5b26c9f6cb5c23d36b0c70fbdd4c06073548cbedb1ad41638ddac061bba953`; alternative Go snippet SHA-256 `2f8492e49ba50a39fee238a49f10f346687fc53fd2192a06d3ebc395f0e33838`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-insert-delete-getrandom-o1/variants/room-implementation-v3-array-index-map.png`.
- Candidate image: `room-implementation-v3-alt-sorted-values-baseline.png` (SHA-256 `158d757aa3ba4ed046d60b3de3da745c0a5803aa8744daaf03774daf6d501b9b`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: sorted value array.
- Code techniques checked: binary search; array deletion and shift; uniform random slot.
- Required visual cue: A binary-search probe finds 2 in sorted [1,2,3]; removing it shifts 3 to leave [1,3].
- Worked candidate trace: Insert 1,2,3; remove 2 by search and shift; getRandom draws one of the two remaining slots.
- Visible motion: The performer lifts the middle tile while the suffix slides left.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate uses a sorted array, whereas the primary uses an unsorted array plus value-to-index map.

## Causal inference

- Visual paradox: Membership stays searchable but edits move neighbors.
- Constraint question: What cost is hidden behind sorted order?
- Invariant rule: The array stays sorted and holds each current value once; deletion shifts the suffix to close its gap.
- Code mapping: binary-search membership; insert/remove while shifting array elements; random index for getRandom.
- Counterfactual: Leave an empty slot after removing 2: random selection can land on a deleted value.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer lifts the middle tile while the suffix slides left.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
