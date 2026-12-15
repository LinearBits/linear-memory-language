# Shortest Distance from All Buildings — Gigabyte's three walks

One 3×5 tiled floor carries the published example. The small foreground
Gigabyte holds its exact map, the middle Gigabyte records three separate
four-directional walks, and the full-size Gigabyte pours the three route
lengths into the center empty tile's cup. The printed map is the data key;
the physical houses, obstacle, paths and cup are its room-scale model.

```yaml
room:
  problem: imp-0-07-shortest-distance-from-all-buildings
  id: shortest-distance-all-buildings-implementation-depth-v2
  source_room_id: imp-0-07-shortest-distance-from-all-buildings
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/shortest-distance-all-buildings-everyday-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(B*m*n), where B is the number of buildings
    space: O(m*n)
  setting: tiled-floor
  setting_line: >
    In the Graph Wing's stone neighborhood courtyard, three families
    seek a shared empty meeting lot. Tiny houses, one blocked lot,
    orthogonal walking lanes, and a collecting cup make the choice
    a daily commute problem rather than an abstract grid.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Gigabyte surveys the same three-row
      neighborhood as the reference grid. Three fixed homes face
      walkable empty lots, and one crate blocks a lot; no house
      or crate can become the families' meeting place.
    midground: >
      A taller, wider Gigabyte has placed a separate walking cord
      from each home to the central empty lot. Each follows only
      side-adjacent lanes around the blocked lot, retaining its
      own visited footprints and measured distance.
    background: >
      Full-size Gigabyte tips the last route's distance beads into
      the central lot's cup. Its three cords all arrive there,
      and its gathered beads are fewer than at any other
      reachable empty lot; no answer card is painted in the room.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          totalDist := make([][]int, m); reach := make([][]int, m);
          if grid[r][c] == 1 { buildings++ }
        visible_proof: >
          The 3-by-5 map, three miniature buildings and one obstacle fix
          the input and establish a separate accumulator for each empty lot.
        handoff: >
          Every building must start its own queue and visited board.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if grid[r][c] == 1 { vis := make([][]bool, m);
          q := [][2]int{{r,c}}; for len(q) > 0 {
          for _, d := range dirs { nr, nc := cur[0]+d[0], cur[1]+d[1];
          if nr >= 0 && nr < m && nc >= 0 && nc < n &&
          !vis[nr][nc] && grid[nr][nc] == 0 {
          vis[nr][nc] = true; totalDist[nr][nc] += dist;
          reach[nr][nc]++; q = append(q, [2]int{nr,nc}) } } } }
        visible_proof: >
          Three differently colored four-directional route cords arrive
          separately at (1,2), carrying distances 3, 3 and 1.
        handoff: >
          After every building's walk, compare totals only on empty lots
          with reach equal to the total number of buildings.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if grid[r][c] == 0 && reach[r][c] == buildings &&
          totalDist[r][c] < res { res = totalDist[r][c] };
          if res == 1<<30 { return -1 }; return res
        visible_proof: >
          The cup on empty tile (1,2) receives 3+3+1 beads and displays 7.
        handoff: >
          Return 7 for this published example; return -1 if no empty lot
          had been reached by all buildings.
  causal_inference:
    visual_paradox: >
      Three families remain at home, yet their independent walking
      trails fill one vacant lot's cup and reveal the least shared commute.
    constraint_question: >
      Why must the cup receive one distance from each house before its
      total can compete with another empty lot?
    invariant_rule: >
      Each building runs its own BFS through only empty cells. An empty
      cell's total is valid only when its reach count equals the number
      of buildings; then compare its accumulated distance with the best.
    code_mapping: >
      totalDist[nr][nc] += dist; reach[nr][nc]++;
      if grid[r][c] == 0 && reach[r][c] == buildings &&
      totalDist[r][c] < res { res = totalDist[r][c] }
    counterfactual:
      scenario: What if all houses launched one shared BFS wave?
      consequence: >
        The first house to reach a lot would hide the missing or longer
        routes from other houses, so the total distance and full-reach
        test would be invalid.
  anchor:
    technique: one breadth-first distance walk per building
    performer: gigabyte
    action: tip the last family's route beads into the shared empty lot's cup
    apparatus: one 3-by-5 grid, orthogonal route cords, reach and total cups
    expression: focused delight at 3+3+1 reaching 7
  witness: null
  data:
    representation: a 3-by-5 tiled board with 1 houses, 0 empty lots and one 2 crate
    input_sample: '[[1,0,2,0,1],[0,0,0,0,0],[0,0,1,0,0]]'
    solution_target: '7 at empty tile (1,2) from distances 3+3+1'
  visible_motion: full-size Gigabyte pours only the last family's route beads
  sensory_tells:
    - glass rings as the last green bead reaches the cup
    - three colored cords quiver independently over cool stone tiles
  event_effects:
    - event: the three independent BFS walks reach empty tile (1,2)
      evidence: its route lengths from the three houses are 3, 3 and 1
      effect: its total becomes 7 and its reach count becomes 3
  trap: "Destiny offers an empty lot blocked from one building; it cannot qualify. If no empty lot is reached by every building, return -1."
```

The room never treats a building or the obstacle as a candidate lot.
`reach == buildings` is required even though all empty lots happen to be
reachable in this particular example.
