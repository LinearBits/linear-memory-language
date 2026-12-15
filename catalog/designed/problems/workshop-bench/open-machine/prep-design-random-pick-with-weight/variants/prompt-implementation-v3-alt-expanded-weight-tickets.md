# Random Pick With Weight — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Expanded weight tickets (`expanded-weight-tickets`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `466371c414c6963f0eb41206dcc2076e1068e25f7ff6bb2796e308d9b8093312`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-random-pick-with-weight/variants/room-implementation-v3-prefix-binary-search.png`.
- Candidate image: `room-implementation-v3-alt-expanded-weight-tickets.png` (SHA-256 `7d75d1f096a4bd4410a73cfcfce7972bb9e77b2c2ba46456feb2f735f14e8f2d`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: expanded ticket array with one ticket per unit weight.
- Code techniques checked: weighted expansion; uniform ticket draw.
- Required visual cue: Weight w becomes w physical tickets; a uniform draw from all tickets realizes the weighted choice.
- Worked candidate trace: A weight-1 item contributes one ticket and a weight-3 item contributes three; each item wins in proportion to its tickets.
- Visible motion: The performer fills a ticket drum and pulls one ticket to find its owner.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate materializes tickets, whereas the primary binary-searches prefix sums.

## Causal inference

- Visual paradox: Uniform physical tickets yield unequal item chances.
- Constraint question: What gives one item a larger chance?
- Invariant rule: Each item occupies exactly its weight many equally likely ticket positions.
- Code mapping: for each weight append its index w times; choose a uniform ticket index.
- Counterfactual: Give each item one ticket: weights no longer change selection probability.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer fills a ticket drum and pulls one ticket to find its owner.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
