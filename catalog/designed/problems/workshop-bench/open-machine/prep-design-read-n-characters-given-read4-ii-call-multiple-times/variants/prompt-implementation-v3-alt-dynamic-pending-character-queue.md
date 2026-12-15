# Read N Characters Given Read4 II - Call Multiple Times — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Dynamic pending-character queue (`dynamic-pending-character-queue`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design5.ts`; source SHA-256 `54c4c0a99b9920c5671a4f15517f7d83f762925c9fef3f44b6d34a994a9b80c7`; alternative Go snippet SHA-256 `5ce4d2ca652c865762fd5d393a29e2d44b1a6c30d743415ce5559ab3f172202b`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-read-n-characters-given-read4-ii-call-multiple-times/variants/room-implementation-v3-persistent-read4-buffer.png`.
- Candidate image: `room-implementation-v3-alt-dynamic-pending-character-queue.png` (SHA-256 `40c57c3bc6d285136689e9cb9f669856960086294fb0ece49286ca6bb8d6747b`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: dynamic FIFO queue of unread characters.
- Code techniques checked: read4; pending byte slice/queue; cross-call persistence.
- Required visual cue: read4 yields abc; read(1) returns a and leaves pending b,c; read(3) returns bc, two characters, at EOF.
- Worked candidate trace: After read4 appends a,b,c, the first call consumes a; a second call consumes remaining b,c and stops at EOF.
- Visible motion: Tya sends a to the first output tray while b,c wait on a rope FIFO, then pulls b,c into the second tray.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate holds a dynamic pending queue, whereas the primary uses a fixed four-slot buffer and i4/n4 cursors.

## Causal inference

- Visual paradox: The second call returns unread bytes even though the source is exhausted.
- Constraint question: Where did b and c survive between calls?
- Invariant rule: The pending queue contains all fetched but not yet delivered characters; reads remove only the requested prefix.
- Code mapping: append read4 chunk to pending; copy up to n from front; retain leftover suffix across calls.
- Counterfactual: Discard pending after call one: the second call incorrectly returns zero characters.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. Tya sends a to the first output tray while b,c wait on a rope FIFO, then pulls b,c into the second tray.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
