# Shortest Path in Binary Matrix — count the diagonal as one cell

The published 3×3 grid becomes a partitioned canal bridge. Three graduated
echoes of canonical Gigabyte check the endpoints, stamp eight-direction
neighbors when queued, and raise the fourth cell bead at GOAL. The copper
diagonal bridge bypasses the blocked corner without stepping on a wall.

```yaml
room:
  problem: imp-12-shortest-path-in-binary-matrix
  id: shortest-path-binary-matrix-implementation-depth-v2
  source_room_id: imp-12-shortest-path-in-binary-matrix
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/shortest-path-binary-matrix-everyday-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n^2)
    space: O(n^2)
  setting: partition-maze
  setting_line: >
    A flooded courtyard has one tiled footpath from an open garden
    gate to another. Raised stone walls block several tiles, while
    a narrow diagonal stepping link joins two open stones across
    their corner; an eight-spoke compass marks possible neighbor moves.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Gigabyte checks both garden gates
      before stepping onto the published tiled layout. Neither
      gate is blocked. A footprint on the first open stone
      marks it visited as the footpath search begins.
    midground: >
      A taller, wider Gigabyte stands still beside the compass.
      From the open upper path, a diagonal link reaches another
      open stone despite the raised wall at their shared corner.
      A single footprint there shows it was stamped when queued.
    background: >
      Full-size Gigabyte alone lifts the last pebble of a continuous
      four-stone trail at the far gate. The trail visibly includes
      the starting stone as well as the diagonal link; it ends
      without touching any blocked stone or displaying a label.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          if grid[0][0] != 0 || grid[n-1][n-1] != 0 { return -1 };
          q := [][2]int{{0,0}}; grid[0][0] = 1; steps := 1
        visible_proof: >
          Both endpoint stones are open, START enters the FIFO queue
          with bead one, and a visited footprint marks the start cell.
        handoff: >
          Examine all eight directions around each dequeued open cell.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          dirs := [8][2]int{{-1,-1},{-1,0},{-1,1},{0,-1},
          {0,1},{1,-1},{1,0},{1,1}};
          if nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0 {
          grid[nr][nc] = 1; q = append(q,[2]int{nr,nc}) }
        visible_proof: >
          The diagonal bridge joins (0,1) to (1,2) without touching
          the blocked (1,1), and the next queue entry is stamped once.
        handoff: >
          Complete each BFS layer, then increment the count of cells.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if r == n-1 && c == n-1 { return steps };
          steps++
        visible_proof: >
          The far gate is first dequeued after the fourth open stone
          in the trail. The starting stone is visibly counted even
          though only three moves connect the two gates.
        handoff: >
          Return 4 for this grid; return -1 if an endpoint is blocked
          or the queue drains without reaching GOAL.
  causal_inference:
    visual_paradox: >
      A footpath legally crosses a blocked corner by joining two
      open stones diagonally, and its pebble trail counts both gates.
    constraint_question: >
      Why may the path cross that corner and why does the answer count
      four rather than three?
    invariant_rule: >
      BFS explores all eight open neighbors and stamps each when queued.
      START begins at length one, so the first dequeued GOAL yields the
      fewest open cells on a legal path, including both endpoints.
    code_mapping: >
      dirs := [8][2]int{{-1,-1},{-1,0},{-1,1},{0,-1},
      {0,1},{1,-1},{1,0},{1,1}};
      grid[nr][nc] = 1; q = append(q,[2]int{nr,nc});
      if r == n-1 && c == n-1 { return steps }
    counterfactual:
      scenario: What if Gigabyte used only four cardinal directions?
      consequence: >
        The diagonal (0,1)→(1,2) would be unavailable, making the
        open top-row detour five cells instead of the correct four.
  anchor:
    technique: eight-direction breadth-first search over open grid cells
    performer: gigabyte
    action: lift the final trail pebble at the far garden gate
    apparatus: three-by-three wall grid, eight-spoke compass, copper bridge
    expression: relieved grin at the four-cell route around the dark walls
  witness: null
  data:
    representation: 3-by-3 stone grid with open 0 and raised dark 1 walls
    input_sample: '[[0,0,0],[1,1,0],[1,1,0]]'
    solution_target: '4 cells: (0,0)→(0,1)→(1,2)→(2,2)'
  visible_motion: full-size Gigabyte lifts only the final trail pebble at the far gate
  sensory_tells:
    - the copper diagonal bridge cord quivers over canal water
    - damp footprints darken the four open stones of the chosen trail
  event_effects:
    - event: open cell (1,2) is found diagonally from (0,1)
      evidence: both cells are zero in the published grid and diagonals are allowed
      effect: (1,2) is stamped visited and queued at path length three
  trap: "Destiny points to a blocked endpoint. If START or GOAL is blocked, return -1 before BFS; otherwise the first goal dequeue returns the four-cell path length."
```

The physical goal count includes the start cell. The gray walls block
entry but do not forbid the legal diagonal adjacency around their corner.
