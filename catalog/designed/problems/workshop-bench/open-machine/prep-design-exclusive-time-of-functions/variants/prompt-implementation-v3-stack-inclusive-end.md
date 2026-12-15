# Exclusive Time of Functions — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-exclusive-time-of-functions`; code SHA-256 `fb0855ca2045c96ddac979848c4cb52bd690de80baaa9450ca3b0a09427326ce`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: call stack; per-function totals; inclusive end time.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-exclusive-time-of-functions/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-stack-inclusive-end.png` (SHA-256 `6de7c23e4045e019e4b38d52a7e1004e5be13280eb29f9c15bb36b5e3b41dd9e`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: LIFO call stack, result array, and previous tick.
- Required visual cue: nested function frames and previous tick produce exclusive totals.
- Worked candidate trace: 0:start:0,1:start:2,1:end:5,0:end:6 yields final [3,4]; frozen after child end: [2,4], prev=6.
- Visible motion: Link lifts function 1 from above paused function 0 after inclusive end tick 5.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(m) time for m logs · O(n + m) space

## Causal inference

- Visual paradox: The child owns tick 5, while the parent resumes only at tick 6.
- Constraint question: How does the end event avoid charging the same tick twice?
- Invariant rule: Every tick before prev that ran while the stack was non-empty has been credited to exactly one function, the call on top during that tick; idle ticks, spent with an empty stack, are credited to none.
- Code mapping (condensed): `result[top] += timestamp-prev+1; pop(stack); prev=timestamp+1.`
- Counterfactual: Use timestamp-prev at an end event or charge a parent through a child. An inclusive end tick is lost or time is double-counted.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the LIFO call stack, result array, and previous tick a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
