# Minimum Time Difference — a physical invariant in the tile weavers gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-minimum-time-difference
  id: strings-minimum-time-difference-depth-v3-2026-10-27
  source_room_id: prep-strings-minimum-time-difference
  source_problem_id: prep-strings-minimum-time-difference
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-minimum-time-difference-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: Time pegs are sorted once; adjacent gaps and one final wrap gap are measured.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery clock alcove with a full-day circular dial
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How close are 23:59 and 00:00 on a 24-hour clock?
    domain_question: Which sorted gap crosses the midnight seam?
    physical_evidence: 23:59 and 00:00 look numerically far apart yet sit one tiny tick apart on the dial.
    reveal: Minimum Time Difference — Sorted minutes plus wraparound gap
  depth_layout:
    foreground: The physical clock carries pegs labeled 23:59 and 00:00 on opposite sides of midnight.
    midground: A circular dial places the two times next to each other despite their distant numeric labels.
    background: The caliper crosses a one-minute seam between 23:59 and 00:00.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: hour, _ := strconv.Atoi(t[:2]); minute, _ := strconv.Atoi(t[3:]); positions = append(positions, 60*hour+minute)
        visible_proof: The physical clock carries pegs labeled 23:59 and 00:00 on opposite sides of midnight.
        handoff: 'Full verified input: timePoints=["23:59","00:00"]. The target is the shortest circular difference in minutes.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: sort.Ints(positions); for i := 1; i < len(positions); i++ { best = min(best, positions[i]-positions[i-1]) }
        visible_proof: A circular dial places the two times next to each other despite their distant numeric labels.
        handoff: Sort minute positions; compare every adjacent difference before considering the wrap edge.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: best = min(best, positions[0]+1440-positions[len(positions)-1]); return best
        visible_proof: The caliper crosses a one-minute seam between 23:59 and 00:00.
        handoff: Wrap gap = first+1440-last = 0+1440-1439 = 1; the verified answer is 1 minute.
  causal_inference:
    visual_paradox: 23:59 and 00:00 look numerically far apart yet sit one tiny tick apart on the dial.
    constraint_question: Why can the last sorted minute be nearest to the first?
    invariant_rule: After sorting minute positions, compare adjacent gaps and the last-to-first gap through 1440-minute wraparound.
    code_mapping: best = min(best, positions[0]+1440-positions[len(positions)-1]); return best
    counterfactual:
      scenario: What if Buffer ignored the midnight seam?
      consequence: The pair 23:59 and 00:00 would appear 1439 minutes apart instead of one.
  anchor:
    technique: Sorted minutes plus wraparound gap
    performer: buffer
    action: Buffer measures the tiny gap between two adjacent pegs around midnight.
    apparatus: the tile weaver’s gallery clock alcove with a full-day circular dial
    expression: 23:59 and 00:00 look numerically far apart yet sit one tiny tick apart on the dial.
  witness: null
  data:
    representation: the tile weaver’s gallery clock alcove with a full-day circular dial
    input_sample: timePoints=["23:59","00:00"]
    solution_target: 1 minute
  visible_motion: Buffer slides a one-minute caliper across the seam from 23:59 to 00:00.
  sensory_tells:
    - The minute caliper gives one brass scrape across midnight.
    - A tiny gear clicks beneath the dial.
  event_effects: []
  subordinate_texture_details:
    - Etched dial scratches
    - Tiny gear teeth
    - Cedar case grain
    - Woven rug fibers
    - Dust in a light shaft
    - Ceramic oil cup
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
