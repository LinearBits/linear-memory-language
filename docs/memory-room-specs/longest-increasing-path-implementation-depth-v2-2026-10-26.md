# Longest Increasing Path in a Matrix — cache the uphill suffix

One canonical Leo with a head more than three times his tiny body traces the
worked 1→2→6→9 path, files a final increasing-suffix length at each tile,
then stamps the best length after checking every start.

```yaml
room:
  problem: prep-matrices-longest-increasing-path-in-a-matrix
  id: longest-increasing-path-implementation-depth-v2
  source_room_id: prep-matrices-longest-increasing-path-in-a-matrix
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/longest-increasing-path-implementation-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n)
    space: O(m*n)
  setting: subterranean-stone-vaults
  setting_line: >
    In a damp stone archive nursery, a tiled climbing garden rises beside a
    wall of wooden pigeonholes. The terrain and the saved-route shelf are
    separate objects within one walkable vault. Small miner Badger follows one
    deep branch along the six-pedestal route before returning to the shelf.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - red route-rope fibers and hand-tied knots
    - tiny limestone chips beside Badger's shovel
    - ivy leaves and white flowers on stone risers
    - warm lantern soot on the archive wall
    - scuffed wood grain on the saved-cord shelf
  depth_layout:
    foreground: >
      On one six-pedestal garden, Leo starts at the front-right
      lowest stone. The front-middle stone is higher, the front-left higher
      again, and the rear-left is a summit. Its rear-middle twin has a
      level, closed gate. All six pedestal bases share one floor, so their
      heights embody the worked sample without painted numerals.
    midground: >
      At the middle station, Leo finds a two-knot route cord filed
      for the front-left stone after its higher neighbor returned. A
      gold-leaf token from that stone identifies the saved suffix at the shelf;
      a later approach reads the cord without walking it again.
    background: >
      At the right edge of the garden, the same Leo draws the longest finished
      cord taut. Its knots mark the climb from the low front stone
      through the left terrace to the rear summit. Other cords remain
      shorter; there is no result sign on the wall.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          dirs := [4][2]int{{0,1},{0,-1},{1,0},{-1,0}};
          if matrix[nr][nc] > matrix[r][c] { dfs(nr,nc) }
        visible_proof: >
          The neighboring garden stones form one continuously rising climb
          while equal-height gates stay closed.
        handoff: >
          A neighbor is eligible only if it is in bounds,
          orthogonally adjacent, and strictly larger.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if memo[r][c]>0 { return memo[r][c] };
          mx=max(mx,1+dfs(nr,nc));
          memo[r][c]=mx; return mx
        visible_proof: >
          A gold-leaf token from the front-left stone identifies its filed
          two-knot cord is read again instead of walking that suffix twice.
        handoff: >
          Cache the answer after all larger neighbors return;
          later callers reuse it without another walk.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for i:=0;i<m;i++ { for j:=0;j<n;j++ {
          res=max(res,dfs(i,j)) } }; return res
        visible_proof: >
          The far rack holds the longest knotted climb, from the low near
          stone to the rear summit, with no written result.
        handoff: >
          Check every possible starting cell, taking the
          maximum among their memoized increasing suffixes.
  causal_inference:
    visual_paradox: >
      A visitor approaches a climbing stone from a new direction, but its
      sealed pigeonhole already knows the longest walk that can start there.
      The equal-height gate refuses passage.
    constraint_question: >
      Why can Leo keep one fixed answer per cell, and why
      do equal adjacent values have to stay behind gates?
    invariant_rule: >
      Every allowed edge goes to a strictly larger value,
      so the implied graph has no cycle. dfs(r,c) is one plus
      the best eligible neighbor suffix, or one at a peak.
      Once stored, that starting-cell answer never changes.
    code_mapping: >
      if memo[r][c]>0 { return memo[r][c] };
      if matrix[nr][nc]>matrix[r][c] {
      mx=max(mx,1+dfs(nr,nc)) };
      memo[r][c]=mx; return mx
    counterfactual:
      scenario: What if Leo walked to an equal-valued neighbor?
      consequence: >
        Two equal adjacent tiles could call each other before
        either cached result was written. The strict-uphill
        DAG guarantee would disappear and DFS could recurse
        indefinitely.
  anchor:
    technique: four-direction strictly increasing DFS with memoized suffix lengths
    performer: leo
    action: >
      draw the longest filed route cord taut after checking every starting
      stone
    apparatus: >
      stepped garden tiles, closed equal-height gates, route cords, memo
      pigeonholes
    expression: relieved certainty that a filed answer ends repeated work
  witness: null
  data:
    representation: >
      physical stepping-stone elevations and knotted saved-route cords;
      exact tile values remain in the worked trace
    input_sample: '9 9 4 / 6 2 1'
    solution_target: '1→2→6→9, longest length 4'
  visible_motion: >
    only Leo pulls the longest route cord taut; the other gates stay still
  sensory_tells:
    - the taut route cord trembles with visible vibration where Leo pulls it
    - a pale puff of limestone dust clings to the closed equal-height gate
  event_effects:
    - event: DFS moves from front-right 1 to front-middle 2
      evidence: 2 is an orthogonal neighbor and is strictly larger than 1
      effect: the lit route can continue through 6 then 9 for length 4
    - event: a cached suffix for 6 is consulted again
      evidence: its only highlighted continuation reaches 9
      effect: the ledger returns length 2 without repeating that suffix walk
  trap: null
```

The ledger numbers are computed path lengths. The six matrix
values remain fixed throughout the walk.
