# N-Queens — a physical invariant

N-Queens uses Badger as the scene owner. four queens occupy four rows without sharing a column or diagonal, and the first successful row-by-row placement is already lexicographically smallest.

```yaml
room:
  problem: "n-queens"
  id: "backtracking-n-queens-depth-v3-2026-10-27"
  source_room_id: "n-queens"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-n-queens-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(n!) worst case"
    space: "O(n) auxiliary"
    friction_model: "Place one queen per row, scan earlier queens for shared columns and diagonals, undo failed choices; the first complete DFS path is lexicographically smallest."
  setting: "catacomb-maze-four-by-four-queen-board"
  setting_line: "a catacomb chessboard vault with a 4×4 stone board, four carved queens, column and diagonal laser-string guards, and a first-solution seal"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "chipped corners on marble squares"
    - "frayed diagonal guard strings"
    - "brass queen bases"
    - "chalk row labels"
    - "cold limestone dust under the board"
  learner_inference:
    problem_name_question: "Why can Badger stop at the first full board while still returning the smallest column sequence?"
    domain_question: "Why can Badger stop at the first full board while still returning the smallest column sequence?"
    physical_evidence: "a catacomb chessboard vault with a 4×4 stone board, four carved queens, column and diagonal laser-string guards, and a first-solution seal"
    reveal: "N-Queens — DFS and Backtracking"
  depth_layout:
    foreground: "Badger prepares the empty 4×4 board and compares each new square with earlier queens' attack lines."
    midground: "He tries a column in each row and lifts a queen after a failed deeper row."
    background: "The first safe board shows row columns 1,3,0,2 and a success seal."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "queens:=make([]int,n); for i:=range queens { queens[i]=-1 }; safe:=func(row,col int)bool { for r:=0;r<row;r++ { c:=queens[r]; if c==col||abs(c-col)==abs(r-row) { return false } }; return true }; var place func(row int)bool"
        visible_proof: "Badger sets four queen pieces beside the empty guarded board."
        handoff: "For n=4, the first row begins with column zero, then advances left to right."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "place=func(row int)bool { if row==n { return true }; for col:=0;col<n;col++ { if safe(row,col) { queens[row]=col; if place(row+1) { return true }; queens[row]=-1 } }; return false }"
        visible_proof: "Badger rejects a crossed square and moves a queen to the next free column."
        handoff: "For every earlier row r, reject a shared column or abs(c-col)==abs(r-row)."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if place(0) { return queens,true }; return nil,false"
        visible_proof: "Four safe queens stand at row columns 1,3,0,2 beneath a success seal."
        handoff: "For n=4, return columns [1,3,0,2] and true; n=2 or n=3 returns null and false."
  causal_inference:
    visual_paradox: "four queens occupy four rows without sharing a column or diagonal, and the first successful row-by-row placement is already lexicographically smallest"
    constraint_question: "Why can Badger stop at the first full board while still returning the smallest column sequence?"
    invariant_rule: "Place one queen per row, try columns left to right, scan earlier queens for column or diagonal conflicts, and undo failed choices; the first complete DFS path is lexicographically smallest."
    code_mapping: "place=func(row int)bool { if row==n { return true }; for col:=0;col<n;col++ { if safe(row,col) { queens[row]=col; if place(row+1) { return true }; queens[row]=-1 } }; return false }"
    counterfactual:
      scenario: "What if Badger tried columns from right to left?"
      consequence: "The first full board could be a larger column sequence and fail the smallest-placement contract."
  anchor:
    technique: "row-by-row DFS scanning earlier queens for column and diagonal conflicts"
    performer: "badger"
    action: "Badger places a queen, checks crossing strings, and removes it when a later row fails."
    apparatus: "a catacomb chessboard vault with a 4×4 stone board, four carved queens, column and diagonal laser-string guards, and a first-solution seal"
    expression: "four queens occupy four rows without sharing a column or diagonal, and the first successful row-by-row placement is already lexicographically smallest"
  witness: null
  data:
    representation: "One carved queen is placed per row; taut strings show columns and diagonals checked against all earlier queens."
    input_sample: "n=4"
    solution_target: "[[1,3,0,2],true]"
  visible_motion: "Only the middle Badger echo performs the active step: Badger places a queen, checks crossing strings, and removes it when a later row fails. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A diagonal guard string hums when a threatened square is rejected."
    - "The first-solution seal taps onto the safe four-queen board."
  event_effects:
    - event: "Seal the first full board"
      evidence: "Four safe queens stand at row columns 1,3,0,2 beneath a success seal."
      effect: "Ascending-column DFS makes the first full placement lexicographically smallest."
  trap: "Destiny urges Badger to keep a queen on a conflicted diagonal; the collision forces that branch to return false and undo the placement."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
