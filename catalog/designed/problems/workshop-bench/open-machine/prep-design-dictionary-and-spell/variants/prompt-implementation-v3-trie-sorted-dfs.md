# Dictionary and Spell — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-dictionary-and-spell`; code SHA-256 `58b471c0c88f752359ea93faaaa49667947b45db42821eabe720bfc675df5031`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: character trie; child hash maps; sorted DFS.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-dictionary-and-spell/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-trie-sorted-dfs.png` (SHA-256 `deda0278f323b8a75ba3c52de28e47127babd2b5d9b5ae9715084067c7daa67e`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Leo and Badger; wing: workshop-bench/open-machine.
- Major data structure: character trie with word-end flags and sorted DFS.
- Required visual cue: Canonical child-map cabinets form the trie; the ca branch has a small sort-children rail changing unordered t,r into r,t before DFS, and the first-three tray reads car, card, cat.
- Worked candidate trace: Store cat,cats,car,card; search(cat)=true, search(ca)=false; suggest(ca,3)=[car,card,cat].
- Visible motion: The alphabetizer lever orders ca’s child tags r before t while Badger points along the r branch to car; the first-three tray records the completed traversal.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(L) add/search, O(P + K·L²) suggest · O(total chars) space

## Causal inference

- Visual paradox: The shared ca drawer is a path but not a complete word.
- Constraint question: Where must the search stop for exact membership, and how are suggestions ordered?
- Invariant rule: Every added word is a root-to-node path whose last node carries a word flag, so the words starting with a prefix are exactly the flagged nodes in that prefix node's subtree.
- Code mapping (condensed): `walk trie children; exact search checks terminal; suggest traverses children in sorted order until limit.`
- Counterfactual: Treat every prefix node as a word or rescan loose word slips. ca is falsely accepted or suggestions lose ordered bounded traversal.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the character trie with word-end flags and sorted DFS a natural physical part of the open machine. Beside ca, integrate the same compact brass sort rail family as File System: upper child tags t,r, lever, lower ordered tags r,t, and tiny sort-children plaque; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
