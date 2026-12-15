# Find Path Between Cells — a physical invariant in the Matrices wing

The learner watches dex act in tabletop mouse maze with a red route thread, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-find-path-between-cells
  id: matrices-find-path-cells-depth-v3-2026-10-27
  source_room_id: prep-matrices-find-path-between-cells
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-find-path-cells-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(mn) visited and path
    friction_model: Mark visited open cells; append on entry, try four directions, and pop from the path when no route to destination remains.
  setting: tabletop mouse maze with a red route thread
  setting_line: tabletop mouse maze with a red route thread; small miner Badger digs beside the route and backs out of the chalk-X dead end
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How does the search discard a dead corridor while preserving the successful path?
    domain_question: How does the search discard a dead corridor while preserving the successful path?
    physical_evidence: The straight top corridor looks promising but ends at a wall; a route exists after backing out and descending the left edge.
    reveal: Find Path Between Cells — DFS path with backtracking
  depth_layout:
    foreground: Walls are (1,1),(1,2),(2,3),(3,0),(3,1); all other cells are open.
    midground: Dex guides the mouse from the dead-end top corridor to the open lower route.
    background: The straight top corridor looks promising but ends at a wall; a route exists after backing out and descending the left edge.
  code_stages:
    - zone: foreground
      code_mapping: "visited := make([][]bool, m); var path [][2]int"
      visible_proof: maze [[0,0,0,0],[0,1,1,0],[0,0,0,1],[1,1,0,0]], start(0,0), dest(3,3) → [(0,0),(1,0),(2,0),(2,1),(2,2),(3,2),(3,3)]. Walls are (1,1),(1,2),(2,3),(3,0),(3,1); all other cells are open.
      handoff: Right-first DFS explores top row and (1,3), backtracks, then follows left edge through row2 to cheese.
    - zone: midground
      code_mapping: "if i < 0 || j < 0 || i >= m || j >= n || mat[i][j] == 1 || visited[i][j] { return false }; path = append(path, [2]int{i, j}); visited[i][j] = true"
      visible_proof: The upper corridor reaches (1,3), where every continuation is blocked, visited, or off-grid.
      handoff: Mark visited open cells; append on entry, try four directions, and pop from the path when no route to destination remains.
    - zone: background
      code_mapping: "for _, d := range dirs { if dfs(i+d[0], j+d[1]) { return true } }; path = path[:len(path)-1]; return false"
      visible_proof: The red thread descends left, crosses row2, then turns down and right to (3,3).
      handoff: Right-first DFS explores top row and (1,3), backtracks, then follows left edge through row2 to cheese.
  causal_inference:
    visual_paradox: The straight top corridor looks promising but ends at a wall; a route exists after backing out and descending the left edge.
    constraint_question: How does the search discard a dead corridor while preserving the successful path?
    invariant_rule: Mark visited open cells; append on entry, try four directions, and pop from the path when no route to destination remains.
    code_mapping: "visited := make([][]bool, m); var path [][2]int; if i < 0 || j < 0 || i >= m || j >= n || mat[i][j] == 1 || visited[i][j] { return false }; path = append(path, [2]int{i, j}); visited[i][j] = true; for _, d := range dirs { if dfs(i+d[0], j+d[1]) { return true } }; path = path[:len(path)-1]; return false"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Without backtracking, the answer path would retain the failed top corridor.
  anchor:
    technique: DFS path with backtracking
    performer: dex
    action: Dex guides the mouse from the dead-end top corridor to the open lower route.
    apparatus: tabletop mouse maze with a red route thread
    expression: The straight top corridor looks promising but ends at a wall; a route exists after backing out and descending the left edge.
  witness: null
  data:
    representation: tabletop mouse maze with a red route thread
    input_sample: maze [[0,0,0,0],[0,1,1,0],[0,0,0,1],[1,1,0,0]], start(0,0), dest(3,3)
    worked_trace: Right-first DFS explores top row and (1,3), backtracks, then follows left edge through row2 to cheese.
    solution_target: "[(0,0),(1,0),(2,0),(2,1),(2,2),(3,2),(3,3)]"
  visible_motion: Dex guides the mouse from the dead-end top corridor to the open lower route.
  sensory_tells:
    - Chalk scratches through the failed corridor.
    - Red thread slides around a stone maze corner.
  texture_details:
    - cheese rind
    - red thread fuzz
    - chalk dust
    - wood wall grain
    - chipped stone tiles
  event_effects: []
  trap: Destiny peers from a small hatch beside the blocked cell; the path search returns false at a wall or an exhausted route before Dex tries another corridor.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
