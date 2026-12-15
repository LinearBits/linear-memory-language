# Binary Tree Zigzag Level Order Traversal — a physical invariant in the Trees wing

The learner sees bruno act in three-floor parcel tower with reversible route arrow, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-binary-tree-zigzag-level-order-traversal"
  id: "trees-binary-tree-zigzag-level-order-depth-v3-2026-10-27"
  source_room_id: "prep-trees-binary-tree-zigzag-level-order-traversal"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-binary-tree-zigzag-level-order-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "One queue visits nodes once while each floor writes into an index chosen by direction."
  setting: "three-floor parcel tower with reversible route arrow"
  setting_line: "three-floor parcel tower with reversible route arrow"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How does the delivery route reverse on every floor?"
    domain_question: "Why does the middle output row reverse without reversing child enqueue order?"
    physical_evidence: "Couriers reach middle rooms 9 then20, but the written row is 20 then9."
    reveal: "Binary Tree Zigzag Level Order Traversal — Alternating level order"
  depth_layout:
    foreground: "The parcel tower has top room 3, middle rooms 9 and20, bottom rooms15 and7 under20."
    midground: "Bruno flips one brass arrow left on the middle floor as couriers still arrive 9 then20."
    background: "The paper route scroll reads [3],[20,9],[15,7]."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "q := []*TreeNode{root}; ltr := true; sz := len(q)"
      visible_proof: "The top room begins the queue and first row."
      handoff: "Snapshot each floor size."
    -
      zone: "midground"
      code_mapping: "idx := i; if !ltr { idx = sz - 1 - i }; level[idx] = node.Val"
      visible_proof: "The middle route writes 20 before9."
      handoff: "Reverse written slots, not child enqueue order."
    -
      zone: "background"
      code_mapping: "res = append(res, level); ltr = !ltr"
      visible_proof: "The scroll already shows three rows."
      handoff: "Toggle once per floor; return [[3],[20,9],[15,7]]."
  causal_inference:
    visual_paradox: "Couriers reach middle rooms 9 then20, but the written row is 20 then9."
    constraint_question: "Why can the output direction change while the queue order stays the same?"
    invariant_rule: "Take one fixed-size BFS floor, write each popped value to i or sz-1-i according to direction, then flip direction for the next floor."
    code_mapping: "idx := i; if !ltr { idx = sz - 1 - i }; level[idx] = node.Val"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If the queue itself were reversed before children were added, the next floor’s left-to-right order could be corrupted."
  anchor:
    technique: "Alternating level order"
    performer: "bruno"
    action: "Bruno flips the middle-floor route arrow left while the queue keeps moving left to right."
    apparatus: "three-floor parcel tower with reversible route arrow"
    expression: "Couriers reach middle rooms 9 then20, but the written row is 20 then9."
  witness:
    performer: gigabyte
    reaction: Gigabyte raises dusty physical floor rings at the parcel tower base for the current queue level.
    target_of_gaze: Bruno reverses the middle-floor output order while the queue visits its rooms left to right.
  data:
    representation: "three-floor parcel tower with reversible route arrow"
    input_sample: "tree [3,9,20,null,null,15,7]"
    worked_trace: "Queue floor0 pop3 -> [3]; floor1 pops9 then20 but writes indices1 then0 -> [20,9]; floor2 pops15 then7 -> [15,7]."
    solution_target: "[[3],[20,9],[15,7]]"
  visible_motion: "Bruno flips the middle-floor route arrow left while the queue keeps moving left to right."
  sensory_tells:
    - "Paper edges flutter at the scroll."
    - "The route arrow gives one brass click."
  texture_details:
    - "scuffed parcel stamps"
    - "frayed rope railings"
    - "worn tower stair treads"
    - "rough paper scroll fibers"
    - "stitched package twine"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
