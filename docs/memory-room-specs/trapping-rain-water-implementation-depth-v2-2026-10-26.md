# Trapping Rain Water — the shorter left wall decides

Three growing echoes of canonical Tya from
`linear-asset/Designed-Asset/memory-language/characters/tya/sheet.png`
stand along one four-bar rain trough. Her side ponytail, pink hoodie,
red-T shirt, dark pants and high-tops stay recognizable. The compact
valid input `[3,0,2,4]` leaves the right pointer clamped; only the
shorter left side advances and measures the two water pockets.

```yaml
room:
  problem: prep-stacks-queues-trapping-rain-water
  id: trapping-rain-water-implementation-depth-v2
  source_room_id: prep-stacks-queues-trapping-rain-water
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/trapping-rain-water-everyday-v4-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(1)
    friction_model: the pointers walk inward along one uninterrupted trough, each taking at most one step per bar
  setting: sunlit-linear-pantry-rain-workshop
  setting_line: >
    After a downpour, Tya checks a roof-gutter model on a cedar
    workshop counter. Uneven stone parapets enclose two low pockets
    of collected rain. One brass gauge slides from the short end;
    the tall opposite gauge is clamped in place.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest Tya stands beside the shorter end parapet.
      The other end is visibly taller, and two lower gutter
      pockets lie between them. A notch on the left gauge
      preserves the highest parapet seen from that side.
    midground: >
      A taller, wider Tya is frozen beside the inward drag marks
      of the left gauge. The shorter left boundary determines
      the surface over both interior pockets, while the tall
      right boundary and its gauge remain clamped and still.
    background: >
      Full-size Tya alone drives the left gauge toward the final
      low pocket. Clear cast-resin water rests at the left
      parapet's level inside both pockets; its unequal depths
      can be felt in the filled measuring cup without a sum plaque.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: >
          l, r := 0, len(height)-1;
          maxL, maxR := 0, 0; water := 0
        visible_proof: >
          One four-slot trough reads [3,0,2,4]. The near notebook
          records maxL=3 after the first left wall is read.
        handoff: >
          Put a pointer at each end and track each side's best wall.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.72
        code_mapping: >
          if height[l] < height[r] {
          if height[l] >= maxL { maxL = height[l] }
          else { water += maxL - height[l] }; l++ }
        visible_proof: >
          The left end at 3 and then the interior heights 0 and 2
          stay below the fixed right wall 4. Blue pockets have
          depths 3 and 1 above those two positions.
        handoff: >
          Move the shorter left end, update maxL before adding water
          when a new maximum appears, and count only nonnegative depth.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if height[l] < height[r] {
          if height[l] >= maxL { maxL = height[l] }
          else { water += maxL - height[l] }; l++ };
          return water
        visible_proof: >
          The clamped right gauge never moves for this input;
          the short-side gauge has crossed both pockets and
          the cup holds their combined trapped water.
        handoff: >
          The opposite branch is symmetric when the right side
          becomes shorter; stop when l meets r and return the sum.
  causal_inference:
    visual_paradox: >
      The tall right wall and its pointer stay motionless while the
      left pointer alone reveals all the trapped water.
    constraint_question: >
      Why can the left pointer settle water over both interior bars
      without moving the taller right wall or knowing a taller wall
      beyond it?
    invariant_rule: >
      When height[l] is less than height[r], the right side already
      supplies a wall high enough that the water at l is controlled
      by maxL. Raise maxL on a new high bar; otherwise add
      maxL-height[l]. The mirror rule handles a shorter right end.
    code_mapping: >
      for l < r { if height[l] < height[r] {
      if height[l] >= maxL { maxL = height[l] }
      else { water += maxL - height[l] }; l++ }
      else { if height[r] >= maxR { maxR = height[r] }
      else { water += maxR - height[r] }; r-- } }
    counterfactual:
      scenario: What if Tya added maxL-height[l] before setting maxL at the first height-three bar?
      consequence: >
        Starting from maxL=0 would add negative three units of
        impossible water at index 0, corrupting the correct total 4.
  anchor:
    technique: two inward pointers with left and right running maxima
    performer: tya
    action: drive only the short-side gauge toward the last gutter pocket
    apparatus: roof-gutter model, four uneven parapets, brass gauge rail, measuring cup
    expression: relief when the second pocket makes the gauge reach four
  witness: null
  data:
    representation: one four-slot stone rain trough with physically separated blue water pockets
    input_sample: 'height=[3,0,2,4]'
    solution_target: 'water 4'
  visible_motion: full-size Tya slides only the short-side gauge inward
  sensory_tells:
    - a narrow ripple follows the left pointer through the clear resin water
    - damp stone glistens below the warm pantry lamps
  event_effects:
    - event: the left pointer visits empty index 1 beneath maxL=3
      evidence: height[1] is zero and the fixed right wall has height four
      effect: three units of water remain trapped in that pocket
    - event: the left pointer visits height-two index 2 beneath maxL=3
      evidence: height[2] is two and the fixed right wall remains four
      effect: one additional unit is trapped, making total water four
  trap: null
```

The published Go reference compares the current endpoint heights and updates
the selected side's running maximum before it adds any trapped water.
