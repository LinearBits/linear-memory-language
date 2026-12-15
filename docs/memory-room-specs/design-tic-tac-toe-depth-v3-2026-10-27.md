# Design Tic-Tac-Toe — Game State / signed line counters

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-design-tic-tac-toe
  id: design-tic-tac-toe-depth-v3-2026-10-27
  source_room_id: prep-design-design-tic-tac-toe
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-tic-tac-toe-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: grand-spiral-stairwell-family-game-alcove
  setting_line: "Tya in a pink hoodie and T tee slides the last bead on a game line; Ben in his navy badge hoodie watches the crossing rod and holds his familiar donut."
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: "Unused game pieces and separate bead rods for rows, columns, and both diagonals."
    midground: "One valid mark at the crossing of the board's row, column, and anti-diagonal."
    background: "The anti-diagonal cord reaches its end stop while the other rods remain short."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "A family board, opposing pieces, and one rod per line cue an incremental game-state design; the diagonal end stop carries the win without rescanning cells."
    reveal_problem: "Design Tic-Tac-Toe"
    reveal_domain: "Game State / signed line counters"
  causal_inference:
    visual_paradox: "One small mark rings an entire line rod without recounting every square."
    constraint_question: "Why can one moved bead prove that the full line belongs to a player?"
    invariant_rule: "Each line total is player-one marks minus player-two marks, so absolute total n means every cell on that line belongs to the same player."
    code_mapping: "t.rows[row] += add; t.cols[col] += add; if row+col == t.n-1 { t.antiDiag += add }"
    counterfactual:
      scenario: "What if the anti-diagonal check used row+col==n?"
      consequence: "It would ignore both end corners and miss a valid anti-diagonal win."
  anchor:
    technique: "Game State / signed line counters"
    performer: tya
    action: "slide the final anti-diagonal bead into its end stop"
    apparatus: "wooden board, two-colored marks, signed bead rods, and diagonal cords"
    expression: "Focused on the one constrained physical decision."
  witness:
    performer: ben
    reaction: "delighted focus at the winning line"
    target_of_gaze: "the anti-diagonal end stop that just rang"
  visible_motion: "slide the final anti-diagonal bead into its end stop"
  sensory_tells:
    - "frozen vibration rings around the struck diagonal rod"
    - "felt sleeve tension at Tya's one sliding bead"
  event_effects: []
  data:
    representation: "one opposing bead direction per player on affected line rods"
    input_sample: "n=3; P1 at (0,2),(1,1),(2,0), P2 elsewhere"
    solution_target: "the last P1 move returns 1"
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "add := 1; if player == 2 { add = -1 }"
        visible_proof: "Unused game pieces and separate bead rods for rows, columns, and both diagonals."
        handoff: "Player one adds positive marks and player two negative marks to the same line rods."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "t.rows[row] += add; t.cols[col] += add; if row == col { t.diag += add }; if row+col == t.n-1 { t.antiDiag += add }"
        visible_proof: "One valid mark at the crossing of the board's row, column, and anti-diagonal."
        handoff: "The final player-one move updates the anti-diagonal through cells (0,2), (1,1) and (2,0)."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if abs(t.rows[row]) == t.n || abs(t.cols[col]) == t.n || abs(t.diag) == t.n || abs(t.antiDiag) == t.n { return player }; return 0"
        visible_proof: "The anti-diagonal cord reaches its end stop while the other rods remain short."
        handoff: "That anti-diagonal reaches absolute total three, returns player one and ends play."
  trap: "Tya completes the three-cell anti-diagonal and returns player one; Destiny offers an extra move after the game is already won."
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
