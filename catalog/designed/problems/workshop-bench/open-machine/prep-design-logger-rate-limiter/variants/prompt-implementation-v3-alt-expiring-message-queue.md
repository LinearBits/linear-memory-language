# Logger Rate Limiter — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Expiring message queue (`expiring-message-queue`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design.ts`; source SHA-256 `bb99df885b81d41c2450e2dab37e191172d096a8491ee1de9a04534b4c3d8e47`; alternative Go snippet SHA-256 `9670b2abbbedb292389d4760455d71eb5fbfeeb0949c7fd794f35809b1861d18`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-logger-rate-limiter/variants/room-implementation-v3-last-print-map.png`.
- Candidate image: `room-implementation-v3-alt-expiring-message-queue.png` (SHA-256 `aa7c5ef282e66233d6a58a709791d7716112f897c80a8ae509d338702da6e6ab`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: FIFO queue of allowed message timestamps plus active-message map.
- Code techniques checked: FIFO expiration queue; hash map; 10-second window.
- Required visual cue: Old foo@1 exits the queue at t=11; the shared cabinet still blocks bar@5 but permits foo@11.
- Worked candidate trace: At t=11, expire foo@1, preserve bar@5, then allow foo again; the active cabinet holds only unexpired messages.
- Visible motion: The performer pulls the expired queue ticket, then checks the cabinet for the current message.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate uses an expiring FIFO plus active map, rather than the primary last-allowed timestamp map.

## Causal inference

- Visual paradox: The same message is blocked and later allowed without scanning all historical messages.
- Constraint question: Which timestamp makes an entry leave the active set?
- Invariant rule: The queue is in acceptance-time order; only unexpired accepted messages remain in the active map.
- Code mapping: evict queue front while timestamp <= current-10; reject if active[message], else enqueue and mark active.
- Counterfactual: Keep foo@1 active at t=11: foo is rejected one second too long.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer pulls the expired queue ticket, then checks the cabinet for the current message. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
