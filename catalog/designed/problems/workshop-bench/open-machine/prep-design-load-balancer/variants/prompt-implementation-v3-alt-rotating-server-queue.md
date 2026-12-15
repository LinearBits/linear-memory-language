# Load Balancer — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Rotating server queue (`rotating-server-queue`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `36979db02f1d40be379e0af7d471dee29db5c8f3597d9720373bbf7be1ed04f8`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-load-balancer/variants/room-implementation-v3-slice-cursor-read.png`.
- Candidate image: `room-implementation-v3-alt-rotating-server-queue.png` (SHA-256 `a83d3cbd3eeeaa812e411fe97d2ca8af833f36381d49de1667911228c30d63f6`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: FIFO queue of servers.
- Code techniques checked: queue; dequeue and re-enqueue; round-robin assignment.
- Required visual cue: Each assignment takes the front server, then places it at the back of the same queue.
- Worked candidate trace: The front server receives a request and rotates to the tail; the next request reaches the next server.
- Visible motion: The performer moves one physical server card around the queue loop.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate rotates a queue, whereas the primary uses a cyclic index over an array.

## Causal inference

- Visual paradox: A server returns to the line after being used.
- Constraint question: Why does the next request reach a different server?
- Invariant rule: After serving, the chosen server is appended at the tail, preserving cyclic order.
- Code mapping: server := popFront(); pushBack(server); return server.
- Counterfactual: Forget to re-enqueue: a server permanently vanishes after one request.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer moves one physical server card around the queue loop.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
