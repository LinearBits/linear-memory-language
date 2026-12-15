# Build a Frequency Table — second solution: sorted run lengths

This published second-solution room counts by scanning a sorted copy, then writes the required map result. The return type still requires a map; the working counting structure changes from hash updates on each input tile to contiguous runs in an ordered array.

```yaml
room:
  problem: frequency-counts-core
  id: frequency-table-sorted-run-second-solution-v1-2026-11-08
  source_room_id: frequency-table-shared-cabinet-v1-2026-11-08
  source_problem_id: prep-hash-maps-get-all-element-counts
  source_solution_approach_id: sorted-run-length-counts
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/frequency-table-sorted-run-second-solution-v1.webp
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: Copy and sort n values; a single run scanner measures each equal group and writes one output map entry per group.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sorted-run-caliper-workbench
  setting_line: Quest stays in the warm timber hall, but a sorting bench and run caliper replace per-occurrence cabinet bead updates.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do the scattered original tiles become three measurable runs without changing the required counts?
    domain_question: Why must Quest use a copied rail rather than reorder the input rail itself?
    physical_evidence: The original rail reads 2,1,3,1,2,1; the ordered copy reads 1,1,1,2,2,3. Run brackets have lengths 3,2,1, and the output map reads 1→3, 2→2, 3→1.
    reveal: Build a Frequency Table — sort a copy, measure each equal run, and write its length as the count.
  depth_layout:
    foreground: The untouched six-tile original rail reads 2,1,3,1,2,1.
    midground: The copied rail reads 1,1,1,2,2,3; stitched brackets mark runs of length 3,2,1 and Quest's caliper grips the three ones.
    background: A small final map cabinet records keys 1,2,3 with counts 3,2,1; the garden arch and amber lamps link the family.
  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'ordered := append([]int(nil), a...); sort.Ints(ordered)'
        visible_proof: Original 2,1,3,1,2,1 stays in place while a separate copied rail becomes 1,1,1,2,2,3.
        handoff: Equal values become neighbors without mutating the input.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for start := 0; start < len(ordered); { end := start+1; for end<len(ordered) && ordered[end]==ordered[start] { end++ }'
        visible_proof: The caliper spans exactly the first run of three 1 tiles; later brackets span two 2s and one 3.
        handoff: The interval length end-start is the count of that value.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'counts[ordered[start]] = end-start; start=end; return counts'
        visible_proof: The final cabinet holds one mapping per run, 1→3, 2→2, 3→1.
        handoff: Write the required map only after measuring each run.
  causal_inference:
    visual_paradox: The six original tiles stay scattered, while the copied rail exposes exactly three contiguous groups.
    constraint_question: Why does one measured run length equal the total frequency of its value?
    invariant_rule: Sorting places all equal values contiguously. The scanner's half-open interval [start,end) contains every occurrence of its value, so end-start is its exact count.
    code_mapping: 'copy input; sort copy; advance end through equal values; counts[value]=end-start; start=end'
    counterfactual:
      scenario: Measure the original unsorted rail as if matching values were already adjacent.
      consequence: The repeated ones and twos would be split into separate runs and undercounted.
  anchor:
    technique: sorted-copy run-length counting
    performer: prof-quest
    action: Quest closes the brass caliper around the three adjacent 1 tiles on the copied rail.
    apparatus: untouched input rail, sorted copied rail, run caliper, stitched run brackets, and final map cabinet
    expression: delighted recognition that neighboring equals reveal their total count
  witness: null
  data:
    representation: two six-slot rails, three run brackets, and one final map cabinet; tiny attached plates identify the sorted array and frequency map
    input_sample: 'a=[2,1,3,1,2,1]'
    solution_target: 'frequency map {1:3,2:2,3:1}'
  worked_trace:
    input: 'a=[2,1,3,1,2,1]'
    three_stages:
      - 'Copy the original rail; sorting the copy gives [1,1,1,2,2,3].'
      - 'Measure equal runs [1,1,1], [2,2], and [3] with lengths 3,2,1.'
      - 'Write one map entry per run and return {1:3,2:2,3:1}.'
    expected_result: 'frequency map {1:3,2:2,3:1}'
  visible_motion: Only Quest's caliper closes around the first run; the original rail remains untouched.
  sensory_tells:
    - The caliper screw makes a small brass tick at width three.
    - Stitched run brackets crease beneath their exact groups.
  event_effects:
    - event: The copied rail becomes sorted and the first equal run is measured.
      evidence: Three adjacent 1 tiles lie inside one caliper span while the original rail still scatters the ones.
      effect: Output key 1 receives count 3; later runs produce 2→2 and 3→1.
  trap: null
```

The actual second code solution is `sorted-run-length-counts` in `alternativeApproaches.hashmaps2.ts`. The sorted copy is its distinct working structure; the final map remains necessary to satisfy the problem's return shape.
