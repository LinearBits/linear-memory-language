# Battleships in a Board — a physical invariant in the Matrices wing

The learner watches ness act in miniature harbour board with four wooden ships, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-battleships-in-a-board
  id: matrices-battleships-depth-v3-2026-10-27
  source_room_id: prep-matrices-battleships-in-a-board
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-battleships-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(1)
    friction_model: Count an X only when neither its upper nor left neighbor is X; that cell is the top-left nose of a straight ship.
  setting: miniature harbour board with four wooden ships
  setting_line: miniature harbour board with four wooden ships
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which occupied square can be counted once for each ship?
    domain_question: Which occupied square can be counted once for each ship?
    physical_evidence: Eight occupied squares represent only four ships because each straight hull has one first segment.
    reveal: Battleships in a Board — Count only ship noses
  depth_layout:
    foreground: Four rows and five columns hold a horizontal pair, a length-three vertical ship, a length-two vertical ship, and one singleton.
    midground: Ness pins the fourth ship nose without counting its other segments.
    background: Eight occupied squares represent only four ships because each straight hull has one first segment.
  code_stages:
    - zone: foreground
      code_mapping: "cnt := 0"
      visible_proof: board [XX..X / ....X / X.X.X / X....] → 4 ships. Four rows and five columns hold a horizontal pair, a length-three vertical ship, a length-two vertical ship, and one singleton.
      handoff: Count noses at (0,0),(0,4),(2,0),(2,2); all other X cells continue a hull.
    - zone: midground
      code_mapping: "if board[i][j] == 'X' && (i == 0 || board[i-1][j] != 'X') && (j == 0 || board[i][j-1] != 'X') { cnt++ }"
      visible_proof: The X at (1,4) has X above; the X at (0,1) has X left, so neither starts a new ship.
      handoff: Count an X only when neither its upper nor left neighbor is X; that cell is the top-left nose of a straight ship.
    - zone: background
      code_mapping: "return cnt"
      visible_proof: Four red pins mark exactly four ships, no matter their lengths.
      handoff: Count noses at (0,0),(0,4),(2,0),(2,2); all other X cells continue a hull.
  causal_inference:
    visual_paradox: Eight occupied squares represent only four ships because each straight hull has one first segment.
    constraint_question: Which occupied square can be counted once for each ship?
    invariant_rule: Count an X only when neither its upper nor left neighbor is X; that cell is the top-left nose of a straight ship.
    code_mapping: "cnt := 0; if board[i][j] == 'X' && (i == 0 || board[i-1][j] != 'X') && (j == 0 || board[i][j-1] != 'X') { cnt++ }; return cnt"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting every X would report eight segments instead of four ships.
  anchor:
    technique: Count only ship noses
    performer: ness
    action: Ness pins the fourth ship nose without counting its other segments.
    apparatus: miniature harbour board with four wooden ships
    expression: Eight occupied squares represent only four ships because each straight hull has one first segment.
  witness: null
  data:
    representation: miniature harbour board with four wooden ships
    input_sample: board [XX..X / ....X / X.X.X / X....]
    worked_trace: Count noses at (0,0),(0,4),(2,0),(2,2); all other X cells continue a hull.
    solution_target: 4 ships
  visible_motion: Ness pins the fourth ship nose without counting its other segments.
  sensory_tells:
    - The brass bow pin taps into the fourth hull.
    - Water glaze glints between separated ships.
  texture_details:
    - brass spyglass scratches
    - faded map edge
    - wood hull grain
    - blue water glaze
    - wool sleeve seam
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
