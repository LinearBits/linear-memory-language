# Design In-Memory File System — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Flat path index (`flat-path-index`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design4.ts`; source SHA-256 `7d5b26c9f6cb5c23d36b0c70fbdd4c06073548cbedb1ad41638ddac061bba953`; alternative Go snippet SHA-256 `63c3dce1390c4639782b7c4eab7d137da3ddf2080223e92eda2bb09d27cd208b`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-in-memory-file-system/variants/room-implementation-v3-child-map-path-trie.png`.
- Candidate image: `room-implementation-v3-alt-flat-path-index.png` (SHA-256 `4e7dbcbd9e219406a1d7f5c83b39196c8728037ddc8df4762674bdecd2a2b6ce`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: flat directory and file maps keyed by complete path.
- Code techniques checked: full-path hash maps; prefix scan; sorting in ls.
- Required visual cue: Two Sum cabinets hold full directory paths and file-content paths; ls scans matching immediate children and sorts z,c into c,z.
- Worked candidate trace: The complete paths /a/b/c and /a/b/z are separate keys; ls(/a/b) gathers immediate children and orders c before z.
- Visible motion: Ness searches the two flat path cabinets, gathers matching child slips, then slides them onto the sorted ls rail.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate stores complete paths in one map, whereas the primary walks child maps along a trie.

## Causal inference

- Visual paradox: A file is found without walking parent-to-child cabinets.
- Constraint question: How does a flat index recover immediate children in alphabetical order?
- Invariant rule: Each directory path exists in directories and each file path maps to its content in files; ls filters both key sets to immediate descendants and sorts names.
- Code mapping: directories[path] records folders; files[path] stores file content; ls scans both key sets, filters depth and prefix, and sorts child names.
- Counterfactual: Treat every prefix match as a direct child: a grandchild appears in the wrong ls result.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. Ness searches the two flat path cabinets, gathers matching child slips, then slides them onto the sorted ls rail. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
