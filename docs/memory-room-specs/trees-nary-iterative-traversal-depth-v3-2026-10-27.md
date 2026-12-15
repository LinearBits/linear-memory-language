# N-ary Tree Traversal Iteratively — a physical invariant in the Trees wing

The learner watches ness act in archivist desk with a six-folder family rack, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-traversal-iteratively
  id: trees-nary-iterative-traversal-depth-v3-2026-10-27
  source_room_id: prep-trees-nary-tree-traversal-iteratively
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-nary-iterative-traversal-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n) stack
    friction_model: Pop the current node, record it, then push its children from right to left so the leftmost is popped next.
  setting: archivist desk with a six-folder family rack
  setting_line: archivist desk with a six-folder family rack
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can a last-in-first-out pile still visit children from left to right?
    domain_question: How can a last-in-first-out pile still visit children from left to right?
    physical_evidence: Folders3,2,4 are children in that order, yet the stack must hold4,2,3 to read3 first.
    reveal: N-ary Tree Traversal Iteratively — Reverse-push preorder stack
  depth_layout:
    foreground: Folder1 has children3,2,4 and folder3 has children5,6.
    midground: Ness lifts folder3 from the top of the reversed child stack.
    background: Folders3,2,4 are children in that order, yet the stack must hold4,2,3 to read3 first.
  code_stages:
    - zone: foreground
      code_mapping: stack := []*Node{root}; order := []int{}
      visible_proof: n-ary tree [1,null,3,2,4,null,5,6] → preorder [1,3,5,6,2,4]. Folder1 has children3,2,4 and folder3 has children5,6.
      handoff: Pop1, push4,2,3; then pop3, push6,5; pop5,6,2,4 in that order.
    - zone: midground
      code_mapping: for i := len(node.Children)-1; i >= 0; i-- { stack = append(stack, node.Children[i]) }
      visible_proof: Stack bottom-to-top [4,2,3] makes3 next; after3, push6 then5.
      handoff: Pop the current node, record it, then push its children from right to left so the leftmost is popped next.
    - zone: background
      code_mapping: node := stack[len(stack)-1]; stack = stack[:len(stack)-1]; order = append(order, node.Val)
      visible_proof: The preorder strip becomes1,3,5,6,2,4.
      handoff: Pop1, push4,2,3; then pop3, push6,5; pop5,6,2,4 in that order.
  causal_inference:
    visual_paradox: Folders3,2,4 are children in that order, yet the stack must hold4,2,3 to read3 first.
    constraint_question: How can a last-in-first-out pile still visit children from left to right?
    invariant_rule: Pop the current node, record it, then push its children from right to left so the leftmost is popped next.
    code_mapping: for i := len(node.Children)-1; i >= 0; i-- { stack = append(stack, node.Children[i]) }; node := stack[len(stack)-1]; stack = stack[:len(stack)-1]; order = append(order, node.Val)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Pushing children left to right would pop4 before3 and reverse the intended order.
  anchor:
    technique: Reverse-push preorder stack
    performer: ness
    action: Ness lifts folder3 from the top of the reversed child stack.
    apparatus: archivist desk with a six-folder family rack
    expression: Folders3,2,4 are children in that order, yet the stack must hold4,2,3 to read3 first.
  witness: null
  data:
    representation: archivist desk with a six-folder family rack
    input_sample: n-ary tree [1,null,3,2,4,null,5,6]
    worked_trace: Pop1, push4,2,3; then pop3, push6,5; pop5,6,2,4 in that order.
    solution_target: preorder [1,3,5,6,2,4]
  visible_motion: Ness lifts folder3 from the top of the reversed child stack.
  sensory_tells:
    - A stiff folder edge rasps against the pile.
    - The paper order strip snaps flat.
  texture_details:
    - frayed linen twine
    - worn paper corners
    - brass paper clip
    - ink stains
    - wood desk scratches
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
