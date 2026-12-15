# Lowest Common Ancestor of a Binary Tree III — a physical invariant in the Trees wing

The learner watches ness act in miniature climbing gym with parent ladders and a nil landing, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-lowest-common-ancestor-of-a-binary-tree-iii
  id: trees-binary-lca-parent-depth-v3-2026-10-27
  source_room_id: prep-trees-lowest-common-ancestor-of-a-binary-tree-iii
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-binary-lca-parent-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(h)
    space: O(1)
    friction_model: Move each pointer to its parent; at nil restart from the other target. Equal total path lengths make them meet at LCA.
  setting: miniature climbing gym with parent ladders and a nil landing
  setting_line: miniature climbing gym with parent ladders and a nil landing
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can two upward walkers align without measuring their depths first?
    domain_question: How can two upward walkers align without measuring their depths first?
    physical_evidence: The climbers start at different depths yet meet at5 after each switches to the other's starting route at nil.
    reveal: Lowest Common Ancestor of a Binary Tree III — Parent-pointer path equalization
  depth_layout:
    foreground: Nine platforms keep the original binary shape.
    midground: Ness brings blue and rose climbers together on platform5.
    background: The climbers start at different depths yet meet at5 after each switches to the other's starting route at nil.
  code_stages:
    - zone: foreground
      code_mapping: a, b := p, q
      visible_proof: tree [3,5,1,6,2,0,8,null,null,7,4] with parent links, p6, q4 → node5. Nine platforms keep the original binary shape.
      handoff: (6,4)→(5,2)→(3,5)→(nil,3)→(4,nil)→(2,6)→(5,5).
    - zone: midground
      code_mapping: for a != b { if a != nil { a = a.Parent } else { a = q }; if b != nil { b = b.Parent } else { b = p } }
      visible_proof: Blue reaches nil after3 and restarts at4; rose later restarts at6.
      handoff: Move each pointer to its parent; at nil restart from the other target. Equal total path lengths make them meet at LCA.
    - zone: background
      code_mapping: return a
      visible_proof: After six turns both climbers stand at5.
      handoff: (6,4)→(5,2)→(3,5)→(nil,3)→(4,nil)→(2,6)→(5,5).
  causal_inference:
    visual_paradox: The climbers start at different depths yet meet at5 after each switches to the other's starting route at nil.
    constraint_question: How can two upward walkers align without measuring their depths first?
    invariant_rule: Move each pointer to its parent; at nil restart from the other target. Equal total path lengths make them meet at LCA.
    code_mapping: for a != b { if a != nil { a = a.Parent } else { a = q }; if b != nil { b = b.Parent } else { b = p } }; return a
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Without switching starts, unequal initial depths can make the walkers miss each other.
  anchor:
    technique: Parent-pointer path equalization
    performer: ness
    action: Ness brings blue and rose climbers together on platform5.
    apparatus: miniature climbing gym with parent ladders and a nil landing
    expression: The climbers start at different depths yet meet at5 after each switches to the other's starting route at nil.
  witness: null
  data:
    representation: miniature climbing gym with parent ladders and a nil landing
    input_sample: tree [3,5,1,6,2,0,8,null,null,7,4] with parent links, p6, q4
    worked_trace: (6,4)→(5,2)→(3,5)→(nil,3)→(4,nil)→(2,6)→(5,5).
    solution_target: node5
  visible_motion: Ness brings blue and rose climbers together on platform5.
  sensory_tells:
    - Rope fibers rasp at the nil switch.
    - Two tiny boots tap together on5.
  texture_details:
    - chalky climbing holds
    - rope fibers
    - wool sleeve stitch
    - rough bark platforms
    - weathered ladder rungs
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
