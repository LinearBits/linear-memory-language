# Is Symmetric — a physical invariant in the Trees wing

The learner watches ness act in bookbinding studio with a foldable embroidered tree cloth, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-is-symmetric
  id: trees-is-symmetric-depth-v3-2026-10-27
  source_room_id: prep-trees-is-symmetric
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-is-symmetric-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: Compare outer children left-to-right and inner children right-to-left; both values and emptiness must mirror.
  setting: bookbinding studio with a foldable embroidered tree cloth
  setting_line: bookbinding studio with a foldable embroidered tree cloth
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which child pairs meet when the tree folds down the middle?
    domain_question: Which child pairs meet when the tree folds down the middle?
    physical_evidence: The two half-lists read 2,3,4 and 2,4,3, yet the folds pair every value perfectly.
    reveal: Is Symmetric — Mirror pair recursion
  depth_layout:
    foreground: Seven sewn disks are root1, twin2s, then3,4,4,3.
    midground: Ness folds the seven-node embroidered cloth along its center seam.
    background: The two half-lists read 2,3,4 and 2,4,3, yet the folds pair every value perfectly.
  code_stages:
    - zone: foreground
      code_mapping: return mirror(root, root)
      visible_proof: tree [1,2,2,3,4,4,3] → true. Seven sewn disks are root1, twin2s, then3,4,4,3.
      handoff: Pairs (2L,2R), (3L,3R), (4L,4R) match; all corresponding nil pairs match.
    - zone: midground
      code_mapping: if a == nil || b == nil { return a == b }; if a.Val != b.Val { return false }
      visible_proof: Left3 meets right3, and each outer branch agrees.
      handoff: Compare outer children left-to-right and inner children right-to-left; both values and emptiness must mirror.
    - zone: background
      code_mapping: return mirror(a.Left, b.Right) && mirror(a.Right, b.Left)
      visible_proof: The two4 disks meet; every mirrored pair passes.
      handoff: Pairs (2L,2R), (3L,3R), (4L,4R) match; all corresponding nil pairs match.
  causal_inference:
    visual_paradox: The two half-lists read 2,3,4 and 2,4,3, yet the folds pair every value perfectly.
    constraint_question: Which child pairs meet when the tree folds down the middle?
    invariant_rule: Compare outer children left-to-right and inner children right-to-left; both values and emptiness must mirror.
    code_mapping: if a == nil || b == nil { return a == b }; if a.Val != b.Val { return false }; return mirror(a.Left, b.Right) && mirror(a.Right, b.Left)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Comparing left with left would compare3 with4 and incorrectly reject the mirror.
  anchor:
    technique: Mirror pair recursion
    performer: ness
    action: Ness folds the seven-node embroidered cloth along its center seam.
    apparatus: bookbinding studio with a foldable embroidered tree cloth
    expression: The two half-lists read 2,3,4 and 2,4,3, yet the folds pair every value perfectly.
  witness: null
  data:
    representation: bookbinding studio with a foldable embroidered tree cloth
    input_sample: tree [1,2,2,3,4,4,3]
    worked_trace: Pairs (2L,2R), (3L,3R), (4L,4R) match; all corresponding nil pairs match.
    solution_target: "true"
  visible_motion: Ness folds the seven-node embroidered cloth along its center seam.
  sensory_tells:
    - The cloth creases softly through root1.
    - Embroidery thread brushes its mirrored twin.
  texture_details:
    - frayed linen fringe
    - embroidered thread knots
    - old paper fibers
    - brass needle scratches
    - wool coat fuzz
  event_effects: []
  trap: Destiny peeks from the boarded side door toward a needle aimed beyond two matched empty child sockets; the nil/nil base case returns true before any further stitching.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
