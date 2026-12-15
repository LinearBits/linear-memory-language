# Search a 2D Matrix II — a physical invariant in the Matrices wing

The learner watches ness act in confectioner chocolate box with sorted rows and columns, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-search-a-2d-matrix-ii
  id: matrices-search-2d-ii-depth-v4-2026-10-28
  source_room_id: prep-matrices-search-a-2d-matrix-ii
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-search-2d-ii-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(m+n)
    space: O(1)
    friction_model: At top-right, a value above target excludes its column; a value
      below target excludes its row.
  setting: confectioner chocolate box with sorted rows and columns
  setting_line: confectioner chocolate box with sorted rows and columns
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which direction can Ness rule out after comparing one
      corner piece with target 14?
    domain_question: Which direction can Ness rule out after comparing one corner
      piece with target 14?
    physical_evidence: A single comparison discards a whole row or column even
      though the chocolate box has twenty-five pieces.
    reveal: Search a 2D Matrix II — Top-right staircase elimination
  depth_layout:
    foreground: matrix
      [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]],
      target 14
    midground: Ness reaches the gold-wrapped 14 after tracing a short left-down staircase.
    background: A single comparison discards a whole row or column even though the
      chocolate box has twenty-five pieces.
  code_stages:
    - zone: foreground
      code_mapping: "m, n := len(matrix), len(matrix[0]); r, c := 0, n-1"
      visible_proof: matrix
        [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]],
        target 14 → true.
      handoff: Both rows and columns increase; target 14 sits at (3,2).
    - zone: midground
      code_mapping: "if matrix[r][c] == target { return true }; if matrix[r][c] > target { c-- } else { r++ }"
      visible_proof: 15>14 move left to11; 11<14 move down12; 12<14 move down16; 16>14
        move left9.
      handoff: At top-right, a value above target excludes its column; a value below
        target excludes its row.
    - zone: background
      code_mapping: "return false"
      visible_proof: From9 move down to14; the gold-wrapped piece proves target is present.
      handoff: From top-right 15, move left to 11, down to 12, down to 16, left to 9,
        then down to 14.
  causal_inference:
    visual_paradox: A single comparison discards a whole row or column even though
      the chocolate box has twenty-five pieces.
    constraint_question: Which direction can Ness rule out after comparing one
      corner piece with target 14?
    invariant_rule: At top-right, a value above target excludes its column; a value
      below target excludes its row.
    code_mapping: "m, n := len(matrix), len(matrix[0]); r, c := 0, n-1; if matrix[r][c] == target { return true }; if matrix[r][c] > target { c-- } else { r++ }; return false"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Starting from an interior piece cannot safely discard an entire row
        or column after one comparison.
  anchor:
    technique: Top-right staircase elimination
    performer: ness
    action: Ness reaches the gold-wrapped 14 after tracing a short left-down staircase.
    apparatus: confectioner chocolate box with sorted rows and columns
    expression: A single comparison discards a whole row or column even though the
      chocolate box has twenty-five pieces.
  witness: null
  data:
    representation: confectioner chocolate box with sorted rows and columns
    input_sample: matrix
      [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]],
      target 14
    worked_trace: From top-right 15, move left to 11, down to 12, down to 16, left
      to 9, then down to 14.
    solution_target: "true"
  visible_motion: Ness reaches the gold-wrapped 14 after tracing a short left-down staircase.
  sensory_tells:
    - Wax paper rustles as Ness moves left.
    - The gold wrapper crackles at fourteen.
  texture_details:
    - cocoa dust
    - torn wax-paper edge
    - linen ribbon stitch
    - brass latch wear
    - chocolate crumb
  event_effects: []
  trap: Destiny peers from the lower-left hatch beside the highlighted 14; finding target 14 ends the staircase search with true.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
