# Random Pick Index — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Preindexed target positions (`preindexed-target-positions`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `b98b23ed7766f7db9595309f0e75a4842ef0f29b3e093c3f142e09256122a7a4`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-random-pick-index/variants/room-implementation-v3-one-pass-reservoir.png`.
- Candidate image: `room-implementation-v3-alt-preindexed-target-positions.png` (SHA-256 `8d858fe121f1b82cde4a37c9307ce9c6d677ab63093771cf78cceacbd154ddab`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: hash map from target value to array of its indexes.
- Code techniques checked: hash map; index lists; uniform random index.
- Required visual cue: The target 3 pouch in the shared cabinet contains indexes [2,3,4]; the random draw selects index 3.
- Worked candidate trace: Preindex target value 3 to the position list [2,3,4], then choose uniformly among those positions.
- Visible motion: The performer opens the target pouch and blindly draws one valid index tile.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate preindexes positions in a map, whereas the primary uses reservoir sampling on each pick.

## Causal inference

- Visual paradox: A pick can answer without scanning the full input again.
- Constraint question: Where were all matching positions saved?
- Invariant rule: Each value maps to precisely the array indexes where it occurs; a uniform list draw makes each occurrence equally likely.
- Code mapping: positions[value].append(index) in constructor; pick(target) draws from positions[target].
- Counterfactual: Store only the first index: other occurrences can never be selected.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer opens the target pouch and blindly draws one valid index tile. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
