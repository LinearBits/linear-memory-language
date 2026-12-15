# Is Overlapped — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-is-overlapped
  id: intervals-positive-overlap-depth-v3-2026-10-27
  source_room_id: prep-intervals-is-overlapped
  source_problem_id: prep-intervals-is-overlapped
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-positive-overlap-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Four boundary comparisons determine whether both axis
      projections share positive length.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer miniature apartment floor with two
    translucent mats
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer miniature apartment floor with two translucent mats?
    domain_question: Why does the purple shared floor prove overlap while touching
      only an edge would fail?
    physical_evidence: Two mats overlap as real floor area, not merely at a line or corner.
    reveal: Is Overlapped — require positive intersection on both axes
  depth_layout:
    foreground: A spans (1,1) to (6,6); B spans (4,3) to (9,7).
    midground: The overlap extends from x=4 to 6 and y=3 to 6, so it has width 2 and
      height 3.
    background: The lamp reads TRUE because the purple shared floor has positive area.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "min(p2.X, q2.X) > max(p1.X, q1.X)"
        visible_proof: A spans (1,1) to (6,6); B spans (4,3) to (9,7).
        handoff: "Full verified input: A bottom-left=(1,1), top-right=(6,6); B
          bottom-left=(4,3), top-right=(9,7). Target: true."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "min(p2.Y, q2.Y) > max(p1.Y, q1.Y)"
        visible_proof: The overlap extends from x=4 to 6 and y=3 to 6, so it has width 2
          and height 3.
        handoff: "Both strict inequalities must hold: right>left and top>bottom.
          Edge-only or corner-only contact has zero area."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return min(p2.X, q2.X) > max(p1.X, q1.X) && min(p2.Y, q2.Y) > max(p1.Y, q1.Y)"
        visible_proof: The lamp reads TRUE because the purple shared floor has positive area.
        handoff: For A=[1,1]–[6,6] and B=[4,3]–[9,7], both axes overlap by positive
          lengths; return true.
  causal_inference:
    visual_paradox: Two mats overlap as real floor area, not merely at a line or corner.
    constraint_question: Why does the purple shared floor prove overlap while
      touching only an edge would fail?
    invariant_rule: The intersection must have right>left and top>bottom; equality
      on either axis gives zero area.
    code_mapping: "min(p2.X, q2.X) > max(p1.X, q1.X); min(p2.Y, q2.Y) > max(p1.Y, q1.Y); return min(p2.X, q2.X) > max(p1.X, q1.X) && min(p2.Y, q2.Y) > max(p1.Y, q1.Y)"
    counterfactual:
      scenario: What if bruno ignored the constraint shown in this room?
      consequence: If Bruno accepts non-strict equality, two mats that only meet at a
        border would be misclassified as overlapping.
  anchor:
    technique: require positive intersection on both axes
    performer: bruno
    action: Bruno opens a brass caliper over the shared purple patch.
    apparatus: the Brass Sunbeam Chronometer miniature apartment floor with two
      translucent mats
    expression: Two mats overlap as real floor area, not merely at a line or corner.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer miniature apartment floor with two
      translucent mats
    input_sample: "Full verified input: A bottom-left=(1,1), top-right=(6,6); B
      bottom-left=(4,3), top-right=(9,7). Target: true."
    solution_target: For A=[1,1]–[6,6] and B=[4,3]–[9,7], both axes overlap by
      positive lengths; return true.
  visible_motion: Bruno opens a brass caliper over the shared purple patch.
  sensory_tells:
    - The caliper opens with a delicate brass scrape.
    - The overlapping fabric makes a soft layered rustle.
  event_effects:
    - event: Bruno opens the brass caliper across the shared purple patch.
      evidence: The blue A mat and red B mat overlap over an area with positive width and height.
      effect: The nearby lamp reads TRUE for this pair of rectangles.
  difficulty_rug: One neutral jute rug under Bruno has one complete dark border stripe for Easy.
  subordinate_texture_details:
    - Frayed rug fibers
    - Brass caliper ticks
    - Cedar floor grain
    - Tiny floorboard nails
    - Worn mat corners
    - Sunlit dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
