# Binary Tree Vertical Order Traversal — a physical invariant in the Trees wing

The learner sees dex act in fruit conservatory with five straight collecting buckets, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-binary-tree-vertical-order-traversal"
  id: "trees-binary-tree-vertical-order-depth-v3-2026-10-27"
  source_room_id: "prep-trees-binary-tree-vertical-order-traversal"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-binary-tree-vertical-order-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Each fruit enters one queue and one vertical bucket before a single left-to-right bucket read."
  setting: "fruit conservatory with five straight collecting buckets"
  setting_line: "fruit conservatory with five straight collecting buckets"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which fruits land in the same vertical column?"
    domain_question: "How do same-column fruits preserve top-to-bottom and left-to-right order?"
    physical_evidence: "Fruits on separate branches land in the same narrow bucket in a stable order."
    reveal: "Binary Tree Vertical Order Traversal — Breadth-first column buckets"
  depth_layout:
    foreground: "A seven-fruit trellis feeds five collecting columns from -2 through +2."
    midground: "Dex holds apple 1 above the center bucket, which already contains 3 then 0."
    background: "Reading the five buckets from left to right gives [4],[9],[3,0,1],[8],[7]."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "cols := map[int][]int{}; minC, maxC := 0, 0; q := []item{{root, 0}}"
      visible_proof: "The root starts at column 0."
      handoff: "Left child shifts -1 and right child +1."
    -
      zone: "midground"
      code_mapping: "cur := q[0]; q = q[1:]; cols[cur.col] = append(cols[cur.col], cur.node.Val)"
      visible_proof: "Dex brings the next apple 1 to the center bucket."
      handoff: "Queue order preserves floor and sibling order."
    -
      zone: "background"
      code_mapping: "for c := minC; c <= maxC; c++ { res = append(res, cols[c]) }"
      visible_proof: "Five bucket contents read in column order."
      handoff: "Return [[4],[9],[3,0,1],[8],[7]]."
  causal_inference:
    visual_paradox: "Fruits on separate branches land in the same narrow bucket in a stable order."
    constraint_question: "Why does the center bucket receive 0 before 1 even though both are at the same depth?"
    invariant_rule: "Breadth-first queue order visits shallower nodes first and left siblings before right siblings; append each value to its column."
    code_mapping: "cur := q[0]; q = q[1:]; cols[cur.col] = append(cols[cur.col], cur.node.Val)"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If depth-first order were used without sorting, 1 could enter the center bucket before 0 despite the required left-to-right tie."
  anchor:
    technique: "Breadth-first column buckets"
    performer: "dex"
    action: "Dex drops apple 1 into the center bucket after apples 3 and 0."
    apparatus: "fruit conservatory with five straight collecting buckets"
    expression: "Fruits on separate branches land in the same narrow bucket in a stable order."
  witness:
    performer: gigabyte
    reaction: Gigabyte raises physical floor rings beside the apple buckets to mark each visited tree level.
    target_of_gaze: Dex drops apple 1 into the center bucket after earlier center apples 3 and 0.
  data:
    representation: "fruit conservatory with five straight collecting buckets"
    input_sample: "tree [3,9,8,4,0,1,7]"
    worked_trace: "BFS columns: 3:0,9:-1,8:+1,4:-2,0:0,1:0,7:+2; center bucket receives 3 then0 then1."
    solution_target: "[[4],[9],[3,0,1],[8],[7]]"
  visible_motion: "Dex drops apple 1 into the center bucket after apples 3 and 0."
  sensory_tells:
    - "Dry leaf dust hangs above the incoming apple."
    - "The brass bucket rings softly as the fruit lands."
  texture_details:
    - "felt apple fuzz"
    - "scuffed brass bucket rims"
    - "weathered trellis joints"
    - "tiny leaf veins"
    - "worn basket weave"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
