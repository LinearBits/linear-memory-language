# Diagonal Traverse — a physical invariant in the Matrices wing

The learner watches leo act in tile-floor workshop with a nine-tile reading route, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-diagonal-traverse
  id: matrices-diagonal-traverse-depth-v3-2026-10-27
  source_room_id: prep-matrices-diagonal-traverse
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-diagonal-traverse-leo-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(1) besides output
    friction_model: Read each cell once; move up-right or down-left, and at a boundary step right or down as appropriate before reversing direction.
  setting: tile-floor workshop with a nine-tile reading route
  setting_line: tile-floor workshop with a nine-tile reading route
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: When a diagonal walk reaches a top, side, or bottom wall, where does it step next?
    domain_question: When a diagonal walk reaches a top, side, or bottom wall, where does it step next?
    physical_evidence: The output is not row order; wall collisions redirect the puck so diagonal strips alternate up-right and down-left.
    reveal: Diagonal Traverse — Alternating diagonal bounce
  depth_layout:
    foreground: Rows are1,2,3 / 4,5,6 / 7,8,9.
    midground: Leo nudges the brass puck at tile3 to turn downward.
    background: The output is not row order; wall collisions redirect the puck so diagonal strips alternate up-right and down-left.
  code_stages:
    - zone: foreground
      code_mapping: "res := make([]int, m*n); r, c, d := 0, 0, 1"
      visible_proof: matrix [[1,2,3],[4,5,6],[7,8,9]] → [1,2,4,7,5,3,6,8,9]. Rows are1,2,3 / 4,5,6 / 7,8,9.
      handoff: Read1,2,4; bounce down to7; climb5,3; bounce down to6, then8,9.
    - zone: midground
      code_mapping: "if c == n-1 { r++; d = -1 } else if r == 0 { c++; d = -1 } else { r--; c++ }"
      visible_proof: After7 the puck climbs5→3; at3 it cannot move farther right, so it drops to6 and flips.
      handoff: Read each cell once; move up-right or down-left, and at a boundary step right or down as appropriate before reversing direction.
    - zone: background
      code_mapping: "if r == m-1 { c++; d = 1 } else if c == 0 { r++; d = 1 } else { r++; c-- }; return res"
      visible_proof: The physical output strip reads1,2,4,7,5,3,6,8,9.
      handoff: Read1,2,4; bounce down to7; climb5,3; bounce down to6, then8,9.
  causal_inference:
    visual_paradox: The output is not row order; wall collisions redirect the puck so diagonal strips alternate up-right and down-left.
    constraint_question: When a diagonal walk reaches a top, side, or bottom wall, where does it step next?
    invariant_rule: Read each cell once; move up-right or down-left, and at a boundary step right or down as appropriate before reversing direction.
    code_mapping: "res := make([]int, m*n); r, c, d := 0, 0, 1; if c == n-1 { r++; d = -1 } else if r == 0 { c++; d = -1 } else { r--; c++ }; if r == m-1 { c++; d = 1 } else if c == 0 { r++; d = 1 } else { r++; c-- }; return res"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Continuing straight at a boundary would leave the board or repeat cells.
  anchor:
    technique: Alternating diagonal bounce
    performer: leo
    action: Leo nudges the brass puck at tile3 to turn downward.
    apparatus: tile-floor workshop with a nine-tile reading route
    expression: The output is not row order; wall collisions redirect the puck so diagonal strips alternate up-right and down-left.
  witness: null
  data:
    representation: tile-floor workshop with a nine-tile reading route
    input_sample: matrix [[1,2,3],[4,5,6],[7,8,9]]
    worked_trace: Read1,2,4; bounce down to7; climb5,3; bounce down to6, then8,9.
    solution_target: "[1,2,4,7,5,3,6,8,9]"
  visible_motion: Leo nudges the brass puck at tile3 to turn downward.
  sensory_tells:
    - The puck ticks against the tile3 boundary.
    - Colored twine tightens around the corner peg.
  texture_details:
    - grout grit
    - brass puck scratches
    - twine fuzz
    - chipped tile glaze
    - coat weave
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
