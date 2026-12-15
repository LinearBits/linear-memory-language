# Sequentially Ordinal Rank Tracker — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Deferred full-ranking sort (`deferred-full-ranking-sort`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design5.ts`; source SHA-256 `54c4c0a99b9920c5671a4f15517f7d83f762925c9fef3f44b6d34a994a9b80c7`; alternative Go snippet SHA-256 `94136997c84e342546d7967ac6dcf98078fd52af61f521258d58b347dadd4a7f`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-sequentially-ordinal-rank-tracker/variants/room-implementation-v3-selected-candidate-heaps.png`.
- Candidate image: `room-implementation-v3-alt-deferred-full-ranking-sort.png` (SHA-256 `5606682653018600ad41a9b56471f08a8c8007c2066c0431b18cc1eb0fff371c`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: unsorted location list copied and fully sorted on each query.
- Code techniques checked: array copy; full sort by score/name; query-count index.
- Required visual cue: Raw order bradford2, branta3, alameda3 becomes ranking alameda3, branta3, bradford2; get1 takes alameda.
- Worked candidate trace: With query count 1, fully sort all locations by score descending and name ascending; return ranked item 1.
- Visible motion: The character turns a full-sort machine and lifts alameda from the first sorted shelf.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate re-sorts a full list on every Get, unlike the primary selected/candidate heap partition.

## Causal inference

- Visual paradox: The answer is ranked even though insertion order was unsorted.
- Constraint question: When does the full ranking get constructed?
- Invariant rule: Every get clones and sorts all current locations, then returns the entry at queryCount-1.
- Code mapping: sort copy of locations; queries++; return sorted[queries-1].name.
- Counterfactual: Sort only once before later Add calls: the new location never enters the ranking.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The character turns a full-sort machine and lifts alameda from the first sorted shelf.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
