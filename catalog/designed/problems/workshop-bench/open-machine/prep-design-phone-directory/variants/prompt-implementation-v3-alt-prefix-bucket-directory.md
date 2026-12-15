# Phone Directory — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Prefix bucket directory (`prefix-bucket-directory`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `5414aa601e6907c442ae6553a51a8bde604fb9fb064ba41c8d41a01552f5a364`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-phone-directory/variants/room-implementation-v3-contact-map-digit-trie.png`.
- Candidate image: `room-implementation-v3-alt-prefix-bucket-directory.png` (SHA-256 `63234824114169714890e8cc1eb930aea1509774a211cf2b53e737e22a08ba22`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: number-to-name contact map plus prefix-to-number-list map.
- Code techniques checked: hash map of contacts; prefix buckets; name suggestion lookup.
- Required visual cue: Two shared cabinets hold 123→Alice and 124→Bob, and prefix 12→[123,124]; the suggestion tray reads Alice,Bob.
- Worked candidate trace: Add contacts 123 Alice and 124 Bob; a suggestion query for prefix 12 retrieves both numbers and returns their names.
- Visible motion: Dex pulls the prefix-12 pouch, follows its two number slips into the contact map, and draws the two name cards.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate precomputes prefix buckets in a map, whereas the primary walks a digit trie beside the contact map.

## Causal inference

- Visual paradox: A prefix query returns names without walking a digit trie.
- Constraint question: How are all matching contacts found from one prefix key?
- Invariant rule: Every inserted number is appended to each of its prefix buckets; contacts[number] remains the source of its name.
- Code mapping: prefixes[prefix] stores matching numbers; suggest(prefix) maps those numbers through contacts and returns names.
- Counterfactual: Omit a prefix when adding 124: a query for 12 misses Bob even though direct lookup succeeds.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. Dex pulls the prefix-12 pouch, follows its two number slips into the contact map, and draws the two name cards. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
