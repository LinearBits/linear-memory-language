# Lowest Common Ancestor of a Binary Tree — a physical invariant in the Trees wing

The learner watches bruno act in family archive with a nine-disk genealogy rack, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-lowest-common-ancestor-of-a-binary-tree
  id: trees-binary-lca-depth-v3-2026-10-27
  source_room_id: prep-trees-lowest-common-ancestor-of-a-binary-tree
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/trees-binary-lca-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: Return a target when found; if left and right subtrees both report hits, the current node is their lowest common ancestor.
  setting: family archive with a nine-disk genealogy rack
  setting_line: family archive with a nine-disk genealogy rack
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where do the reports for targets6 and4 first arrive from two sides?
    domain_question: Where do the reports for targets6 and4 first arrive from two sides?
    physical_evidence: Root3 lies above both targets, but the first junction receiving one target from each child is lower at5.
    reveal: Lowest Common Ancestor of a Binary Tree — Two-sided return from recursion
  depth_layout:
    foreground: Root3; 5→(6,2); 1→(0,8); 2→(7,4).
    midground: Bruno pinches blue and pink target strings together at node5.
    background: Root3 lies above both targets, but the first junction receiving one target from each child is lower at5.
  code_stages:
    - zone: foreground
      code_mapping: if root == nil || root == p || root == q { return root }
      visible_proof: tree [3,5,1,6,2,0,8,null,null,7,4], p6, q4 → node5. Root3; 5→(6,2); 1→(0,8); 2→(7,4).
      handoff: Node6 returns6; node4 returns4 through2; node5 receives6 and4 and returns itself.
    - zone: midground
      code_mapping: left := lca(root.Left, p, q); right := lca(root.Right, p, q)
      visible_proof: Blue6 reports directly to5; pink4 reports through2 to5.
      handoff: Return a target when found; if left and right subtrees both report hits, the current node is their lowest common ancestor.
    - zone: background
      code_mapping: if left != nil && right != nil { return root }; if left != nil { return left }; return right
      visible_proof: Node5 receives non-nil reports from both children and is the answer.
      handoff: Node6 returns6; node4 returns4 through2; node5 receives6 and4 and returns itself.
  causal_inference:
    visual_paradox: Root3 lies above both targets, but the first junction receiving one target from each child is lower at5.
    constraint_question: Where do the reports for targets6 and4 first arrive from two sides?
    invariant_rule: Return a target when found; if left and right subtrees both report hits, the current node is their lowest common ancestor.
    code_mapping: left := lca(root.Left, p, q); right := lca(root.Right, p, q); if left != nil && right != nil { return root }; if left != nil { return left }; return right
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Returning the highest shared ancestor would choose3 and miss the lower junction5.
  anchor:
    technique: Two-sided return from recursion
    performer: bruno
    action: Bruno pinches blue and pink target strings together at node5.
    apparatus: family archive with a nine-disk genealogy rack
    expression: Root3 lies above both targets, but the first junction receiving one target from each child is lower at5.
  witness: null
  data:
    representation: family archive with a nine-disk genealogy rack
    input_sample: tree [3,5,1,6,2,0,8,null,null,7,4], p6, q4
    worked_trace: Node6 returns6; node4 returns4 through2; node5 receives6 and4 and returns itself.
    solution_target: node5
  visible_motion: Bruno pinches blue and pink target strings together at node5.
  sensory_tells:
    - Two threads scrape softly over the wooden fork.
    - A brass tack clicks at5.
  texture_details:
    - age-yellowed paper
    - knotted blue cord
    - pink yarn fuzz
    - brass tack scratches
    - oak end grain
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
