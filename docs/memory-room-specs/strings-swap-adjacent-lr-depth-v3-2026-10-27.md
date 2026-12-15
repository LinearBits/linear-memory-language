# Swap Adjacent in LR String — a physical invariant in a Tile Weaver Gallery sliding-block workshop with paired brass rails and a ceramic L

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-swap-adjacent-in-lr-string
  id: strings-swap-adjacent-lr-depth-v3-2026-10-27
  source_room_id: prep-strings-swap-adjacent-in-lr-string
  source_problem_id: prep-strings-swap-adjacent-in-lr-string
  grammar: v3.1
  asset_version: "v4"
  reviewed_preview_asset: /assets/memory-scene-previews/strings-swap-adjacent-lr-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Buffer skips X recesses, matches ordered movers, and checks each
      legal movement direction.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery sliding-block workshop with paired brass
    rails and a ceramic L
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can Buffer move XL into LX with one allowed slide?
    domain_question: Where can each L or R mover travel relative to its starting slot?
    physical_evidence: The vacancy and mover trade places, but the L is allowed to
      travel only to the left.
    reveal: Swap Adjacent in LR String — Two cursors with directional constraints
  depth_layout:
    foreground: The source rail is X L; the requested target rail is L X.
    midground: The L begins at index 1 and reaches index 0 through the neighboring X
      recess.
    background: Buffer leaves L X on the lower rail, proving X L can become L X.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          n := len(start); i, j := 0, 0;
          for i < n && start[i] == 'X' { i++ };
          for j < n && target[j] == 'X' { j++ }
        visible_proof: The source rail is X L; the requested target rail is L X.
        handoff: 'Full verified input: start="XL", target="LX". The target answer is
          true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          if (i == n) != (j == n) { return false }; if i == n { break };
          if start[i] != target[j] || (start[i] == 'L' && i < j) ||
          (start[i] == 'R' && i > j) { return false }
        visible_proof: The L begins at index 1 and reaches index 0 through the
          neighboring X recess.
        handoff: Matched non-X movers must stay in order; L requires target index <=
          source index and R requires target index >= source index.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return true
        visible_proof: Buffer leaves L X on the lower rail, proving X L can become L X.
        handoff: For start="XL" and target="LX", increment both cursors after their
          valid match and return true when the loop ends; the reverse LX→XL is forbidden.
  causal_inference:
    visual_paradox: The vacancy and mover trade places, but the L is allowed to
      travel only to the left.
    constraint_question: Why can L slide left into X here but cannot slide right in
      the reverse arrangement?
    invariant_rule: Ignore X while matching mover order; each L target index cannot
      exceed its start index, and each R cannot move left.
    code_mapping: >-
      if start[i] != target[j] || (start[i] == 'L' && i < j) ||
      (start[i] == 'R' && i > j) { return false }
    counterfactual:
      scenario: What if Buffer matched L and R letters without checking their start
        and target indices?
      consequence: A letter could be accepted after moving against its one-way rule.
  anchor:
    technique: Two cursors with directional constraints
    performer: buffer
    action: Buffer pushes L one slot left into the empty recess.
    apparatus: a Tile Weaver Gallery sliding-block workshop with paired brass rails
      and a ceramic L
    expression: The vacancy and mover trade places, but the L is allowed to travel
      only to the left.
  witness: null
  data:
    representation: a Tile Weaver Gallery sliding-block workshop with paired brass
      rails and a ceramic L
    input_sample: start="XL", target="LX"
    solution_target: true; one XL→LX move
  visible_motion: Buffer slides one ceramic L block left into an X recess without
    changing the mover order.
  sensory_tells:
    - The ceramic L scrapes softly through the brass rail groove.
    - The leftward stop clicks when L reaches the vacancy.
  event_effects: []
  subordinate_texture_details:
    - Brass screw heads
    - Cedar grain
    - Felt pad fibers
    - Ceramic glaze chips
    - Chalk powder
    - Worn rail grooves
  trap: "Destiny pushes L right through X; the L direction constraint fails, so return false as soon as the mover position or identity conflicts."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
