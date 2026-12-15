# Phone Directory — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-phone-directory`; code SHA-256 `6d2516ad59369dc06f1c808fe1b7dd747421af0871f4d818fd053f53c0a71872`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: contact hash map; digit trie child maps; prefix name lists.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-phone-directory/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-contact-map-digit-trie.png` (SHA-256 `14122c69eee9611993247c3d9302cd1b3cc01817a5666f43d5a7f1418ce798e6`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: number-to-name map plus digit trie with prefix name lists.
- Required visual cue: canonical contact cabinet and trie child cabinet feed prefix name list.
- Worked candidate trace: Add Alice@123,Bob@124; lookup123=Alice; suggest12=[Alice,Bob].
- Visible motion: Dex draws Alice then Bob from the shared prefix-12 names drawer.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(d) add, O(p + k) suggest, O(1) lookup time · O(total digits) space

## Causal inference

- Visual paradox: A two-digit prefix returns names without exploring every descendant leaf.
- Constraint question: Where are names stored so suggest(12) is immediate?
- Invariant rule: Every trie node, the root included, lists in insertion order the names of all contacts whose number passes through it, so suggest(prefix) is exactly the list at the prefix's node.
- Code mapping (condensed): `on Add, append name to each visited digit-trie node.names; Suggest walks prefix then reads node.names.`
- Counterfactual: Store names only at terminal digits and DFS for every prefix request. Suggestion repeats a subtree traversal and can change insertion order.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the number-to-name map plus digit trie with prefix name lists a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
