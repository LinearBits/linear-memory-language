# Find Median From Data Stream — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Ordered stream insertion (`ordered-stream-insertion`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `3adfe33c57f303f602f1799fa661492afa5d9eaa3950ec529e4d7aa58bbfa707`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-find-median-from-data-stream/variants/room-implementation-v3-two-heaps-median-three.png`.
- Candidate image: `room-implementation-v3-alt-ordered-stream-insertion.png` (SHA-256 `21b8a2968c20e7209a5bc41a166f2a4db5b1e1ed04976f510b78e44a6eedefc0`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: always-sorted array of stream values.
- Code techniques checked: binary-search insertion point; array shift; median center.
- Required visual cue: A new 3 enters the physical sorted rail [1,2,4,5] between 2 and 4; the center then reads 3.
- Worked candidate trace: Insert 3 into [1,2,4,5] to obtain [1,2,3,4,5], then read the middle token.
- Visible motion: The performer probes the insertion gap and shifts 4 and 5 to make room.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate keeps one sorted array, unlike the primary two-heap partition.

## Causal inference

- Visual paradox: The median is immediately visible at the center, but insertion moves existing values.
- Constraint question: What work maintains the center position?
- Invariant rule: The entire value rail remains sorted after each insertion; median is its middle entry or average of the two middle entries.
- Code mapping: binary-search insertion index, shift suffix, insert value; findMedian reads center.
- Counterfactual: Append 3 to the end: the physical center no longer represents the median.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer probes the insertion gap and shifts 4 and 5 to make room.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
