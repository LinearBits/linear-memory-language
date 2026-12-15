# Shortest Path with Obstacle Elimination — two states on one tile

The published 5×3 grid is carved into a stone canal bridge. Three graduated
echoes of canonical Gigabyte start the BFS, preserve both arrivals at the same
tile with different charge counts, and spend the last charge on the final wall.
The exit plaque records the first reachable BFS layer: six moves.

```yaml
room:
  problem: imp-11-shortest-path-in-a-grid-with-obstacles-eliminati
  id: shortest-path-obstacle-elimination-implementation-depth-v2
  source_room_id: imp-11-shortest-path-in-a-grid-with-obstacles-eliminati
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/shortest-path-obstacle-elimination-everyday-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n*k)
    space: O(m*n*k)
  setting: partition-maze
  setting_line: >
    An overgrown courtyard forms a rescue route from a front gate
    to a rear exit. Brick barriers close several side-adjacent lanes.
    A single copper rescue key can open one barrier, and two pockets
    at the same landing distinguish an intact key from a spent one.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Gigabyte starts at the front courtyard
      gate with the unspent copper rescue key. The published layout
      remains one stone maze: ordinary lanes are open, while the
      red brick sections can be opened only by spending the key.
    midground: >
      A taller, wider Gigabyte stands still at the shared landing.
      One prior route reached it through an early broken barrier
      and carries a spent key; the equally short route along the
      right edge still carries its intact key. Both arrivals have
      their own pocket instead of sharing one visited mark.
    background: >
      Full-size Gigabyte alone turns the surviving key in the last
      brick barrier along the right-edge route. Its lock cracks
      open toward the rear exit. The spent-key route cannot do
      this, and the saved footprints show the first valid arrival.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          q := [][3]int{{0, 0, k}}; vis[0][0][k] = true;
          dirs := [4][2]int{{0,1},{0,-1},{1,0},{-1,0}}
        visible_proof: >
          The small Gigabyte's triple-state queue starts at (0,0,1),
          with one removable copper charge and four orthogonal exits.
        handoff: >
          Expand the queue one complete BFS layer at a time.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          nextRem := rem - grid[nr][nc];
          if nextRem < 0 || vis[nr][nc][nextRem] { continue };
          vis[nr][nc][nextRem] = true;
          q = append(q, [3]int{nr,nc,nextRem})
        visible_proof: >
          Separate drawers retain (2,2,0) and (2,2,1); the latter still
          has the one charge needed to pass the far obstacle.
        handoff: >
          The one-charge state reaches (3,2) and spends the charge there.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          steps++; sz := len(q);
          if nr == m-1 && nc == n-1 { return steps }
        visible_proof: >
          Opening the far barrier consumes the only key; the first
          valid BFS wave then reaches the rear exit in six moves.
        handoff: >
          Return 6 for this example, or -1 if the queue drains before
          any valid state reaches the exit.
  causal_inference:
    visual_paradox: >
      The same courtyard landing has two arrival pockets, but only
      the arrival with an unspent rescue key can open the last barrier.
    constraint_question: >
      Why can the later arrival at the same cell remain in the queue?
    invariant_rule: >
      BFS state includes position and remaining eliminations. Entering
      an obstacle spends one elimination. Visit each distinct triple once;
      the first BFS layer to reach the goal is the shortest valid path.
    code_mapping: >
      nextRem := rem - grid[nr][nc];
      if nextRem < 0 || vis[nr][nc][nextRem] { continue };
      vis[nr][nc][nextRem] = true;
      q = append(q, [3]int{nr,nc,nextRem})
    counterfactual:
      scenario: What if visited were keyed only by row and column?
      consequence: >
        The zero-charge arrival could mark (2,2) first and discard the
        equally short one-charge arrival, losing the valid six-move route.
  anchor:
    technique: breadth-first search over position and remaining eliminations
    performer: gigabyte
    action: turn the preserved rescue key in the last brick barrier
    apparatus: five-by-three bridge, triple-state queue, two charge drawers
    expression: relief as the saved key opens the route to the rear exit
  witness: null
  data:
    representation: 5-by-3 stone grid with red brick for every 1
    input_sample: 'grid=[[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k=1'
    solution_target: '6 moves through (3,2) using one elimination'
  visible_motion: full-size Gigabyte turns only the last barrier's key
  sensory_tells:
    - brick dust puffs from the single cracking far lock
    - green path cord vibrates along the right edge above canal water
  event_effects:
    - event: the route enters obstacle (3,2) with one charge remaining
      evidence: the published six-move route traverses (3,2) before (4,2)
      effect: the brick breaks and the state continues as (3,2,0)
  trap: "Destiny tempts another walk after the first BFS arrival at the goal. Return that layer count immediately; if all reachable position-and-charge states fail, return -1."
```

The two (2,2) arrivals are distinct states, even at the same BFS distance.
The early shortcut in the published Go solution applies only when the obstacle
budget guarantees a Manhattan-length path; this example still uses the full
stateful search.
