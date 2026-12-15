# Word Search on Board — a physical invariant in the Matrices wing

The learner watches dex act in letterpress tray with a three-by-four letter board, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-word-search-on-board
  id: matrices-word-search-depth-v3-2026-10-27
  source_room_id: prep-matrices-word-search-on-board
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-word-search-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn·4^L)
    space: O(L)
    friction_model: DFS tries orthogonal neighbors, marks one tile visited while in
      the path, and restores it on backtrack.
  setting: letterpress tray with a three-by-four letter board
  setting_line: letterpress tray with a three-by-four letter board; small miner Badger backs out of the left S path and Buffer carries an E tile beside the successful SEED rail
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Dex test a path without letting it reuse a letter tile?
    domain_question: How can Dex test a path without letting it reuse a letter tile?
    physical_evidence: The first S is a dead end while the other S begins a valid
      SEED path on the same fixed tray.
    reveal: Word Search on Board — Backtrack without reusing a cell
  depth_layout:
    foreground: board [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word "SEED"
    midground: Dex threads the two bottom E tiles from the right-hand S and finishes at D.
    background: The first S is a dead end while the other S begins a valid SEED path
      on the same fixed tray.
  code_stages:
    - zone: foreground
      code_mapping: "m, n := len(board), len(board[0]); visited := make([][]bool, m)"
      visible_proof: board [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word "SEED" → true.
      handoff: The right-hand S at (1,3) can reach two bottom E tiles and D.
    - zone: midground
      code_mapping: "if idx == len(word) { return true }; if i < 0 || j < 0 || i >= m || j >= n || visited[i][j] || board[i][j] != word[idx] { return false }; visited[i][j] = true"
      visible_proof: The left S at (1,0) cannot finish; restart from S(1,3), then move
        down E(2,3), left E(2,2).
      handoff: DFS tries orthogonal neighbors, marks one tile visited while in the
        path, and restores it on backtrack.
    - zone: background
      code_mapping: "for _, d := range dirs { if dfs(i+d[0], j+d[1], idx+1) { return true } }; visited[i][j] = false; return false"
      visible_proof: From E(2,2), step left to D(2,1); the gold thread spells SEED
        with four distinct cells.
      handoff: The successful adjacent path is S(1,3)→E(2,3)→E(2,2)→D(2,1); S(1,0) is
        a dead end.
  causal_inference:
    visual_paradox: The first S is a dead end while the other S begins a valid SEED
      path on the same fixed tray.
    constraint_question: How can Dex test a path without letting it reuse a letter tile?
    invariant_rule: DFS tries orthogonal neighbors, marks one tile visited while in
      the path, and restores it on backtrack.
    code_mapping: "m, n := len(board), len(board[0]); visited := make([][]bool, m); if idx == len(word) { return true }; if i < 0 || j < 0 || i >= m || j >= n || visited[i][j] || board[i][j] != word[idx] { return false }; visited[i][j] = true; for _, d := range dirs { if dfs(i+d[0], j+d[1], idx+1) { return true } }; visited[i][j] = false; return false"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Allowing a cell to be reused could make a false word path out of
        too few letters.
  anchor:
    technique: Backtrack without reusing a cell
    performer: dex
    action: Dex threads the two bottom E tiles from the right-hand S and finishes at D.
    apparatus: letterpress tray with a three-by-four letter board
    expression: The first S is a dead end while the other S begins a valid SEED path
      on the same fixed tray.
  witness: null
  data:
    representation: letterpress tray with a three-by-four letter board
    input_sample: board [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word "SEED"
    worked_trace: The successful adjacent path is S(1,3)→E(2,3)→E(2,2)→D(2,1);
      S(1,0) is a dead end.
    solution_target: "true"
  visible_motion: Dex threads the two bottom E tiles from the right-hand S and finishes at D.
  sensory_tells:
    - Gold thread rasps over the raised tile edges.
    - The dead-end red thread curls loose beside the first S.
  texture_details:
    - ink fleck
    - frayed string tip
    - chipped wood edge
    - brass tweezer scratches
    - linen grain
  event_effects: []
  trap: Destiny peers from a small hatch beside the completed SEED thread; matching every letter ends the search with true.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
