# Convert Binary Tree to Doubly Linked List — a physical invariant in the Trees wing

The learner sees badger act in miniature train-repair workshop with a tree blueprint, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-convert-binary-tree-to-doubly"
  id: "trees-binary-tree-to-doubly-depth-v3-2026-10-27"
  source_room_id: "prep-trees-convert-binary-tree-to-doubly"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-binary-tree-to-doubly-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n) new list plus O(h) recursion"
    friction_model: "Each original tree node is visited once and one new carriage is hooked to the previous one."
  setting: "miniature train-repair workshop with a tree blueprint"
  setting_line: "miniature train-repair workshop with a tree blueprint"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "What two-way train comes from reading this ordinary tree in-order?"
    domain_question: "Why is the resulting list not numerically sorted?"
    physical_evidence: "A tree becomes a straight two-way train with order 4,2,5,1,3 instead of numeric order."
    reveal: "Convert Binary Tree to Doubly Linked List — In-order copying"
  depth_layout:
    foreground: "A small blueprint shows root1, children2 and3, and 4 and5 beneath2."
    midground: "Five new train carriages line up in in-order sequence 4,2,5,1,3."
    background: "Badger closes the last two opposing hooks between carriage1 and carriage3."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "var head, prev *DoublyNode; dfs(root)"
      visible_proof: "The original tree blueprint stays intact."
      handoff: "Visit left-node-right."
    -
      zone: "midground"
      code_mapping: "dfs(node.Left); cur := &DoublyNode{Val: node.Val}; if head == nil { head = cur }"
      visible_proof: "A fresh carriage is made for each visited value."
      handoff: "The first new carriage4 becomes head."
    -
      zone: "background"
      code_mapping: "if prev != nil { prev.Next = cur; cur.Prev = prev }; prev = cur"
      visible_proof: "The final new carriage3 joins carriage1 in both directions."
      handoff: "Open ends stay nil; return head4."
  causal_inference:
    visual_paradox: "A tree becomes a straight two-way train with order 4,2,5,1,3 instead of numeric order."
    constraint_question: "Why does carriage5 appear before root1 even though 5 is larger?"
    invariant_rule: "For an ordinary binary tree, in-order means left subtree, node, right subtree; allocate one new list node and link adjacent visits in both directions."
    code_mapping: "dfs(node.Left); cur := &DoublyNode{Val: node.Val}; if prev != nil { prev.Next = cur; cur.Prev = prev }; prev = cur; dfs(node.Right)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If Badger assumed search-tree order, he would sort values numerically and lose the required in-order traversal of this non-BST."
  anchor:
    technique: "In-order copying"
    performer: "badger"
    action: "Badger snaps two opposite hooks between new carriages1 and3."
    apparatus: "miniature train-repair workshop with a tree blueprint"
    expression: "A tree becomes a straight two-way train with order 4,2,5,1,3 instead of numeric order."
  witness: null
  data:
    representation: "miniature train-repair workshop with a tree blueprint"
    input_sample: "binary tree [1,2,3,4,5]"
    worked_trace: "In-order visits 4,2,5,1,3; create a fresh DoublyNode at each visit; link prev.Next and cur.Prev; endpoints remain nil."
    solution_target: "new straight list nil←4⇄2⇄5⇄1⇄3→nil; return new node4"
  visible_motion: "Badger snaps two opposite hooks between new carriages1 and3."
  sensory_tells:
    - "The final two brass hooks give one bright click."
    - "Fine sawdust hangs over the train bench."
  texture_details:
    - "felt badger fur"
    - "scuffed yellow helmet"
    - "stitched denim seams"
    - "tiny train wheel grease"
    - "splintered carriage edges"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
