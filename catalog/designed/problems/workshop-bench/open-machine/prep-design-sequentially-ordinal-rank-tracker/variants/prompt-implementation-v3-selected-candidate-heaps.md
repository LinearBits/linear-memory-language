# Sequentially Ordinal Rank Tracker — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-sequentially-ordinal-rank-tracker`; code SHA-256 `88fbef05333e2b3cc1f50194dea0135190b72ebac732caa6a912e4ec57742bee`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: selected max heap; candidate min heap.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-sequentially-ordinal-rank-tracker/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-selected-candidate-heaps.png` (SHA-256 `d72b8850d9b63cd1a275a81416648e47d67cc0bc873ea097b9b7fc033ac809c8`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: selected worst-root heap and candidates best-root heap.
- Required visual cue: Two matching triangular brass-and-wood heap racks: selected max heap has branta 3 at the root being lifted above alameda 3, candidates min heap has bradford 2 at its root; past output holds alameda and queries reads 1.
- Worked candidate trace: Add bradford2,branta3,alameda3; after first get, selected root branta and candidate root bradford; second get returns branta before promoting bradford.
- Visible motion: H lifts the branta 3 root halfway from the selected max-heap cradle while bradford 2 waits at the candidate min-heap root.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(log n) per add and per get time · O(n) space

## Causal inference

- Visual paradox: The selected heap exposes its worst ranked member while the candidate heap exposes its best.
- Constraint question: How can each get advance exactly one rank?
- Invariant rule: After i gets, a worst-first heap holds the best i + 1 locations (all of them while fewer exist) and a best-first heap holds all the others, so the worst-first root is always the next answer.
- Code mapping (condensed): `name := t.selected[0].name; t.queries++; if t.candidates.Len() > 0 { heap.Push(&t.selected, heap.Pop(&t.candidates).(loc)) }; return name.`
- Counterfactual: Sort every stored location for every get. Repeated queries cost more than logarithmic heap work.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the selected worst-root heap and candidates best-root heap two matching triangular brass-and-wood root-first racks, like the Median and Meeting Rooms heap family. Keep branta 3 half lifted from the selected root above alameda 3, bradford 2 at the candidate root, alameda in the past-output tray, and queries at 1; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
