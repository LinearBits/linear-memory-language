# Spiral Matrix — a physical invariant in the Matrices wing

The learner watches dex act in stamp collector desk with a three-by-four sheet, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-spiral-matrix
  id: matrices-spiral-clockwise-depth-v3-2026-10-27
  source_room_id: prep-matrices-spiral-matrix
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-spiral-clockwise-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(1) extra excluding output
    friction_model: After each edge, move its boundary inward; guard bottom and left
      edges when boundaries cross.
  setting: stamp collector desk with a three-by-four sheet
  setting_line: stamp collector desk with a three-by-four sheet
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which border can Dex peel next without collecting a stamp twice?
    domain_question: Which border can Dex peel next without collecting a stamp twice?
    physical_evidence: The last two center stamps would be reread if the exhausted
      bottom or left fence were ignored.
    reveal: Spiral Matrix — Shrink four spiral fences
  depth_layout:
    foreground: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
    midground: Dex peels stamp 5 from the left edge, exposing the two-stamp center strip.
    background: The last two center stamps would be reread if the exhausted bottom
      or left fence were ignored.
  code_stages:
    - zone: foreground
      code_mapping: "var res []int; top, bot, left, right := 0, len(matrix)-1, 0, len(matrix[0])-1"
      visible_proof: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12]] → [1,2,3,4,8,12,11,10,9,5,6,7].
      handoff: The physical output strip and all twelve source stamps stay in view.
    - zone: midground
      code_mapping: "for c := left; c <= right; c++ { res = append(res, matrix[top][c]) }; top++; for r := top; r <= bot; r++ { res = append(res, matrix[r][right]) }; right--"
      visible_proof: Read top 1,2,3,4; right 8,12; bottom 11,10,9; left 5. Then fences
        close around 6,7.
      handoff: After each edge, move its boundary inward; guard bottom and left edges
        when boundaries cross.
    - zone: background
      code_mapping: "if top <= bot { for c := right; c >= left; c-- { res = append(res, matrix[bot][c]) }; bot-- }; if left <= right { for r := bot; r >= top; r-- { res = append(res, matrix[r][left]) }; left++ }; return res"
      visible_proof: Dex places 6,7 after the outer ten stamps; no stamp repeats.
      handoff: Outer loop reads 1,2,3,4,8,12,11,10,9,5; inner strip reads 6,7 exactly
        once.
  causal_inference:
    visual_paradox: The last two center stamps would be reread if the exhausted
      bottom or left fence were ignored.
    constraint_question: Which border can Dex peel next without collecting a stamp twice?
    invariant_rule: After each edge, move its boundary inward; guard bottom and left
      edges when boundaries cross.
    code_mapping: "var res []int; top, bot, left, right := 0, len(matrix)-1, 0, len(matrix[0])-1; for c := left; c <= right; c++ { res = append(res, matrix[top][c]) }; top++; for r := top; r <= bot; r++ { res = append(res, matrix[r][right]) }; right--; if top <= bot { for c := right; c >= left; c-- { res = append(res, matrix[bot][c]) }; bot-- }; if left <= right { for r := bot; r >= top; r-- { res = append(res, matrix[r][left]) }; left++ }; return res"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Skipping the boundary guard would collect a center stamp twice.
  anchor:
    technique: Shrink four spiral fences
    performer: dex
    action: Dex peels stamp 5 from the left edge, exposing the two-stamp center strip.
    apparatus: stamp collector desk with a three-by-four sheet
    expression: The last two center stamps would be reread if the exhausted bottom
      or left fence were ignored.
  witness: null
  data:
    representation: stamp collector desk with a three-by-four sheet
    input_sample: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
    worked_trace: Outer loop reads 1,2,3,4,8,12,11,10,9,5; inner strip reads 6,7
      exactly once.
    solution_target: "[1,2,3,4,8,12,11,10,9,5,6,7]"
  visible_motion: Dex peels stamp 5 from the left edge, exposing the two-stamp center strip.
  sensory_tells:
    - Perforations crackle as Dex lifts the edge.
    - The final two stamps slide into their slots with a papery whisper.
  texture_details:
    - stamp perforations
    - tweezer scratches
    - paper fiber edge
    - ink smudge
    - linen album binding
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
