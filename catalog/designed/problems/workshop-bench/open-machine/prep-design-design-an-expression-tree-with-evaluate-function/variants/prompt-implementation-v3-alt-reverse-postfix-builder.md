# Design an Expression Tree With Evaluate Function — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Reverse postfix builder (`reverse-postfix-builder`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design4.ts`; source SHA-256 `7d5b26c9f6cb5c23d36b0c70fbdd4c06073548cbedb1ad41638ddac061bba953`; alternative Go snippet SHA-256 `ee7eeef7157e7e8c7cdc125605076f37410347664de9ca990b55dd941f820ee2`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-an-expression-tree-with-evaluate-function/variants/room-implementation-v3-node-stack-expression-tree.png`.
- Candidate image: `room-implementation-v3-alt-reverse-postfix-builder.png` (SHA-256 `d36176970e639ea026855a397c6cc7f6141d8d721058e88cd0f203d77ba44f14`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: expression tree plus explicit evaluation frame stack and node-result map.
- Code techniques checked: reverse postfix recursion; frame stack; node-value hash map.
- Required visual cue: Reverse tokens ×,2,+,4,3 build the right child before left; frame stack and shared cabinet evaluate the tree to 14.
- Worked candidate trace: Postfix 3,4,+,2,× becomes a tree (3+4)×2; stack frames expand nodes and map results store +→7 and ×→14.
- Visible motion: The performer pushes expansion frames and hangs completed node results on the cabinet.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate reverses postfix recursively and evaluates with frames plus a map, whereas the primary builds with a node stack and evaluates recursively.

## Causal inference

- Visual paradox: The same postfix sequence builds correctly when read backward.
- Constraint question: Why must the right subtree be built first?
- Invariant rule: Reading postfix backward sees the operator before its operands, with the right subtree encountered before the left.
- Code mapping: build from final token; recurse right, then left; evaluate with {node,expanded} stack and node result map.
- Counterfactual: Build left first while reading backward: subtraction or division reverses operands.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer pushes expansion frames and hangs completed node results on the cabinet. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
