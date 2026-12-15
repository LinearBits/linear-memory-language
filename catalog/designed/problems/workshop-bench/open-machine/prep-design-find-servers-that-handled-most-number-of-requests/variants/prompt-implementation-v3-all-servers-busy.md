# Find Servers That Handled Most Number of Requests — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-find-servers-that-handled-most-number-of-requests`; code SHA-256 `2e3c872fcf77a549db2752684ab3880db03109c3a021f513dd0b133a4e5e5b99`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: busy min heap; Fenwick indexed partial-sum array.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-find-servers-that-handled-most-number-of-requests/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-all-servers-busy.png` (SHA-256 `eabfaa623ac397b036bcfce17fdfba417f2c83e74a958973cecd7cb48dd150c4`).

## Physical contract

- Performer: Bruno; wing: workshop-bench/open-machine.
- Major data structure: busy-time min-heap plus Fenwick indexed partial-sum array.
- Required visual cue: at t=4 the busy heap holds (6,0),(7,2) while the one-based Fenwick slots read BIT[1]=0, BIT[2]=1, BIT[3]=0. Their physical range brackets cover servers 0, 0..1, and 2; prefix(0)=0 and kth(1) select server 1 for target 0. A recessed later tray shows all BIT slots zero at t=5.
- Worked candidate trace: k=3, arrivals [1,2,3,4,5], loads [5,1,4,3,2]. At t=4 (i=3), server 1 is the sole free slot: target 0, kth(1)=1; assign server 1 until 7. At t=5 no server is free, so drop; handled [1,2,1], output [1].
- Visible motion: Bruno turns the Fenwick rank selector to server 1 as its indexed slot lights; the recessed later tray freezes the t=5 drop.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(k + n log k) time · O(k) space

## Causal inference

- Visual paradox: Target server 0 is busy, yet the rank selector finds free server 1; one tick later every bay is busy.
- Constraint question: How can the next free server at or after i mod k be found without scanning?
- Invariant rule: Before request i is placed, every server whose end time is ≤ its arrival is back in the free set, and the Fenwick tree counts exactly the free ids, so one rank query finds the first free id at or after i mod k.
- Code mapping (condensed): `release busy roots with end<=arrival; rank = prefix(i%k)+1 or wrap to 1; Fenwick kth(rank) selects the available id; drop when total free is 0.`
- Counterfactual: Scan all server hooks for each arriving request. The scheduling loop becomes quadratic in the busy case.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the busy-time min-heap plus indexed Fenwick partial-sum array a natural physical part of the open machine; the Fenwick apparatus must show BIT[1..3] and their covered ranges rather than a parent with three child branches. Freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
