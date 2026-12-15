# Read N Characters Given Read4 II - Call Multiple Times — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-read-n-characters-given-read4-ii-call-multiple-times`; code SHA-256 `6f432f70bf23410ecd71cd322c93317f6b30518c7dcd51e58171f97961389076`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: persistent four-character buffer; read and consume cursors.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-read-n-characters-given-read4-ii-call-multiple-times/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-persistent-read4-buffer.png` (SHA-256 `96249c26c1db54f395f2a5a44f6446eb2651e0bc2c93504584ca307b163d8862`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: persistent four-byte buffer with i4 and n4 cursors.
- Required visual cue: After read(1), current read4 buffer slots 0..2 hold a,b,c with i4=1 and n4=3; output a is marked BEFORE and bc→2 is marked LATER: read(3), so no consumed byte appears current twice.
- Worked candidate trace: Source abc; read1→(1,a); read3→(2,bc); read1→(0,empty).
- Visible motion: Tya grips the read(3) lever while unread b,c remain in the persistent buffer; the bc output is explicitly later.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) per read time · O(1) space

## Causal inference

- Visual paradox: The next call returns characters that were fetched by the previous call.
- Constraint question: What state must survive between read requests?
- Invariant rule: Between calls buf4 holds read4's last delivery with i4 of its n4 characters handed out, so every character read4 produced is either already returned or waiting in buf4[i4:n4].
- Code mapping (condensed): `while copied<n { if i4==n4 { n4=read4(buf4); i4=0 }; copy buf4[i4]; i4++ }.`
- Counterfactual: Discard unread buffer bytes at the end of read(1). The second call loses b,c.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the persistent four-byte buffer with i4 and n4 cursors a natural physical part of the open machine. Freeze immediately before read(3), with i4=1, n4=3, unread b,c, a labeled BEFORE and bc→2 labeled LATER: read(3); freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
