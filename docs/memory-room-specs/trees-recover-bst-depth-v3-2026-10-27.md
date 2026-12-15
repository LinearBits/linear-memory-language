# Recover Binary Search Tree — a physical invariant in the Trees wing

The learner watches bruno act in clockmaker workshop with a seven-plaque BST clock, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-recover-binary-search-tree
  id: trees-recover-bst-depth-v3-2026-10-27
  source_room_id: prep-trees-recover-binary-search-tree
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-recover-bst-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: During inorder traversal, the first descending pair supplies the first swapped node and the latest descending pair supplies the second; swap those two values.
  setting: clockmaker workshop with a seven-plaque BST clock
  setting_line: clockmaker workshop with a seven-plaque BST clock
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two plaques explain both drops in the inorder sequence?
    domain_question: Which two plaques explain both drops in the inorder sequence?
    physical_evidence: The branches are fixed, but an inorder walk dips twice because the values6 and2 traded positions.
    reveal: Recover Binary Search Tree — Inorder inversion detection
  depth_layout:
    foreground: Root4 has children6,2; left branch1,3; right branch5,7.
    midground: Bruno pulls the swap cord between the misplaced plaques6 and2.
    background: The branches are fixed, but an inorder walk dips twice because the values6 and2 traded positions.
  code_stages:
    - zone: foreground
      code_mapping: prev, first, second := (*TreeNode)(nil), (*TreeNode)(nil), (*TreeNode)(nil)
      visible_proof: broken tree [4,6,2,1,3,5,7] → restored [4,2,6,1,3,5,7]. Root4 has children6,2; left branch1,3; right branch5,7.
      handoff: Inorder 1,6,3,4,5,2,7 dips at6>3 and5>2; swap values6 and2.
    - zone: midground
      code_mapping: if prev != nil && prev.Val > node.Val { if first == nil { first = prev }; second = node }; prev = node
      visible_proof: A first drop6>3 sets first6; later5>2 updates second2.
      handoff: During inorder traversal, the first descending pair supplies the first swapped node and the latest descending pair supplies the second; swap those two values.
    - zone: background
      code_mapping: first.Val, second.Val = second.Val, first.Val
      visible_proof: Bruno exchanges plaques6 and2; repaired inorder is1,2,3,4,5,6,7.
      handoff: Inorder 1,6,3,4,5,2,7 dips at6>3 and5>2; swap values6 and2.
  causal_inference:
    visual_paradox: The branches are fixed, but an inorder walk dips twice because the values6 and2 traded positions.
    constraint_question: Which two plaques explain both drops in the inorder sequence?
    invariant_rule: During inorder traversal, the first descending pair supplies the first swapped node and the latest descending pair supplies the second; swap those two values.
    code_mapping: if prev != nil && prev.Val > node.Val { if first == nil { first = prev }; second = node }; prev = node; first.Val, second.Val = second.Val, first.Val
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Swapping the first dip's immediate pair6 and3 leaves the later drop at5>2 unresolved.
  anchor:
    technique: Inorder inversion detection
    performer: bruno
    action: Bruno pulls the swap cord between the misplaced plaques6 and2.
    apparatus: clockmaker workshop with a seven-plaque BST clock
    expression: The branches are fixed, but an inorder walk dips twice because the values6 and2 traded positions.
  witness: null
  data:
    representation: clockmaker workshop with a seven-plaque BST clock
    input_sample: broken tree [4,6,2,1,3,5,7]
    worked_trace: Inorder 1,6,3,4,5,2,7 dips at6>3 and5>2; swap values6 and2.
    solution_target: restored [4,2,6,1,3,5,7]
  visible_motion: Bruno pulls the swap cord between the misplaced plaques6 and2.
  sensory_tells:
    - The red swap cord twangs between the two plaques.
    - Clock gears tick without moving any branch.
  texture_details:
    - brass filings
    - worn gear teeth
    - clock oil film
    - ledger paper fibers
    - black shirt cloth
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
