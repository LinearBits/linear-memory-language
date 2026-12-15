# Fill Rows and Columns With 1s — a physical invariant in the Matrices wing

The learner watches bruno act in tile-painting studio with a four-by-four cross stencil, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-fill-rows-and-columns-with-1s
  id: matrices-fill-rows-columns-depth-v3-2026-10-27
  source_room_id: prep-matrices-fill-rows-and-columns-with-1s
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-fill-rows-columns-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(1)
    friction_model: Record which rows and columns had a 1 before filling; use first row/column as markers and handle their original states separately.
  setting: tile-painting studio with a four-by-four cross stencil
  setting_line: tile-painting studio with a four-by-four cross stencil
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can the board mark original one rows and columns without cascading from newly painted cells?
    domain_question: How can the board mark original one rows and columns without cascading from newly painted cells?
    physical_evidence: Only two original drops cause twelve painted tiles, but spreading paint must not trigger new crosses.
    reveal: Fill Rows and Columns With 1s — Original-one marker rows and columns
  depth_layout:
    foreground: The input has exactly two ones at row1 col2 and row2 col0.
    midground: Bruno lifts the stencil from the two original red drops to expose their row and column coverage.
    background: Only two original drops cause twelve painted tiles, but spreading paint must not trigger new crosses.
  code_stages:
    - zone: foreground
      code_mapping: "row0, col0 := false, false; for j := 0; j < n; j++ { if mat[0][j] == 1 { row0 = true } }; for i := 0; i < m; i++ { if mat[i][0] == 1 { col0 = true } }"
      visible_proof: matrix [[0,0,0,0],[0,0,1,0],[1,0,0,0],[0,0,0,0]] → [[1,0,1,0],[1,1,1,1],[1,1,1,1],[1,0,1,0]]. The input has exactly two ones at row1 col2 and row2 col0.
      handoff: Original ones at (1,2),(2,0) mark rows1,2 and columns0,2; fill only those crosses.
    - zone: midground
      code_mapping: "if mat[i][j] == 1 { mat[i][0] = 1; mat[0][j] = 1 }"
      visible_proof: Mark row1 and column2 from the interior one; remember the original first-column one separately.
      handoff: Record which rows and columns had a 1 before filling; use first row/column as markers and handle their original states separately.
    - zone: background
      code_mapping: "if mat[i][0] == 1 || mat[0][j] == 1 { mat[i][j] = 1 }; if row0 { for j := 0; j < n; j++ { mat[0][j] = 1 } }; if col0 { for i := 0; i < m; i++ { mat[i][0] = 1 } }"
      visible_proof: Output rows are1010 / 1111 / 1111 / 1010.
      handoff: Original ones at (1,2),(2,0) mark rows1,2 and columns0,2; fill only those crosses.
  causal_inference:
    visual_paradox: Only two original drops cause twelve painted tiles, but spreading paint must not trigger new crosses.
    constraint_question: How can the board mark original one rows and columns without cascading from newly painted cells?
    invariant_rule: Record which rows and columns had a 1 before filling; use first row/column as markers and handle their original states separately.
    code_mapping: "row0, col0 := false, false; for j := 0; j < n; j++ { if mat[0][j] == 1 { row0 = true } }; for i := 0; i < m; i++ { if mat[i][0] == 1 { col0 = true } }; if mat[i][j] == 1 { mat[i][0] = 1; mat[0][j] = 1 }; if mat[i][0] == 1 || mat[0][j] == 1 { mat[i][j] = 1 }; if row0 { for j := 0; j < n; j++ { mat[0][j] = 1 } }; if col0 { for i := 0; i < m; i++ { mat[i][0] = 1 } }"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Painting and scanning in one pass would turn all sixteen cells to1.
  anchor:
    technique: Original-one marker rows and columns
    performer: bruno
    action: Bruno lifts the stencil from the two original red drops to expose their row and column coverage.
    apparatus: tile-painting studio with a four-by-four cross stencil
    expression: Only two original drops cause twelve painted tiles, but spreading paint must not trigger new crosses.
  witness: null
  data:
    representation: tile-painting studio with a four-by-four cross stencil
    input_sample: matrix [[0,0,0,0],[0,0,1,0],[1,0,0,0],[0,0,0,0]]
    worked_trace: Original ones at (1,2),(2,0) mark rows1,2 and columns0,2; fill only those crosses.
    solution_target: "[[1,0,1,0],[1,1,1,1],[1,1,1,1],[1,0,1,0]]"
  visible_motion: Bruno lifts the stencil from the two original red drops to expose their row and column coverage.
  sensory_tells:
    - The acrylic stencil lifts with a light tack.
    - Paint beads glisten on the two original seeds.
  texture_details:
    - paint flecks
    - tile grout
    - clear acrylic scuffs
    - brass ruler patina
    - crumpled rag fibers
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
