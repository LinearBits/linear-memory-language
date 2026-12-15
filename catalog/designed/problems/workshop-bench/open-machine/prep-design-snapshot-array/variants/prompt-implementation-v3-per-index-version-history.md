# Snapshot Array — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-snapshot-array`; code SHA-256 `874393e43277eb4f580748575bd505d38f2e4edf263fcaa23cf93140695e15f8`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: per-index version histories; binary search predecessor.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-snapshot-array/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-per-index-version-history.png` (SHA-256 `8b97474c6d49fd77de444eb178a4f372a7306cd492d3b555716889f80078a108`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: per-index sorted (snap ID,value) histories.
- Required visual cue: one index history shutters newer version and selects prior snapshot value.
- Worked candidate trace: Length3; set(0,5), snap→0, set(0,6), get(0,0)→5.
- Visible motion: Ness binary-searches index0 history and retrieves old value5 while current sid is1.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) set and snap, O(log k) get for k pairs on that index time · O(n + sets) space

## Causal inference

- Visual paradox: A prior value survives without copying a whole array.
- Constraint question: Which version pair is valid for get(0,0)?
- Invariant rule: Each index keeps (snapId, value) pairs in strictly increasing snapId order, the first one stamped 0 (seeded as (0, 0)), so its value at snapshot s is the last pair stamped ≤ s.
- Code mapping (condensed): `sort.Search(history, stamp>snapId)-1 yields last stamp<=snapId; Set appends only when sid changes.`
- Counterfactual: Read the current value for an old snapshot. get(0,0) incorrectly returns6 rather than5.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the per-index sorted (snap ID,value) histories a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
