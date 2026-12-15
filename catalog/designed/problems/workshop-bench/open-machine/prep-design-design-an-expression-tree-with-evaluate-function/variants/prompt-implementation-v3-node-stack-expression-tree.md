# Design an Expression Tree With Evaluate Function — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-design-an-expression-tree-with-evaluate-function`; code SHA-256 `56ebb7f962407a21b6b20da528e81c4c07ca3648be826ed4b141fd003a66c89a`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: node stack; binary expression tree; recursive evaluation.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-an-expression-tree-with-evaluate-function/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-node-stack-expression-tree.png` (SHA-256 `cc5ddd65dcbfba0d62c9df2bb6780d484b0f55282762ad67b494a9c58002d002`).

## Physical contract

- Performer: Link; wing: workshop-bench/open-machine.
- Major data structure: node stack and binary expression tree.
- Required visual cue: postfix node stack closes one expression tree and evaluates the root.
- Worked candidate trace: 3 4 + 2 × builds (3+4)×2 and evaluates to 14.
- Visible motion: Link closes the multiplication root over a seven-valued left subtree and a right leaf 2.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(n) time to build and evaluate · O(n) space

## Causal inference

- Visual paradox: A flat postfix strip becomes a tree that can evaluate without reparsing.
- Constraint question: Which popped node is the right operand when an operator arrives?
- Invariant rule: Every node on the builder's stack is a finished subtree, so an operator always finds its right operand on top and its left operand just below it.
- Code mapping (condensed): `right := pop(stack); left := pop(stack); push(operator(left,right)); root.Evaluate().`
- Counterfactual: Reverse the two popped children. Noncommutative operators evaluate with the wrong operand order.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the node stack and binary expression tree a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
