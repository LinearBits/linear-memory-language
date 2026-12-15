# Design Parking System — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-design-parking-system`; code SHA-256 `a4a5bace9fcf3d814e649c7e39ae2f88ea02998e71d28cf5730eb14e81edd97e`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: fixed counter array.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-parking-system/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-capacity-array.png` (SHA-256 `761ce11071a0ef640009b1a55a8a819cdeddab7df7841ef820599d8716a0e2b0`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: four-slot capacity array indexed by car type.
- Required visual cue: car type selects one counter without scanning prior cars.
- Worked candidate trace: Capacities [1,1,0]; cars 1,2,1,3 yield true,true,false,false.
- Visible motion: Tya presses type 3 after the first two cars have spent their type counters.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) time per addCar · O(1) space

## Causal inference

- Visual paradox: A gate refuses a car without looking through any parked-car record.
- Constraint question: Which single value decides whether this car can enter?
- Invariant rule: slots[t] always equals the free spaces of size t: it starts at its capacity, drops by one on each successful park, and never goes below 0.
- Code mapping (condensed): `if slots[carType] == 0 { return false }; slots[carType]--; return true.`
- Counterfactual: Accept a zero counter or scan every past car. A full type is admitted or each call needlessly traverses history.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the four-slot capacity array indexed by car type a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
