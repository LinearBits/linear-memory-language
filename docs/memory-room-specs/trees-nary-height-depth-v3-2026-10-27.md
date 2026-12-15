# N-ary Tree Height — a physical invariant in the Trees wing

The learner watches ness act in family portrait conservatory with a six-medallion mobile, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-height
  id: trees-nary-height-depth-v3-2026-10-27
  source_room_id: prep-trees-nary-tree-height
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-nary-height-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: A node's height is one plus the maximum height of any child; the empty tree has height zero.
  setting: family portrait conservatory with a six-medallion mobile
  setting_line: family portrait conservatory with a six-medallion mobile
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which child line determines the height when siblings end at different depths?
    domain_question: Which child line determines the height when siblings end at different depths?
    physical_evidence: Root1 has three children, but only the branch through3 reaches a third generation.
    reveal: N-ary Tree Height — One plus tallest child height
  depth_layout:
    foreground: Root1's children are3,2,4; node3's children are5,6.
    midground: Ness raises a brass gauge beside the three-generation branch.
    background: Root1 has three children, but only the branch through3 reaches a third generation.
  code_stages:
    - zone: foreground
      code_mapping: if root == nil { return 0 }
      visible_proof: n-ary tree [1,null,3,2,4,null,5,6] → 3 nodes. Root1's children are3,2,4; node3's children are5,6.
      handoff: Leaves5,6,2,4 return1; node3 returns2; root1 returns3.
    - zone: midground
      code_mapping: height := 0; for _, child := range root.Children { if h := getHeight(child); h > height { height = h } }
      visible_proof: Child3 returns2 while children2 and4 each return1.
      handoff: A node's height is one plus the maximum height of any child; the empty tree has height zero.
    - zone: background
      code_mapping: return height + 1
      visible_proof: Root1 adds one to child height2 and returns3.
      handoff: Leaves5,6,2,4 return1; node3 returns2; root1 returns3.
  causal_inference:
    visual_paradox: Root1 has three children, but only the branch through3 reaches a third generation.
    constraint_question: Which child line determines the height when siblings end at different depths?
    invariant_rule: A node's height is one plus the maximum height of any child; the empty tree has height zero.
    code_mapping: height := 0; for _, child := range root.Children { if h := getHeight(child); h > height { height = h } }; return height + 1
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Adding child heights counts sibling branches as though they were one long line.
  anchor:
    technique: One plus tallest child height
    performer: ness
    action: Ness raises a brass gauge beside the three-generation branch.
    apparatus: family portrait conservatory with a six-medallion mobile
    expression: Root1 has three children, but only the branch through3 reaches a third generation.
  witness: null
  data:
    representation: family portrait conservatory with a six-medallion mobile
    input_sample: n-ary tree [1,null,3,2,4,null,5,6]
    worked_trace: Leaves5,6,2,4 return1; node3 returns2; root1 returns3.
    solution_target: 3 nodes
  visible_motion: Ness raises a brass gauge beside the three-generation branch.
  sensory_tells:
    - A brass gauge taps its third tick.
    - Old portrait ribbons sway lightly.
  texture_details:
    - frayed portrait ribbon
    - oak medallion grain
    - wool coat stitching
    - dusty glass panes
    - brass gauge patina
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
