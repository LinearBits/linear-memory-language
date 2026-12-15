# Count Intervals Range — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-count-intervals-range
  id: intervals-count-covered-range-depth-v3-2026-10-27
  source_room_id: prep-intervals-count-intervals-range
  source_problem_id: prep-intervals-count-intervals-range
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-count-covered-range-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: Sort the strips by start, merge their covered integer tiles, and
      count each resulting span once.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer numbered tile rail and four
    translucent interval strips
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer numbered tile rail and four translucent interval strips?
    domain_question: Why do four strips cover ten tiles rather than the sum of all
      four strip lengths?
    physical_evidence: Four strips cover only ten distinct tiles because overlaps
      repeat numbers, while 7 remains uncovered.
    reveal: Count Intervals Range — merge touching integer intervals and sum
      distinct tiles
  depth_layout:
    foreground: Four source strips read [1,3], [2,6], [8,10], and [9,11].
    midground: The first pair becomes [1,6]; the second pair becomes [8,11]. Tile 7
      stays uncovered.
    background: "[1,6] covers 6 integer tiles and [8,11] covers 4; 6+4=10."
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sorted := make([]Interval, len(ins)); copy(sorted, ins); sort.Slice(sorted, func(i, j int) bool { return sorted[i].Start < sorted[j].Start })"
        visible_proof: Four source strips read [1,3], [2,6], [8,10], and [9,11].
        handoff: "Full verified input: intervals=[[1,3],[2,6],[8,10],[9,11]]. Target: 10
          distinct covered integers."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "rangeSum := 0; i := 0; for i < len(sorted) { start := sorted[i].Start; end := sorted[i].End; j := i + 1; for j < len(sorted) && sorted[j].Start <= end+1 { if sorted[j].End > end { end = sorted[j].End }; j++ }"
        visible_proof: The first pair becomes [1,6]; the second pair becomes [8,11].
          Tile 7 stays uncovered.
        handoff: With integer coverage, next.Start <= current.End+1 belongs in the same
          run; a bare integer creates a gap.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "rangeSum += end - start + 1; i = j }; return rangeSum"
        visible_proof: "[1,6] covers 6 integer tiles and [8,11] covers 4; 6+4=10."
        handoff: Return 10. Counting raw strip lengths would double-count overlaps.
  causal_inference:
    visual_paradox: Four strips cover only ten distinct tiles because overlaps
      repeat numbers, while 7 remains uncovered.
    constraint_question: Why do four strips cover ten tiles rather than the sum of
      all four strip lengths?
    invariant_rule: Overlapping or integer-touching strips form one merged covered
      run; its distinct tile count is end-start+1.
    code_mapping: "sorted := make([]Interval, len(ins)); copy(sorted, ins); sort.Slice(sorted, func(i, j int) bool { return sorted[i].Start < sorted[j].Start }); rangeSum := 0; i := 0; for i < len(sorted) { start := sorted[i].Start; end := sorted[i].End; j := i + 1; for j < len(sorted) && sorted[j].Start <= end+1 { if sorted[j].End > end { end = sorted[j].End }; j++ }; rangeSum += end - start + 1; i = j }; return rangeSum"
    counterfactual:
      scenario: What if bruno ignored the constraint shown in this room?
      consequence: If Bruno adds each source strip independently, repeated tiles in
        the overlaps are counted twice.
  anchor:
    technique: merge touching integer intervals and sum distinct tiles
    performer: bruno
    action: Bruno points to the uncovered 7 between the two joined strips.
    apparatus: the Brass Sunbeam Chronometer numbered tile rail and four translucent
      interval strips
    expression: Four strips cover only ten distinct tiles because overlaps repeat
      numbers, while 7 remains uncovered.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer numbered tile rail and four
      translucent interval strips
    input_sample: "Full verified input: intervals=[[1,3],[2,6],[8,10],[9,11]].
      Target: 10 distinct covered integers."
    solution_target: Return 10. Counting raw strip lengths would double-count overlaps.
  visible_motion: Bruno points to the uncovered 7 between the two joined strips.
  sensory_tells:
    - Paper strips brush against the numbered rail.
    - The exposed tile 7 makes a single wooden tap.
  event_effects:
    - event: Bruno points to the uncovered gap between merged spans [1,6] and [8,11].
      evidence: The seven tile is unlit while the other ten numbered tiles are covered by the two upper bars.
      effect: The brass plaque totals six covered tiles plus four covered tiles, giving 10.
  difficulty_rug: One neutral jute rug on the right foreground worktable has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Brass rail screws
    - Worn strip corners
    - Cedar table grain
    - Stamped tile numerals
    - Woven cloth edge
    - Sunlit dust
  trap: "For an empty interval list, Destiny reaches for intervals[0]; the guard returns zero before any first strip is read."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
