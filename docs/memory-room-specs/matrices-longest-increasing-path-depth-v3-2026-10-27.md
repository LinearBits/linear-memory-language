# Longest Increasing Path — a physical invariant in the Matrices wing

The learner watches leo act in mountain terrace with nine numbered stone steps, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-longest-increasing-path
  id: matrices-longest-increasing-path-depth-v3-2026-10-27
  source_room_id: prep-matrices-longest-increasing-path
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-longest-increasing-path-depth-v7-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(mn)
    space: O(mn) memo
    friction_model: From each cell, visit only strictly greater orthogonal neighbors; memoize that cell's longest remaining climb and take the global maximum.
  setting: mountain terrace with nine numbered stone steps
  setting_line: mountain terrace with all nine numbered stone steps; small miner Badger digs one uphill branch below Leo's cached suffix shelf
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which adjacent move can extend a path, and how is a repeated suffix reused?
    domain_question: Which adjacent move can extend a path, and how is a repeated suffix reused?
    physical_evidence: Equal-height neighboring stones block movement, yet a four-cell ascent winds left and upward from the bottom row.
    reveal: Longest Increasing Path — Memoized strictly uphill DFS
  depth_layout:
    foreground: Terrace rows are9,9,4 / 6,6,8 / 2,1,1.
    midground: Leo tensions a gold rope on the four-stone climb1→2→6→9.
    background: Equal-height neighboring stones block movement, yet a four-cell ascent winds left and upward from the bottom row.
  code_stages:
    - zone: foreground
      code_mapping: "memo := make([][]int, m); dirs := [4][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}}"
      visible_proof: matrix [[9,9,4],[6,6,8],[2,1,1]] → 4. Terrace rows are9,9,4 / 6,6,8 / 2,1,1.
      handoff: The longest climb starts at bottom-middle1, moves left to2, up to6, up to9; memo grid [[1,1,2],[2,2,1],[3,4,2]].
    - zone: midground
      code_mapping: "if ni >= 0 && nj >= 0 && ni < m && nj < n && mat[ni][nj] > mat[i][j] { if v := dfs(ni, nj) + 1; v > best { best = v } }"
      visible_proof: From bottom-middle1, left2 is allowed; equal1 on its right is closed.
      handoff: From each cell, visit only strictly greater orthogonal neighbors; memoize that cell's longest remaining climb and take the global maximum.
    - zone: background
      code_mapping: "if memo[i][j] != 0 { return memo[i][j] }; memo[i][j] = best; return best"
      visible_proof: Suffix lengths from9,6,2,1 are1,2,3,4; global answer4.
      handoff: The longest climb starts at bottom-middle1, moves left to2, up to6, up to9; memo grid [[1,1,2],[2,2,1],[3,4,2]].
  causal_inference:
    visual_paradox: Equal-height neighboring stones block movement, yet a four-cell ascent winds left and upward from the bottom row.
    constraint_question: Which adjacent move can extend a path, and how is a repeated suffix reused?
    invariant_rule: From each cell, visit only strictly greater orthogonal neighbors; memoize that cell's longest remaining climb and take the global maximum.
    code_mapping: "memo := make([][]int, m); dirs := [4][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}}; if ni >= 0 && nj >= 0 && ni < m && nj < n && mat[ni][nj] > mat[i][j] { if v := dfs(ni, nj) + 1; v > best { best = v } }; if memo[i][j] != 0 { return memo[i][j] }; memo[i][j] = best; return best"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Allowing equal neighboring values would create invalid steps and possible cycles.
  anchor:
    technique: Memoized strictly uphill DFS
    performer: leo
    action: Leo tensions a gold rope on the four-stone climb1→2→6→9.
    apparatus: mountain terrace with nine numbered stone steps
    expression: Equal-height neighboring stones block movement, yet a four-cell ascent winds left and upward from the bottom row.
  witness: null
  data:
    representation: mountain terrace with nine numbered stone steps
    input_sample: matrix [[9,9,4],[6,6,8],[2,1,1]]
    worked_trace: The longest climb starts at bottom-middle1, moves left to2, up to6, up to9; memo grid [[1,1,2],[2,2,1],[3,4,2]].
    solution_target: "4"
  visible_motion: Leo tensions a gold rope on the four-stone climb1→2→6→9.
  sensory_tells:
    - The gold rope pulls taut across four stones.
    - A tiny equal-height gate clicks shut.
  texture_details:
    - stone grit
    - moss seams
    - rope fibers
    - brass marker scratches
    - coat weave
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
