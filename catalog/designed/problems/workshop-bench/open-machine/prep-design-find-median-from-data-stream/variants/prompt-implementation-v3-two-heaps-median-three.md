# Find Median From Data Stream — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-find-median-from-data-stream`; code SHA-256 `63ede013941534fc6d8727fd52d1230d46dc748a20c0ff6e572f5948b4889c5f`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: max heap; min heap.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-find-median-from-data-stream/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-two-heaps-median-three.png` (SHA-256 `beb93408b0037f6bf218ea58543269f93173c917344055fe334041031d329500`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: lower max-heap and upper min-heap.
- Required visual cue: two opposite heap roots bracket the median.
- Worked candidate trace: Insert 1,2,3,5,4; lower {1,2,3}, upper {4,5}; median 3.
- Visible motion: Link rebalances the fifth stone 4 so the lower root 3 becomes the median.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(log n) per addNum, O(1) per findMedian time · O(n) space

## Causal inference

- Visual paradox: Two unsorted heap domes reveal the middle value from their roots.
- Constraint question: Why may the lower heap hold only one extra item?
- Invariant rule: low (a max-heap) holds the smaller half and high (a min-heap) the larger: every low value ≤ every high value, and low holds as many values as high or exactly one more.
- Code mapping (condensed): `heap.Push(lower,x); heap.Push(upper,heap.Pop(lower)); if upper.Len()>lower.Len() { heap.Push(lower,heap.Pop(upper)) }.`
- Counterfactual: Leave heap sizes far apart or sort the full stream after every add. A root no longer marks the median boundary or add becomes needlessly expensive.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the lower max-heap and upper min-heap a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
