# Robot Room Cleaner — Badger returns with the same heading

The published 3×3 room has one center wall and eight reachable tiles.
Three graduated echoes of canonical Badger start from (1,0), sweep
the open ring, and make the physical backtrack restore the pose that
the caller expects after every recursive branch.

```yaml
room:
  problem: imp-13-robot-room-cleaner
  id: robot-room-cleaner-implementation-depth-v2
  source_room_id: imp-13-robot-room-cleaner
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/robot-room-cleaner-implementation-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(cells)
    space: O(cells)
  setting: catacomb-apartment-maze
  setting_line: >
    A small apartment floor has been built inside the Backtracking Wing's
    catacomb alcove. Parquet rooms and one solid central partition hold real
    household dust, a wheeled blind scrubber, a relative compass and one
    brass return-pose mechanism.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Badger starts the blind scrubber on a dusty open floor tile
      beside the central partition, facing a fixed compass direction. He can
      test a move, turn and clean, but cannot see a floor plan; the exact
      open-and-wall sample is retained only in data.
    midground: >
      Taller Badger has already traced a path around the partition. Swept
      tiles and a single visited thread show where the scrubber has been;
      the closed center wall stays dusty and no open tile is cleaned twice.
    background: >
      Full-size Badger operates the return-pose gear after a side room has
      been cleaned. Two half-turns aim the scrubber back through the
      doorway, a single move restores the parent tile, and two more
      half-turns restore its original facing. All reachable floor tiles are
      swept; no count sign appears.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          dirs := [4][2]int{{-1,0},{0,1},{1,0},{0,-1}};
          vis := map[[2]int]bool{};
          btCleanRoom(robot,dirs,vis,0,0,0)
        visible_proof: >
          The blind scrubber begins on an open parquet tile; the solid
          center partition cannot be crossed or cleaned.
        handoff: >
          Track the robot's own offsets from START because the robot
          interface exposes no absolute room map.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          vis[[2]int{r,c}] = true; robot.Clean();
          for i := 0; i < 4; i++ {
          nd := (d+i)%4;
          nr,nc := r+dirs[nd][0],c+dirs[nd][1];
          if !vis[[2]int{nr,nc}] && robot.Move() {
          btCleanRoom(robot,dirs,vis,nr,nc,nd);
          robot.TurnRight(); robot.TurnRight(); robot.Move();
          robot.TurnRight(); robot.TurnRight() };
          robot.TurnRight() }
        visible_proof: >
          A swept route around the partition marks each reached open tile
          once, while the closed center stays dusty.
        handoff: >
          Clean on first visit, try four relative headings and
          recurse only when movement succeeds into an unseen offset.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          robot.TurnRight(); robot.TurnRight(); robot.Move();
          robot.TurnRight(); robot.TurnRight()
        visible_proof: >
          The return gear restores both the caller tile and heading after a
          child room; every reachable tile is swept.
        handoff: >
          Restore both position and direction after each recursive
          branch before trying the next heading.
  causal_inference:
    visual_paradox: >
      A blind house cleaner can leave a side room, return to the exact
      parent tile and facing, and continue cleaning unseen rooms without
      sweeping the same tile twice.
    constraint_question: >
      How can Badger know where to walk next when the robot only
      offers move, turn and clean controls, and why are four
      right turns needed around the backward step?
    invariant_rule: >
      At DFS entry, relative offset (r,c) and heading d describe
      the robot's real pose. Before returning to the caller, the
      two half-turns and backward move restore that same pose;
      visited offsets record each cleaned reachable cell once.
    code_mapping: >
      if !vis[[2]int{nr,nc}] && robot.Move() {
      btCleanRoom(robot,dirs,vis,nr,nc,nd);
      robot.TurnRight(); robot.TurnRight(); robot.Move();
      robot.TurnRight(); robot.TurnRight() }
    counterfactual:
      scenario: What if Badger omitted the final two right turns after stepping back?
      consequence: >
        He would return to the parent cell facing backward, so the
        parent's next relative heading would point along the wrong
        corridor and could leave reachable cells uncleaned.
  anchor:
    technique: depth-first search with relative offsets and pose-restoring backtracking
    performer: badger
    action: >
      operate the linked return-pose gear after the scrubber finishes a
      child room
    apparatus: >
      dusty parquet apartment, central wall, blind wheeled scrubber, visited
      thread, pose-return gear
    expression: focused relief that the route home preserves his original heading
  witness: null
  data:
    representation: >
      reachable dusty floor tiles and one blocked center tile; exact grid
      and relative offsets stay in data
    input_sample: 'room=[[1,1,1],[1,0,1],[1,1,1]], start=[1,0]'
    solution_target: 'eight reachable open cells cleaned exactly once'
  visible_motion: full-size Badger works only the brass backtrack gear
  sensory_tells:
    - vibration marks cling to the linked turn-gear teeth around the backward step
    - dust remains undisturbed on the blocked center tile beside swept parquet
  event_effects:
    - event: a newly reached open tile is marked visited and cleaned
      evidence: the sample grid has eight connected open tiles
      effect: that tile becomes visibly swept and cannot be cleaned twice
    - event: Badger finishes a child branch and uses the return gear
      evidence: two right turns reverse heading, one move returns a tile, and two more restore heading
      effect: the parent branch resumes at its original cell and direction
  trap: null
```

The blue thread depicts first visits only. The return gear depicts
backtracking; it is not a false ninth forward edge to START.
