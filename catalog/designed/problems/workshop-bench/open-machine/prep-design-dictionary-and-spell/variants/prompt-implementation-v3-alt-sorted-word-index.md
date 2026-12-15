# Dictionary and Spell — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Sorted word index (`sorted-word-index`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design4.ts`; source SHA-256 `7d5b26c9f6cb5c23d36b0c70fbdd4c06073548cbedb1ad41638ddac061bba953`; alternative Go snippet SHA-256 `de7fdf63f736afb6cd2eb3932594268803e7ee64417cc2f50c9d3388d264e600`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-dictionary-and-spell/variants/room-implementation-v3-trie-sorted-dfs.png`.
- Candidate image: `room-implementation-v3-alt-sorted-word-index.png` (SHA-256 `ce7ed7430f03fd084d9e1274c09fdfee399ed9abe34324ad300d8667fb33932e`).

## Physical contract

- Performer: Leo and Badger; wing: workshop-bench/open-machine.
- Major data structure: sorted array of dictionary words.
- Code techniques checked: binary-search insertion; binary search; prefix range scan.
- Required visual cue: The sorted rail reads car, card, cat, cats at indices 0..3; query ca probes mid index 2 (cat), keeps [0,2) open and discards only [2,4); a later shelf shows lower bound 0, exact search false, and first suggestions car, card, cat.
- Worked candidate trace: For sorted [car,card,cat,cats] and query ca, mid 2 is cat > ca, so keep [0,2) and discard [2,4). Later SearchStrings returns lower bound 0; search(ca) is false and suggest(ca,3) returns [car,card,cat].
- Visible motion: The character turns the binary-search dial toward the still-open left interval after comparing cat with ca; the result shelf is explicitly later.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate searches sorted words, whereas the primary walks a trie.

## Causal inference

- Visual paradox: A prefix can find several words even when the prefix itself is absent.
- Constraint question: How does one search position delimit a prefix range?
- Invariant rule: Lexicographic order keeps every word with the same prefix contiguous; exact membership still requires equality.
- Code mapping: addWord inserts at sort.SearchStrings index; search probes the same sorted array; suggest scans from the lower bound while words share the prefix.
- Counterfactual: Stop at exact-search false: prefix suggestions are incorrectly hidden.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The character turns the dial left from mid index 2, keeping [0,2) open and closing only [2,4); the completed result shelf is marked LATER.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
