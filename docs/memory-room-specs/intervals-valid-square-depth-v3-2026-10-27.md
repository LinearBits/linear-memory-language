# Is Square — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-is-square
  id: intervals-valid-square-depth-v3-2026-10-27
  source_room_id: prep-intervals-is-square
  source_problem_id: prep-intervals-is-square
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-valid-square-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Exactly six point pairs are measured, then a constant-size
      count map records each squared distance.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer carpentry bench with four posts and
    taut side and diagonal twine
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer carpentry bench with four posts and taut side and diagonal
      twine?
    domain_question: How can four posts form a square when the input lists its
      corners in arbitrary order?
    physical_evidence: The twine forms a square even before the points are listed in
      any particular order.
    reveal: Is Square — count six pair distances and test square multiplicities
  depth_layout:
    foreground: Four posts stand at (0,0), (0,2), (2,2), and (2,0).
    midground: >-
      The front-edge tray groups all six squared pair distances as four 4s and
      two 8s: four equal side twines beside two diagonals.
    background: The side²=4 and diagonal²=8 plaques satisfy the square test; the
      green seal reads TRUE.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "d1 := distPoint(p1, p2); d2 := distPoint(p1, p3); d3 := distPoint(p1, p4)"
        visible_proof: Four posts stand at (0,0), (0,2), (2,2), and (2,0).
        handoff: "Full verified input: points=[(0,0),(0,2),(2,2),(2,0)]. Target: true."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "side := min(d1, d2, d3); diag := max(d1, d2, d3); if side == 0 { return false }; d4 := distPoint(p2, p3); d5 := distPoint(p2, p4); d6 := distPoint(p3, p4); pairs := []int{d1, d2, d3, d4, d5, d6}; counts := make(map[int]int); for _, d := range pairs { counts[d]++ }"
        visible_proof: >-
          The front-edge tray groups all six squared pair distances as four 4s
          and two 8s: four equal side twines beside two diagonals.
        handoff: A positive-side square has exactly four equal smallest squared
          distances and two equal larger diagonals.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return counts[side] == 4 && counts[diag] == 2 && side != diag"
        visible_proof: The side²=4 and diagonal²=8 plaques satisfy the square test; the
          green seal reads TRUE.
        handoff: Return true for this four-corner input. A rectangle with unequal side
          lengths would fail the four-equal-sides check.
  causal_inference:
    visual_paradox: The twine forms a square even before the points are listed in
      any particular order.
    constraint_question: How can four posts form a square when the input lists its
      corners in arbitrary order?
    invariant_rule: The six squared pair distances must contain four equal positive
      sides and two equal longer diagonals.
    code_mapping: "d1 := distPoint(p1, p2); d2 := distPoint(p1, p3); d3 := distPoint(p1, p4); side := min(d1, d2, d3); diag := max(d1, d2, d3); if side == 0 { return false }; d4 := distPoint(p2, p3); d5 := distPoint(p2, p4); d6 := distPoint(p3, p4); pairs := []int{d1, d2, d3, d4, d5, d6}; counts := make(map[int]int); for _, d := range pairs { counts[d]++ }; return counts[side] == 4 && counts[diag] == 2 && side != diag"
    counterfactual:
      scenario: What if bruno ignored the constraint shown in this room?
      consequence: If Bruno checks only neighboring input points, a shuffled square
        may be rejected or a rectangle accepted.
  anchor:
    technique: count six pair distances and test square multiplicities
    performer: bruno
    action: Bruno pulls the top twine taut between the two upper posts.
    apparatus: the Brass Sunbeam Chronometer carpentry bench with four posts and
      taut side and diagonal twine
    expression: The twine forms a square even before the points are listed in any
      particular order.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer carpentry bench with four posts
      and taut side and diagonal twine
    input_sample: "Full verified input: points=[(0,0),(0,2),(2,2),(2,0)]. Target: true."
    solution_target: Return true for this four-corner input. A rectangle with
      unequal side lengths would fail the four-equal-sides check.
  visible_motion: Bruno pulls the top twine taut between the two upper posts.
  sensory_tells:
    - Twine tightens with a dry little twang.
    - The green wax seal presses into the workbench.
  event_effects:
    - event: Bruno pulls the twine taut between the upper coordinate posts.
      evidence: Four side plaques read 4 and two diagonal plaques read 8; the green wax seal reads TRUE.
      effect: The four distinct points form a square rather than a stretched rectangle.
  difficulty_rug: One neutral jute rug on the right worktable has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Wood shaving curls
    - Twine fibers
    - Brass post caps
    - Cedar workbench grain
    - Worn measurement plaques
    - Fine dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
