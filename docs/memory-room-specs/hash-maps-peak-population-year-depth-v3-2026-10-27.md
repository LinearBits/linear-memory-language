# Find Year With Most Population — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-year-with-most-population
  id: hash-maps-peak-population-year-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-find-year-with-most-population
  source_problem_id: prep-hash-maps-find-year-with-most-population
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-peak-population-year-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: Two events per life are sorted by year and swept once; strict
      maximum updates preserve the earliest peak.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry life-ribbon rack and brass year marker
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry life-ribbon rack and brass year marker?
    domain_question: Why does the 1950 ribbon still count at 1960 while two new ribbons join it?
    physical_evidence: A ribbon ending in 1961 stays present through its death year,
      while two new ribbons join in 1960.
    reveal: Find Year With Most Population — birth adds one, year after inclusive
      death subtracts one
  depth_layout:
    foreground: One cloth ribbon spans 1950–1961; two more each span 1960–1971.
    midground: Population is 1 from 1950; both 1960 births raise the count to 3.
    background: At the 1960 marker, three ribbons cross the same year; the peak
      begins there.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "delta := make(map[int]int); for _, y := range years { birth, death := y[0], y[1]; delta[birth]++; delta[death+1]-- }"
        visible_proof: One cloth ribbon spans 1950–1961; two more each span 1960–1971.
        handoff: "Full verified input: lives=[[1950,1961],[1960,1971],[1960,1971]].
          Target earliest peak year: 1960."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "yearKeys := make([]int, 0, len(delta)); for yr := range delta { yearKeys = append(yearKeys, yr) }; sort.Ints(yearKeys); pop, bestPop, bestYear := 0, 0, 0; for _, yr := range yearKeys { pop += delta[yr]; if pop > bestPop { bestPop = pop; bestYear = yr } }"
        visible_proof: Population is 1 from 1950; both 1960 births raise the count to 3.
        handoff: A death year still counts as alive. Its negative event belongs to
          death+1, not the labeled death year.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return bestYear"
        visible_proof: At the 1960 marker, three ribbons cross the same year; the peak
          begins there.
        handoff: A strict greater-than update preserves the earliest year on a tied
          peak. Return 1960.
  causal_inference:
    visual_paradox: A ribbon ending in 1961 stays present through its death year,
      while two new ribbons join in 1960.
    constraint_question: Why does the 1950 ribbon still count at 1960 while two new ribbons join it?
    invariant_rule: A person is counted from birth through the death year inclusive,
      so the removal event is death+1.
    code_mapping: "delta := make(map[int]int); for _, y := range years { birth, death := y[0], y[1]; delta[birth]++; delta[death+1]-- }; yearKeys := make([]int, 0, len(delta)); for yr := range delta { yearKeys = append(yearKeys, yr) }; sort.Ints(yearKeys); pop, bestPop, bestYear := 0, 0, 0; for _, yr := range yearKeys { pop += delta[yr]; if pop > bestPop { bestPop = pop; bestYear = yr } }; return bestYear"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness removes a life at its death year, that year is
        undercounted; if ties overwrite the answer, the earliest peak is lost.
  anchor:
    technique: birth adds one, year after inclusive death subtracts one
    performer: ness
    action: Ness moves the year marker to 1960 beneath three overlapping ribbons.
    apparatus: the Sunlit Linear Pantry life-ribbon rack and brass year marker
    expression: A ribbon ending in 1961 stays present through its death year, while
      two new ribbons join in 1960.
  witness: null
  data:
    representation: the Sunlit Linear Pantry life-ribbon rack and brass year marker
    input_sample: "Full verified input: lives=[[1950,1961],[1960,1971],[1960,1971]].
      Target earliest peak year: 1960."
    solution_target: A strict greater-than update preserves the earliest year on a
      tied peak. Return 1960.
  visible_motion: Ness moves the year marker to 1960 beneath three overlapping ribbons.
  sensory_tells:
    - The year pointer slides over etched brass.
    - Stone counters make a soft stacked tap.
  event_effects:
    - event: Ness sets the 1960 marker beneath the lifetime ribbons.
      evidence: All three ribbons span 1960, and three stone counters sit at its labeled year slot.
      effect: The first peak year is visibly 1960.
  difficulty_rug: One neutral jute rug on the foreground tabletop has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Woven ribbon fibers
    - Brass year ticks
    - Stone counter scuffs
    - Cedar rack grain
    - Tiny twine knots
    - Soft shelf dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
