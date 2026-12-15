# Insert Interval — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-insert-interval
  id: intervals-insert-depth-v3-2026-10-27
  source_room_id: prep-intervals-insert-interval
  source_problem_id: prep-intervals-insert-interval
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-insert-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: The sorted old strips are consumed once through before, merge,
      and after segments.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer two-row calendar rail with a new
    blue appointment strip
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer two-row calendar rail with a new blue appointment strip?
    domain_question: Why does the arriving [2,5] strip change [1,3] but leave [6,9] separate?
    physical_evidence: The new strip changes the first old appointment but cannot
      bridge the gap before the second.
    reveal: Insert Interval — copy before, absorb overlaps, copy after
  depth_layout:
    foreground: The calendar starts with [1,3] and [6,9]; the new strip is [2,5].
    midground: "[2,5] overlaps [1,3], so the joined span is [1,5]."
    background: The lower result row reads [1,5] then [6,9].
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "res := make([][]int, 0, len(ins)+1); i := 0; for i < len(ins) && ins[i][1] < x[0] { res = append(res, ins[i]); i++ }"
        visible_proof: The calendar starts with [1,3] and [6,9]; the new strip is [2,5].
        handoff: "Full verified input: intervals=[[1,3],[6,9]], newInterval=[2,5].
          Target: [[1,5],[6,9]]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "start, end := x[0], x[1]; for i < len(ins) && ins[i][0] <= end { if ins[i][0] < start { start = ins[i][0] }; if ins[i][1] > end { end = ins[i][1] }; i++ }"
        visible_proof: "[2,5] overlaps [1,3], so the joined span is [1,5]."
        handoff: Closed endpoints count as overlap. Expand the inserted strip while
          next.Start <= added.End.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "res = append(res, []int{start, end}); for i < len(ins) { res = append(res, ins[i]); i++ }; return res"
        visible_proof: The lower result row reads [1,5] then [6,9].
        handoff: The first merged strip ends at 5, before the next starts at 6; return
          both sorted non-overlapping intervals.
  causal_inference:
    visual_paradox: The new strip changes the first old appointment but cannot
      bridge the gap before the second.
    constraint_question: Why does the arriving [2,5] strip change [1,3] but leave [6,9] separate?
    invariant_rule: Absorb every closed interval whose start is at most the growing
      inserted end; append all later intervals unchanged.
    code_mapping: "res := make([][]int, 0, len(ins)+1); i := 0; for i < len(ins) && ins[i][1] < x[0] { res = append(res, ins[i]); i++ }; start, end := x[0], x[1]; for i < len(ins) && ins[i][0] <= end { if ins[i][0] < start { start = ins[i][0] }; if ins[i][1] > end { end = ins[i][1] }; i++ }; res = append(res, []int{start, end}); for i < len(ins) { res = append(res, ins[i]); i++ }; return res"
    counterfactual:
      scenario: What if bruno ignored the constraint shown in this room?
      consequence: If Bruno merges [6,9] across the 5-to-6 gap, the output covers
        times that no input interval covers.
  anchor:
    technique: copy before, absorb overlaps, copy after
    performer: bruno
    action: Bruno presses the new blue appointment strip into the first green strip.
    apparatus: the Brass Sunbeam Chronometer two-row calendar rail with a new blue
      appointment strip
    expression: The new strip changes the first old appointment but cannot bridge
      the gap before the second.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer two-row calendar rail with a new
      blue appointment strip
    input_sample: "Full verified input: intervals=[[1,3],[6,9]], newInterval=[2,5].
      Target: [[1,5],[6,9]]."
    solution_target: The first merged strip ends at 5, before the next starts at 6;
      return both sorted non-overlapping intervals.
  visible_motion: Bruno presses the new blue appointment strip into the first green strip.
  sensory_tells:
    - The blue strip slides over the green felt.
    - Two separate result pins click into the lower rail.
  event_effects:
    - event: Bruno inserts [2,5] into the interval rail beside [1,3].
      evidence: The lower rail joins those overlapping spans as [1,5] and leaves [6,9] separate.
      effect: The output contains two sorted non-overlapping intervals, [1,5] and [6,9].
  difficulty_rug: One neutral jute rug on the foreground worktable has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Cloth strip stitches
    - Brass pinheads
    - Calendar tick marks
    - Cedar rail grain
    - Paper label wear
    - Warm dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
