# Rotate Matrix by 90 Degrees — a physical invariant in the Matrices wing

The learner watches bruno act in ceramic-tile rotation table with brass ring jig, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-rotate-matrix-by-90-degrees
  id: matrices-rotate-90-depth-v3-2026-10-27
  source_room_id: prep-matrices-rotate-matrix-by-90-degrees
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-rotate-90-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n²)
    space: O(1)
    friction_model: For every layer, hold one tile temporarily and swap four
      positions before overwriting the next value.
  setting: ceramic-tile rotation table with brass ring jig
  setting_line: ceramic-tile rotation table with brass ring jig
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where can Bruno hold a tile so the four-way ring never erases a value?
    domain_question: Where can Bruno hold a tile so the four-way ring never erases a value?
    physical_evidence: The corner tile 1 must move to the top-right while 13 must
      fill its empty top-left place, with no second board.
    reveal: Rotate Matrix by 90 Degrees — Four-way ring cycle in place
  depth_layout:
    foreground: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]
    midground: Bruno lifts tile 1 and turns the brass ring jig clockwise before
      placing it at the top-right.
    background: The corner tile 1 must move to the top-right while 13 must fill its
      empty top-left place, with no second board.
  code_stages:
    - zone: foreground
      code_mapping: "n := len(mat); for i := 0; i < n/2; i++ { for j := i; j < n-i-1; j++ {"
      visible_proof: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]] →
        [[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]].
      handoff: The original four-by-four board and finished clockwise card are both
        visible.
    - zone: midground
      code_mapping: "mat[i][j] = mat[n-j-1][i]; mat[n-j-1][i] = mat[n-i-1][n-j-1]"
      visible_proof: In the outer corner cycle, 13 replaces 1, 16 replaces 13, 4
        replaces 16, and saved 1 replaces 4.
      handoff: For every layer, hold one tile temporarily and swap four positions
        before overwriting the next value.
    - zone: background
      code_mapping: "mat[n-i-1][n-j-1] = mat[j][n-i-1]; mat[j][n-i-1] = tmp"
      visible_proof: The completed rows read 13,9,5,1 / 14,10,6,2 / 15,11,7,3 / 16,12,8,4.
      handoff: Corner ring moves 13→top-left, 16→bottom-left, 4→bottom-right,
        1→top-right; inner ring follows the same clockwise cycle.
  causal_inference:
    visual_paradox: The corner tile 1 must move to the top-right while 13 must fill
      its empty top-left place, with no second board.
    constraint_question: Where can Bruno hold a tile so the four-way ring never erases a value?
    invariant_rule: For every layer, hold one tile temporarily and swap four
      positions before overwriting the next value.
    code_mapping: "n := len(mat); for i := 0; i < n/2; i++ { for j := i; j < n-i-1; j++ {; mat[i][j] = mat[n-j-1][i]; mat[n-j-1][i] = mat[n-i-1][n-j-1]; mat[n-i-1][n-j-1] = mat[j][n-i-1]; mat[j][n-i-1] = tmp"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Copying one tile straight into its destination without saving
        displaced content would lose the next value.
  anchor:
    technique: Four-way ring cycle in place
    performer: bruno
    action: Bruno lifts tile 1 and turns the brass ring jig clockwise before placing
      it at the top-right.
    apparatus: ceramic-tile rotation table with brass ring jig
    expression: The corner tile 1 must move to the top-right while 13 must fill its
      empty top-left place, with no second board.
  witness: null
  data:
    representation: ceramic-tile rotation table with brass ring jig
    input_sample: matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]
    worked_trace: Corner ring moves 13→top-left, 16→bottom-left, 4→bottom-right,
      1→top-right; inner ring follows the same clockwise cycle.
    solution_target: "[[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]]"
  visible_motion: Bruno lifts tile 1 and turns the brass ring jig clockwise before
    placing it at the top-right.
  sensory_tells:
    - Brass arrows scrape softly around the square.
    - The held ceramic tile taps into its new corner.
  texture_details:
    - chipped glaze
    - dust in tile seam
    - brass jig scratches
    - linen mat weave
    - faint pencil mark
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
