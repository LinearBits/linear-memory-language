# Word Search — a physical invariant

Word Search uses Badger as the scene owner. Badger spells ABCCED by stepping to adjacent tiles but each tile recovers its original letter after his path retreats.

```yaml
room:
  problem: "imp-44-word-search"
  id: "backtracking-word-search-depth-v3-2026-10-27"
  source_room_id: "imp-44-word-search"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-word-search-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(mn·3^L)"
    space: "O(L) recursion"
    friction_model: "Prune a mismatched or out-of-bounds cell; mark a matched cell temporarily, search four orthogonal neighbors, restore the cell on return."
  setting: "catacomb-maze-letter-floor-grid"
  setting_line: "a catacomb mosaic floor with a 3×4 letter grid, a glowing ABCCED breadcrumb route, a temporary visited cap, and a restore brush"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "loose grout grit between mosaic tiles"
    - "chalk route dust"
    - "worn letter glaze"
    - "tiny brass visited caps"
    - "damp limestone seams"
  learner_inference:
    problem_name_question: "How can Badger prevent reuse of one board cell while still letting another start try it later?"
    domain_question: "How can Badger prevent reuse of one board cell while still letting another start try it later?"
    physical_evidence: "a catacomb mosaic floor with a 3×4 letter grid, a glowing ABCCED breadcrumb route, a temporary visited cap, and a restore brush"
    reveal: "Word Search — Grid DFS"
  depth_layout:
    foreground: "Badger sees the full 3×4 letter mosaic and the target word ABCCED."
    midground: "He walks only matching orthogonal neighbors, temporarily capping visited cells."
    background: "The completed path glows while all board letters are restored."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "m,n:=len(board),len(board[0]); for r:=0;r<m;r++ { for c:=0;c<n;c++ { if btWordSearch(board,word,m,n,r,c,0) { return true } } }"
        visible_proof: "Badger surveys the 3×4 mosaic before choosing a starting A."
        handoff: "The sample board has rows ABCE, SFCS, ADEE and target ABCCED."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if idx==len(word) { return true }; if r<0||r>=m||c<0||c>=n||board[r][c]!=word[idx] { return false }; tmp:=board[r][c]; board[r][c]='#'; found:=btWordSearch(board,word,m,n,r+1,c,idx+1)||btWordSearch(board,word,m,n,r-1,c,idx+1)||btWordSearch(board,word,m,n,r,c+1,idx+1)||btWordSearch(board,word,m,n,r,c-1,idx+1); board[r][c]=tmp; return found"
        visible_proof: "Badger caps the current letter while following a matching adjacent tile."
        handoff: "Only horizontal or vertical neighbors are legal; restore the tile even after a successful branch."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return false"
        visible_proof: "The far route spells ABCCED while every mosaic letter is visible again."
        handoff: "ABCCED returns true; ABCB on the same board returns false."
  causal_inference:
    visual_paradox: "Badger spells ABCCED by stepping to adjacent tiles but each tile recovers its original letter after his path retreats"
    constraint_question: "How can Badger prevent reuse of one board cell while still letting another start try it later?"
    invariant_rule: "Prune a mismatched or out-of-bounds cell; mark a matched cell temporarily, search four orthogonal neighbors, restore the cell on return."
    code_mapping: "if idx==len(word) { return true }; if r<0||r>=m||c<0||c>=n||board[r][c]!=word[idx] { return false }; tmp:=board[r][c]; board[r][c]='#'; found:=btWordSearch(board,word,m,n,r+1,c,idx+1)||btWordSearch(board,word,m,n,r-1,c,idx+1)||btWordSearch(board,word,m,n,r,c+1,idx+1)||btWordSearch(board,word,m,n,r,c-1,idx+1); board[r][c]=tmp; return found"
    counterfactual:
      scenario: "What if Badger left a tile permanently marked after a failed path?"
      consequence: "Another valid starting route could be blocked even though the original board should remain available."
  anchor:
    technique: "in-place four-direction grid DFS with restoration"
    performer: "badger"
    action: "Badger caps one matched tile with a temporary visited marker, explores neighbors, and lifts it again."
    apparatus: "a catacomb mosaic floor with a 3×4 letter grid, a glowing ABCCED breadcrumb route, a temporary visited cap, and a restore brush"
    expression: "Badger spells ABCCED by stepping to adjacent tiles but each tile recovers its original letter after his path retreats"
  witness:
    performer: "buffer"
    reaction: "Buffer watches Badger cap the visited tile, then sees its letter restored on backtrack."
    target_of_gaze: "the temporarily covered mosaic tile on the ABCCED path"
  data:
    representation: "Each floor tile is one board cell; the word is spelled by horizontal or vertical steps without revisiting a tile."
    input_sample: "board=[[A,B,C,E],[S,F,C,S],[A,D,E,E]], word=\"ABCCED\""
    solution_target: "true"
  visible_motion: "Only the middle Badger echo performs the active step: Badger caps one matched tile with a temporary visited marker, explores neighbors, and lifts it again. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A temporary cap lands with a small click on the active tile."
    - "The restoration brush leaves a faint dust swipe as the original letter returns."
  event_effects:
    - event: "Return found or exhausted"
      evidence: "The far route spells ABCCED while every mosaic letter is visible again."
      effect: "Return true once one complete adjacent path is found; otherwise false."
  trap: "Destiny tries to reuse a capped tile on ABCCED; mismatch or revisiting a temporarily marked cell returns false, while reaching the final D returns true before restoring the board."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
