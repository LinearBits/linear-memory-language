# Meeting Rooms III — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-meeting-rooms-iii`; code SHA-256 `72193dc209daa9d92c56fe9e95e3122ff34912e0f808845a84b085336ab45d2d`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: sort meetings by start; free-room min heap; busy-time min heap.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-meeting-rooms-iii/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-two-heaps-delay.png` (SHA-256 `7f34e610d70e1dabb7e5bc14fdfead0c063b425a90e30adf1b857dda9214de0d`).

## Physical contract

- Performer: Bruno; wing: workshop-bench/open-machine.
- Major data structure: free-room ID min-heap and busy (end,room) min-heap.
- Required visual cue: The upper rail visibly sorts meetings by start; at time 2 the free-room heap is empty and the busy heap is marked BEFORE delay with root (5,1) above (10,0), while room1’s [5,10) booking and final counts are marked LATER..
- Worked candidate trace: Rooms0/1, meetings [0,10),[1,5),[2,7),[3,4); delayed schedules yield counts [2,2], answer0.
- Visible motion: The upper rail sorts meeting slips by start time; Bruno delays a meeting to the earliest available room while retaining its duration.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(m log m + m log n) time · O(n) space

## Causal inference

- Visual paradox: An occupied room can accept a waiting meeting without inventing a new room.
- Constraint question: Which room wins when no room is free and two endings tie?
- Invariant rule: Before meeting [s, e) is placed, every room whose booking ends at or before s is back in the free heap, and the busy heap orders the remaining rooms by (end, room).
- Code mapping (condensed): `sort meetings by start; if free nonempty pop smallest id else pop busy earliest (end,room); end = start+duration; push busy; count[room]++.`
- Counterfactual: Open a new room or discard the waiting meeting. The booking count and tie winner are wrong.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the free-room ID min-heap and busy (end,room) min-heap a natural physical part of the open machine; freeze the time-2 decision with the busy heap explicitly marked BEFORE delay and room1’s [5,10) booking marked LATER; show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
