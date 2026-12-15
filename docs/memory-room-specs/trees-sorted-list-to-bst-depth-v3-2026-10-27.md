# Convert Sorted Linked List to BST — a physical invariant in the Trees wing

The learner sees dex act in one-way railway ticket conveyor and balanced tree frame, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-convert-sorted-linked-list-to-bst"
  id: "trees-sorted-list-to-bst-depth-v3-2026-10-27"
  source_room_id: "prep-trees-convert-sorted-linked-list-to-bst"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-sorted-list-to-bst-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(log n) recursion for balanced tree"
    friction_model: "The one-way list cursor advances exactly once per constructed tree node."
  setting: "one-way railway ticket conveyor and balanced tree frame"
  setting_line: "one-way railway ticket conveyor and balanced tree frame"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How can one-way linked tickets fill a balanced search tree?"
    domain_question: "Why must the left subtree be built before the root ticket is consumed?"
    physical_evidence: "The root slot waits empty even after its left subtree is complete."
    reveal: "Convert Sorted Linked List to BST — In-order list consumption"
  depth_layout:
    foreground: "Five linked ticket carriages run only forward: -10,-3,0,5,9."
    midground: "The left frame already holds -10 and its right child -3 while the root remains empty."
    background: "Dex lifts current ticket0 into the root; 5 and9 wait on the one-way belt."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "n := 0; for cur := head; cur != nil; cur = cur.Next { n++ }; cur := head"
      visible_proof: "The five sorted carriages are linked one way."
      handoff: "Count positions before building."
    -
      zone: "midground"
      code_mapping: "m := (l + r) / 2; left := build(l, m-1)"
      visible_proof: "The left subtree is built before the root position receives a value."
      handoff: "Cursor reaches0 only after consuming -10 and-3."
    -
      zone: "background"
      code_mapping: "node := &TreeNode{Val: cur.Val}; cur = cur.Next; node.Left = left; node.Right = build(m+1, r)"
      visible_proof: "Dex places0 at root and continues to5 and9."
      handoff: "Return the balanced BST with five values."
  causal_inference:
    visual_paradox: "The root slot waits empty even after its left subtree is complete."
    constraint_question: "Why can Dex not take the middle root ticket before building the left side?"
    invariant_rule: "The list has only a forward cursor; recurse over left positions first, consume the current list value for root, then recurse over right positions."
    code_mapping: "left := build(l, m-1); node := &TreeNode{Val: cur.Val}; cur = cur.Next; node.Left = left; node.Right = build(m+1, r)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If Dex advanced to 0 before building the left subtree, -10 and -3 would be skipped by the one-way cursor."
  anchor:
    technique: "In-order list consumption"
    performer: "dex"
    action: "Dex lifts current ticket0 after the entire left subtree has been built."
    apparatus: "one-way railway ticket conveyor and balanced tree frame"
    expression: "The root slot waits empty even after its left subtree is complete."
  witness: null
  data:
    representation: "one-way railway ticket conveyor and balanced tree frame"
    input_sample: "sorted linked list -10→-3→0→5→9"
    worked_trace: "Count n=5; build left positions first, consuming -10 then -3; current cursor0 fills root; cursor5 and9 fill right subtree."
    solution_target: "balanced BST root0; left -10 with right child -3; right5 with right child9"
  visible_motion: "Dex lifts current ticket0 after the entire left subtree has been built."
  sensory_tells:
    - "A tiny wheel gives one restrained metallic rattle."
    - "Paper fibers rise from the lifted ticket."
  texture_details:
    - "scuffed linked-carriage couplers"
    - "felt purple coat fibers"
    - "worn rail sleepers"
    - "tiny cursor-clamp scratches"
    - "paper ticket deckle edges"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
