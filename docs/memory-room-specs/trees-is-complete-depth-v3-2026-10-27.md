# Is Complete — a physical invariant in the Trees wing

The learner watches bruno act in miniature cinema with a binary seat rack, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-is-complete
  id: trees-is-complete-depth-v3-2026-10-27
  source_room_id: prep-trees-is-complete
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-is-complete-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n) queue
    friction_model: In level order, after the first nil slot, every remaining slot must be nil.
  setting: miniature cinema with a binary seat rack
  setting_line: miniature cinema with a binary seat rack
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does one occupied seat after the first gap make this tree incomplete?
    domain_question: Why does one occupied seat after the first gap make this tree incomplete?
    physical_evidence: A child sits in seat7 even though the preceding left seat under3 is empty.
    reveal: Is Complete — Queue gap invariant
  depth_layout:
    foreground: The empty left child of3 precedes its occupied right child7.
    midground: Bruno stops seat token7 after the empty left seat beneath3.
    background: A child sits in seat7 even though the preceding left seat under3 is empty.
  code_stages:
    - zone: foreground
      code_mapping: q := []*TreeNode{root}; gap := false
      visible_proof: tree [1,2,3,4,5,null,7] → false. The empty left child of3 precedes its occupied right child7.
      handoff: Queue visits 1,2,3,4,5,nil,7; nil raises the gap flag, then7 violates it.
    - zone: midground
      code_mapping: q = append(q, node.Left, node.Right)
      visible_proof: Under3, append nil before7 so the hole cannot disappear.
      handoff: In level order, after the first nil slot, every remaining slot must be nil.
    - zone: background
      code_mapping: if node == nil { gap = true; continue }; if gap { return false }
      visible_proof: The first nil raises gap; later token7 forces false.
      handoff: Queue visits 1,2,3,4,5,nil,7; nil raises the gap flag, then7 violates it.
  causal_inference:
    visual_paradox: A child sits in seat7 even though the preceding left seat under3 is empty.
    constraint_question: Why does one occupied seat after the first gap make this tree incomplete?
    invariant_rule: In level order, after the first nil slot, every remaining slot must be nil.
    code_mapping: q = append(q, node.Left, node.Right); if node == nil { gap = true; continue }; if gap { return false }
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Skipping nil seats hides the gap and falsely accepts the occupied tokens.
  anchor:
    technique: Queue gap invariant
    performer: bruno
    action: Bruno stops seat token7 after the empty left seat beneath3.
    apparatus: miniature cinema with a binary seat rack
    expression: A child sits in seat7 even though the preceding left seat under3 is empty.
  witness:
    performer: gigabyte
    reaction: Gigabyte raises physical rings across the cinema seating levels as the queue reaches the gap.
    target_of_gaze: The empty seat beneath3 appears before occupied seat7.
  data:
    representation: miniature cinema with a binary seat rack
    input_sample: tree [1,2,3,4,5,null,7]
    worked_trace: Queue visits 1,2,3,4,5,nil,7; nil raises the gap flag, then7 violates it.
    solution_target: "false"
  visible_motion: Bruno stops seat token7 after the empty left seat beneath3.
  sensory_tells:
    - The empty seat hinge clicks without a ticket.
    - The velvet rope quivers as Bruno blocks7.
  texture_details:
    - rubbed velvet pile
    - brass seat rivets
    - scuffed ticket edge
    - frayed aisle rope
    - worn wood armrests
  event_effects: []
  trap: Destiny peers from the small hatch beneath the empty left seat under3 and tempts Bruno to skip the gap. When token7 arrives after nil, the exact guard if gap { return false } rejects the tree instead of falsely accepting it.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
