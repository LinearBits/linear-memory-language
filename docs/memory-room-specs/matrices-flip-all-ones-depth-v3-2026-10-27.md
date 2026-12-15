# Remove All Ones With Row and Column Flips — a physical invariant in the Matrices wing

The learner watches leo act in wooden three-by-three light-switch cabinet, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-remove-all-ones-with-row-and-column-flips
  id: matrices-flip-all-ones-depth-v3-2026-10-27
  source_room_id: prep-matrices-remove-all-ones-with-row-and-column-flips
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-flip-all-ones-leo-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(1)
    friction_model: Every row must match row 0 or its bitwise complement; then
      column flips clear row 0 and row flips clear remaining ones.
  setting: wooden three-by-three light-switch cabinet
  setting_line: wooden three-by-three light-switch cabinet
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can full-row and full-column switches extinguish every lamp?
    domain_question: Can full-row and full-column switches extinguish every lamp?
    physical_evidence: One column lever lights a different pattern in every row, but
      each row is either the first row or its inverse.
    reveal: Remove All Ones With Row and Column Flips — Rows equal or inverse of
      first row
  depth_layout:
    foreground: matrix [[0,1,0],[1,0,1],[0,1,0]]
    midground: Leo presses the middle column lever and then reaches for the inverse
      middle row.
    background: One column lever lights a different pattern in every row, but each
      row is either the first row or its inverse.
  code_stages:
    - zone: foreground
      code_mapping: "n := len(grid[0]); for i := 1; i < len(grid); i++ { same, inv := true, true"
      visible_proof: matrix [[0,1,0],[1,0,1],[0,1,0]] → true; three-by-three
        checkerboard starts 010 / 101 / 010.
      handoff: The nine original bulbs define the immutable row relation.
    - zone: midground
      code_mapping: "if grid[i][j] != grid[0][j] { same = false }; if grid[i][j] == grid[0][j] { inv = false }"
      visible_proof: Rows 0 and 2 are 010; row 1 is its inverse 101. This is the only
        allowed pair of patterns.
      handoff: Every row must match row 0 or its bitwise complement; then column flips
        clear row 0 and row flips clear remaining ones.
    - zone: background
      code_mapping: "if !same && !inv { return false }; return true"
      visible_proof: Middle column flip changes 010/101/010 to 000/111/000; flipping
        middle row gives all zeros.
      handoff: Column 1 flips to make first row 000; then row 1 flips to make all
        three rows 000.
  causal_inference:
    visual_paradox: One column lever lights a different pattern in every row, but
      each row is either the first row or its inverse.
    constraint_question: Can full-row and full-column switches extinguish every lamp?
    invariant_rule: Every row must match row 0 or its bitwise complement; then
      column flips clear row 0 and row flips clear remaining ones.
    code_mapping: "n := len(grid[0]); for i := 1; i < len(grid); i++ { same, inv := true, true; if grid[i][j] != grid[0][j] { same = false }; if grid[i][j] == grid[0][j] { inv = false }; if !same && !inv { return false }; return true"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: A row with a mixed relation to row zero cannot be made zero by
        global column flips and one row flip.
  anchor:
    technique: Rows equal or inverse of first row
    performer: leo
    action: Leo presses the middle column lever and then reaches for the inverse
      middle row.
    apparatus: wooden three-by-three light-switch cabinet
    expression: One column lever lights a different pattern in every row, but each
      row is either the first row or its inverse.
  witness: null
  data:
    representation: wooden three-by-three light-switch cabinet
    input_sample: matrix [[0,1,0],[1,0,1],[0,1,0]]
    worked_trace: Column 1 flips to make first row 000; then row 1 flips to make all
      three rows 000.
    solution_target: "true"
  visible_motion: Leo presses the middle column lever and then reaches for the
    inverse middle row.
  sensory_tells:
    - The middle brass lever clicks under Leo’s finger.
    - Three warm bulbs dim after the row switch.
  texture_details:
    - brass lever scratches
    - dust at bulb rims
    - wood grain chips
    - wool cuff fibers
    - glass glow halos
  event_effects: []
  trap: Destiny peers from a small hatch beside row 001, which is neither equal to first row 010 nor its inverse 101; that impossible row returns false.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
