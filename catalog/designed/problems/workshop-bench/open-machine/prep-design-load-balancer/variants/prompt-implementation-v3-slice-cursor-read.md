# Load Balancer — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-load-balancer`; code SHA-256 `0edddb65434f6e4fd4383c1e5951fd7efaed92aa2f226c9705ed1d5bc3dd989c`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: server slice; round-robin cursor.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-load-balancer/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-slice-cursor-read.png` (SHA-256 `275de549ef6ef255f795d185e09a746f2d74c05e4ffe376b2bbb8d417d4a2bf2`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: server-name slice and integer modulo cursor.
- Required visual cue: server slice and cursor rotate one request at a time.
- Worked candidate trace: A,B → next A,B,A; add C → next B; server slice remains A,B,C.
- Visible motion: H reads B at index 1 into a separate output ticket while B stays seated in the slice.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) per nextServer, O(n) per add/remove time · O(n) space

## Causal inference

- Visual paradox: Appending C changes the cycle length but does not restart the pointer.
- Constraint question: Why is B returned after three calls on A,B followed by Add(C)?
- Invariant rule: While the list is non-empty, index names the server that answers the next call and stays in [0, len); every advance is taken modulo the length the list has at that moment.
- Code mapping (condensed): `server := lb.servers[lb.index]; lb.index = (lb.index + 1) % len(lb.servers); return server, true.`
- Counterfactual: Remove a served server or reset cursor on add. The fourth response ceases to be B.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the server-name slice and integer modulo cursor a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
