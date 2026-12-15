# Swim in Rising Water — Ness raises the tide only when needed

The published 2×2 grid is a four-stone canal lock. Three graduated echoes of
canonical Ness seed the elevation heap, choose the lower frontier first, then
extract the goal buoy as the highest required waterline reaches three.

```yaml
room:
  problem: imp-5-swim-in-rising-water
  id: swim-rising-water-implementation-depth-v2
  source_room_id: imp-5-swim-in-rising-water
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/swim-rising-water-everyday-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n^2*log n)
    space: O(n^2)
  setting: flooded-stone-room
  setting_line: >
    During a rising canal flood, Ness must cross from one stone
    landing to a rescue buoy on another. Four stepping stones sit
    at visibly different heights; a brass lowest-frontier rack and
    a mechanically linked tide gauge govern when each becomes swimmable.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Ness stands on the lowest entry stone
      facing the far rescue buoy. Two neighboring stones rise to
      different heights; a footprint marks the entry stone visited.
      A single cord marks one valid crossing without claiming that
      the route is unique.
    midground: >
      A taller, wider Ness stands still by the frontier rack.
      The lower reachable stone's buoy sits above the higher
      one's, so it must be lifted first. The far buoy may enter
      the rack before every lower frontier stone has left it;
      each new stone keeps a visited footprint when queued.
    background: >
      Full-size Ness alone lifts the far rescue buoy from the rack.
      Its linked tide gauge rises only to the highest stone needed
      so far; the far landing finally meets the waterline. No
      numeral or answer tablet carries the meaning of the scene.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          h := &minHeap{{grid[0][0],0,0}};
          vis[0][0] = true;
          dirs := [4][2]int{{0,1},{0,-1},{1,0},{-1,0}}
        visible_proof: >
          Four numbered stones match the exact published grid, and Ness
          starts the heap at elevation 0 before exploring neighbors.
        handoff: >
          Pop the lowest frontier elevation, then queue unseen neighbors.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          cur := heap.Pop(h).([3]int);
          if nr >= 0 && nr < n && nc >= 0 && nc < n && !vis[nr][nc] {
          vis[nr][nc] = true;
          heap.Push(h, [3]int{grid[nr][nc],nr,nc}) }
        visible_proof: >
          The rack orders frontier buoys 1 before 2; after 1 enqueues
          goal 3, the lower 2 still leaves the heap before 3.
        handoff: >
          Keep the greatest elevation popped and stop only when GOAL
          itself is popped.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if cur[0] > res { res = cur[0] };
          if cur[1] == n-1 && cur[2] == n-1 { return res }
        visible_proof: >
          The goal buoy 3 raises the linked gauge to 3. Earlier pops
          0, 1 and 2 cannot raise it higher.
        handoff: >
          Return 3 for the published grid, the minimum waterline that
          lets the goal join the reached region.
  causal_inference:
    visual_paradox: >
      The waterline stays below the high rescue landing until the
      lowest-frontier process finally lifts that landing's buoy.
    constraint_question: >
      Why is the answer the gauge's highest level when the goal is popped,
      rather than the sum of elevations or the first discovery of GOAL?
    invariant_rule: >
      A min-heap offers the lowest elevation frontier cell next. The
      running maximum of popped elevations is the water level needed for
      every settled cell. Return that maximum when GOAL is popped.
    code_mapping: >
      cur := heap.Pop(h).([3]int);
      if cur[0] > res { res = cur[0] };
      if cur[1] == n-1 && cur[2] == n-1 { return res }
    counterfactual:
      scenario: What if Ness returned when GOAL 3 was merely pushed from tile 1?
      consequence: >
        The gauge could still show level 1 even though GOAL requires
        water level 3; the goal must be popped after updating the maximum.
  anchor:
    technique: minimax Dijkstra traversal with an elevation min-heap
    performer: ness
    action: lift the far rescue buoy so its linked tide gauge reaches the required stone
    apparatus: four stone elevations, brass min-heap rack, copper tide gauge
    expression: focused relief as the goal stone finally becomes swimmable
  witness: null
  data:
    representation: four stone cells with distinct engraved elevations
    input_sample: '[[0,2],[1,3]]'
    solution_target: '3'
  visible_motion: full-size Ness lifts only the far rescue buoy and its linked gauge
  sensory_tells:
    - the gauge pointer quivers as the brass buoy is lifted
    - a water ripple spreads against the newly submerged goal stone
  event_effects:
    - event: GOAL elevation 3 is extracted from the min-heap
      evidence: every route to the published goal includes tile 3
      effect: the running maximum becomes 3 and the algorithm returns 3
  trap:
    wrong_approach: 'Continue exploring after the popped goal has fixed the minimum waterline.'
    manifestation: 'Destiny peeks from the left trap door beside a stopped 3 token; the goal-pop guard returns the running maximum 3.'
```

The plate stages the heap order 0, 1, 2, 3 as frozen evidence across depth.
The goal is popped at elevation 3; entering it into the heap earlier does not
end the algorithm.
