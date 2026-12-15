# two-sum-sorted — 2nd solution (Per-index complement search)

This published room uses the [1st solution room](arrays-two-sum-sorted-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: two-sum-sorted
  id: arrays-two-sum-sorted-solution-2-v4-2026-11-01
  source_room_id: arrays-two-sum-sorted-depth-v3-2026-10-27
  source_problem_id: two-sum-sorted
  source_solution_approach_id: per-index-complement-search
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-two-sum-sorted-solution-2-v4-2026-11-01.png
  publication_state: published
  complexity:
    time: "O(n log n)"
    space: "O(1)"
    friction_model: "For each fixed left rod a hot-and-cold midpoint caliper halves only the later suffix; the outer walk can revisit logarithmic tiers."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which pair of ordered rods exactly fills the delivery box?
    domain_question: "Which sorted-array method fixes one rod and halves only its later suffix?"
    physical_evidence: The 11 rod glows HOT / TOO LONG, so the upper suffix is rejected while the neutral 7 rod remains.
    reveal: two-sum-sorted — Per-index complement search
  depth_layout:
    foreground: The chosen rod stays pegged while its complement is measured.
    midground: Leo lowers the midpoint caliper onto rod 11; its red HOT / TOO LONG chamber lights, its blue COLD / TOO SHORT chamber stays unlit, and a red arrow points to the surviving left suffix.
    background: The lower-bound cursor stops on the first rod at least as long as the complement; the one-based output plate opens only on equality.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Fix a left rod
        code_mapping: for left, value := range numbers { complement := target - value
        visible_proof: The chosen rod stays pegged while its complement is measured.
        handoff: "Fixing left=0 at rod 2 makes complement 7; only later indices 1 through 3 are eligible."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Halve the suffix
        code_mapping: low, high := left+1, len(numbers); for low < high { middle := low+(high-low)/2; if numbers[middle] < complement { low = middle+1 } else { high = middle } }
        visible_proof: The 11 rod lights the HOT / TOO LONG chamber, so the upper half is rejected; the unlit COLD / TOO SHORT chamber marks the opposite branch.
        handoff: "With complement 7, midpoint 11 is hot/too long, so high moves to middle; if a midpoint were cold/too short, low would move to middle+1. The remaining 7 is exact at index 1."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Return one-based positions
        code_mapping: if low < len(numbers) && numbers[low] == complement { return []int{left+1, low+1} } }; return nil
        visible_proof: The first sufficient suffix rod fits the box exactly and opens one-based slots 1 and 2.
        handoff: "The index-1 rod equals 7, so return one-based [1,2]; otherwise advance the fixed left rod."
  causal_inference:
    visual_paradox: One hot midpoint makes the entire right half disappear without testing each rod; the cold chamber shows the symmetric too-short branch.
    constraint_question: "Why can a tested midpoint discard half the suffix without losing the complement?"
    invariant_rule: For each fixed left index, binary search only later sorted values for target minus that value; cold/too short advances low, while hot/too long lowers high.
    code_mapping: low, high := left+1, len(numbers); for low < high { middle := low+(high-low)/2; if numbers[middle] < complement { low = middle+1 } else { high = middle } }
    counterfactual:
      scenario: Search the whole row, including the fixed rod.
      consequence: The same index or an earlier rod can be returned as its own partner.
  anchor:
    technique: Per-index complement search
    performer: leo
    action: Leo lowers one hot-and-cold midpoint caliper while the chosen left rod stays pegged.
    apparatus: the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box
    expression: The hot 11 rejects the upper suffix, while the cold chamber waits to signal the opposite branch.
  witness: null
  data:
    representation: the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box
    input_sample: numbers=[2,7,11,15], target=9
    solution_target: 1-based positions [1,2]
  worked_trace:
    input: numbers=[2,7,11,15], target=9
    three_stages:
      - "left=0 fixes rod 2; complement=7; suffix [7,11,15] remains."
      - "middle=11 lights HOT / TOO LONG, so high=middle rejects the upper half; the lower-bound cursor closes on value 7 at index 1."
      - "Equality at index 1 returns one-based positions [1,2]."
    expected_result: 1-based positions [1,2]
  visible_motion: Leo lowers one hot-and-cold midpoint caliper while the chosen left rod stays pegged; no other part moves in the frozen instant.
  sensory_tells:
    - The midpoint caliper carries a frozen vibration line at its tested rod.
    - Heat shimmer and ember wisps rise from the overlong 11 rod.
    - Frost rime clings to the unlit COLD / TOO SHORT chamber.
  event_effects: []
  trap: At a small peripheral boarded door, Destiny tempts Leo to include his own fixed left rod in the suffix search; the search must start at left+1 to return two distinct indices.
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-11-01. Its thermometer represents ordered comparison, not distance to the answer: 11 is hot because it exceeds complement 7; the blue chamber is the unlit shorter-than-7 branch, and 7 is neutral because it matches exactly.
