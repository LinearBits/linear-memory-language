# Stock Price Fluctuation — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Sorted price ledger (`sorted-price-ledger`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design4.ts`; source SHA-256 `7d5b26c9f6cb5c23d36b0c70fbdd4c06073548cbedb1ad41638ddac061bba953`; alternative Go snippet SHA-256 `9479dd235e9426099bad3b6c3d2b5e0675e128502b0ef72989b262079cd6f252`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-stock-price-fluctuation/variants/room-implementation-v3-lazy-price-heaps.png`.
- Candidate image: `room-implementation-v3-alt-sorted-price-ledger.png` (SHA-256 `f324dd53a8db6894c2f1e321b30c19df4a4ac0033632c722c9cab1c7ea6b5ef1`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: timestamp-to-price hash map plus sorted price array.
- Code techniques checked: hash map; binary-search removal; binary-search insertion; sorted min/max.
- Required visual cue: The shared cabinet reads 1→5 and 2→5; a contiguous sorted rail holds exactly two 5 tokens at indices 0 and 1, probe 0 points to the left 5, and the one withdrawn 10 is carried away.
- Worked candidate trace: Update (1,10), (2,5), then overwrite (1,5): binary-search removal deletes 10; insertion index 0 places new 5 before the shifted old 5, leaving ordered=[5,5], current=5, min=5, max=5.
- Visible motion: The performer carries the sole withdrawn 10 token away after the contiguous [5,5] ledger and timestamp map agree.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate keeps a sorted price ledger, whereas the primary lazily cleans min and max heaps.

## Causal inference

- Visual paradox: An overwritten price must vanish from both the map and the ordered ledger.
- Constraint question: How can min and max remain correct after a price correction?
- Invariant rule: The map holds each timestamp’s current price, and the sorted ledger holds one matching price per timestamp.
- Code mapping: on update remove old price from sorted slice, insert new price at binary-search index; endpoints give min/max.
- Counterfactual: Leave old 10 on the active rail: maximum incorrectly remains 10.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer carries the one withdrawn 10 away; the final sorted rail has exactly two adjacent 5 tokens at indices 0 and 1 and no empty slot. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
