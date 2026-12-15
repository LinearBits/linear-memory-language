# Convert Sorted Array to BST — a physical invariant in the Trees wing

The learner sees bruno act in clockmaker workshop with sorted weights and a balanced mobile, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-convert-sorted-array-to-bst"
  id: "trees-sorted-array-to-bst-depth-v3-2026-10-27"
  source_room_id: "prep-trees-convert-sorted-array-to-bst"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-sorted-array-to-bst-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(log n) recursion for balanced tree"
    friction_model: "Every slice is split around its middle instead of extending one long side of the mobile."
  setting: "clockmaker workshop with sorted weights and a balanced mobile"
  setting_line: "clockmaker workshop with sorted weights and a balanced mobile"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How should the five ordered weights hang as a balanced search tree?"
    domain_question: "Which weight must become the root of each current slice?"
    physical_evidence: "The sorted rack becomes a search tree without stretching into a five-weight one-sided chain."
    reveal: "Convert Sorted Array to BST — Balanced midpoint recursion"
  depth_layout:
    foreground: "The brass rack reads -10,-3,0,5,9 left to right."
    midground: "Bruno steadies 0 at the mobile’s central root pivot."
    background: "Two equal-height branches hold -10→right -3 and 5→right9."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "return build(0, len(nums)-1)"
      visible_proof: "The full sorted rack fixes the initial interval."
      handoff: "An empty interval returns nil."
    -
      zone: "midground"
      code_mapping: "m := (l + r) / 2; node := &TreeNode{Val: nums[m]}"
      visible_proof: "The middle 0 hangs at the center fulcrum."
      handoff: "Each child receives about half the remaining values."
    -
      zone: "background"
      code_mapping: "node.Left = build(l, m-1); node.Right = build(m+1, r); return node"
      visible_proof: "The two branches have equal height."
      handoff: "Return the balanced five-node BST."
  causal_inference:
    visual_paradox: "The sorted rack becomes a search tree without stretching into a five-weight one-sided chain."
    constraint_question: "Why does choosing a middle value prevent one branch from carrying almost all weights?"
    invariant_rule: "For each sorted interval, its midpoint is root; recurse on strictly lower and upper halves, preserving BST order and balanced heights."
    code_mapping: "m := (l + r) / 2; node := &TreeNode{Val: nums[m]}; node.Left = build(l, m-1); node.Right = build(m+1, r)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If Bruno placed -10 at the root and inserted the rest in order, each value would extend the right side into a height-five chain."
  anchor:
    technique: "Balanced midpoint recursion"
    performer: "bruno"
    action: "Bruno steadies the root0 weight while the five-weight search-tree mobile balances."
    apparatus: "clockmaker workshop with sorted weights and a balanced mobile"
    expression: "The sorted rack becomes a search tree without stretching into a five-weight one-sided chain."
  witness: null
  data:
    representation: "clockmaker workshop with sorted weights and a balanced mobile"
    input_sample: "sorted array [-10,-3,0,5,9]"
    worked_trace: "build(0,4) picks index2=0; build(0,1) picks -10 then -3; build(3,4) picks5 then9; each subtree height differs at most1."
    solution_target: "balanced BST root0; left -10 with right child -3; right5 with right child9"
  visible_motion: "Bruno steadies the root0 weight while the five-weight search-tree mobile balances."
  sensory_tells:
    - "A pendulum gives one small brass vibration."
    - "Fine metal dust drifts below the mobile."
  texture_details:
    - "scuffed brass weight faces"
    - "worn velvet rack lining"
    - "tiny clock gear teeth"
    - "stitched leather apron"
    - "weathered wooden fulcrum"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
