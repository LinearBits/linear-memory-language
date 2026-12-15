# Insert Delete GetRandom O(1) — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-insert-delete-getrandom-o1`; code SHA-256 `4bb35ca6d6e1d4d907441fa2042db32759fefa4970a71091afc9b4e5e88eb7aa`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: dense array; value-to-index hash map; uniform random index.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-insert-delete-getrandom-o1/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-array-index-map.png` (SHA-256 `46fa43076828e6cead0fdc2fb3de515b1fb06eb311e692badf73be8d05b23f65`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: dense value array plus value-to-index hash map.
- Required visual cue: dense array works with canonical cabinet value-to-index tags.
- Worked candidate trace: Insert 1,2,3; remove 2 → array [1,3], map 1→0,3→1; randomIdx 0 yields 1.
- Visible motion: Tya swaps tail 3 into removed 2’s index-1 hole and updates its map tag.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) average per operation time · O(n) space

## Causal inference

- Visual paradox: The middle value disappears without any long array shift.
- Constraint question: Which map entry must change when the tail fills the gap?
- Invariant rule: The array holds each live value exactly once with no holes, and the map records every value's slot (pos[array[i]] == i), so a uniform random index is a uniform random member.
- Code mapping (condensed): `nums[idx]=nums[last]; index[nums[idx]]=idx; nums=nums[:last]; delete(index,val).`
- Counterfactual: Remove 2 from the array but keep a stale index map entry. Lookup and random selection disagree about live members.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the dense value array plus value-to-index hash map a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
