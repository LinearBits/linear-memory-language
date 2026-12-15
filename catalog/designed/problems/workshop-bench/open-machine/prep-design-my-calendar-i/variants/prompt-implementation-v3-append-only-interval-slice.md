# My Calendar I — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-my-calendar-i`; code SHA-256 `43dc469152467a90850789c79c16762560d723066496f6e2a71b7f2b4f4a5cdc`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: append-only interval slice; linear overlap scan.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-my-calendar-i/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-append-only-interval-slice.png` (SHA-256 `9725d36da0d125a77051918c398cd7cf4d3978dfc26eb3e0876160fe4f421ac9`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: append-only slice of accepted half-open intervals.
- Required visual cue: accepted intervals remain an append-only slice checked for overlap.
- Worked candidate trace: Book [10,20) true; [15,25) false; [20,30) true.
- Visible motion: Tya keeps rejected [15,25) outside a slice containing touching accepted [10,20),[20,30).
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) per booking time · O(n) space

## Causal inference

- Visual paradox: Two bookings touch at 20 yet the red booking between them cannot enter.
- Constraint question: What overlap test makes the shared endpoint safe?
- Invariant rule: Accepted bookings are pairwise disjoint, so a new booking is legal exactly when start < otherEnd && otherStart < end is false for every stored booking.
- Code mapping (condensed): `for _, b := range accepted { if start < b.end && b.start < end { return false } }; accepted=append(accepted,new).`
- Counterfactual: Insert before checking or treat touching endpoints as overlap. A conflict survives or a valid [20,30) booking is rejected.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the append-only slice of accepted half-open intervals a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
