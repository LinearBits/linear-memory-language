# Design In-Memory File System — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-design-in-memory-file-system`; code SHA-256 `1ef98c4fd283dfc4d312031a5b88e9aec4b6e42591232b992c56a89fb216011a`).
- Reference analysis: `web/src/content/memoryCards/design.ts`; Java port in `packages/anim-animations/src/imported/ports/designCompletion.ts` uses `HashMap` child maps and `Collections.sort(names)` in `ls`.
- Code techniques checked: path trie; child hash maps; sorting in ls.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-in-memory-file-system/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-child-map-path-trie.png` (SHA-256 `f1cf790c0f7b78032b6bf3e11e065d25c39d3e5749dd120a445e45a4532b9ef5`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: path trie with child maps and file content.
- Required visual cue: repeated canonical cabinets form the path trie; a rail sorts child names for ls.
- Worked candidate trace: Create /a/b and /a/b/z; append hello then " world" to /a/b/c; ls(/a/b) sorts unordered child names z,c into [c,z], and read(/a/b/c) returns "hello world".
- Visible motion: Ness follows root→a→b→c and pulls the appended file content; the small rail sorts the two child names for ls.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(p + k log k) per ls, O(p) per mkdir, O(p + L) per add or read (L = file length) · O(path segments + content) space

## Causal inference

- Visual paradox: One cabinet path both creates missing folders and finds the same file later.
- Constraint question: How does each slash segment select one child, while ls lists those children in order?
- Invariant rule: Each node is one path segment, so every path is exactly one walk from the root; a node becomes a file once content is written to it, and it keeps every appended piece in order.
- Code mapping (condensed): `node = node.children[segment]; file.content += content; ls(dir) sorts keys(dir.children); ls(file) returns its name.`
- Counterfactual: Overwrite the file on a second add. The first content piece disappears from readContentFromFile.

## Render direction

The room uses the same cedar-and-brass open hash-map pegboard from Two Sum at each trie node. The active b pegboard holds c and z; Ness pulls c's content, while the small foreground rail visibly sorts z,c into c,z for ls. Keep this single action in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, with tiny labels attached to the props.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
