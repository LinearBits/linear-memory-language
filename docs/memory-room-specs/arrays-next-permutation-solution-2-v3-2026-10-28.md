# prep-arrays-next-permutation — 2nd solution (Sort suffix after pivot)

This published room uses the [1st solution room](arrays-next-permutation-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-next-permutation
  id: arrays-next-permutation-solution-2-v3-2026-10-28
  source_room_id: arrays-next-permutation-depth-v3-2026-10-27
  source_problem_id: prep-arrays-next-permutation
  source_solution_approach_id: sort-suffix-after-pivot
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-next-permutation-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n log n) worst"
    space: "O(log n) sort stack"
    friction_model: "A rightward suffix scan and pivot swap precede sorting a tail that may span the full flower row; repeated comparisons form tiered sorting friction."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge
  setting_line: the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which flower arrangement comes immediately after the current one?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: The nearest larger arrangement appears by sorting the suffix, although that tail was already descending.
    reveal: prep-arrays-next-permutation — Sort suffix after pivot
  depth_layout:
    foreground: The falling flower tail begins just after the pivot.
    midground: The rightmost suffix value above the pivot makes the smallest increase.
    background: A little sorter arranges the remaining tail in ascending order.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Find the rightmost rise
        code_mapping: pivot := len(nums)-2; for pivot >= 0 && nums[pivot] >= nums[pivot+1] { pivot-- }
        visible_proof: The falling flower tail begins just after the pivot.
        handoff: "Scanning [1,3,5,4,2] from the right stops at pivot index 1, value 3; only the suffix [5,4,2] can be changed without altering the earlier prefix."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Swap with a larger flower
        code_mapping: if pivot >= 0 { successor := len(nums)-1; for nums[successor] <= nums[pivot] { successor-- }; nums[pivot], nums[successor] = nums[successor], nums[pivot] }
        visible_proof: The rightmost suffix value above the pivot makes the smallest increase.
        handoff: "Swapping pivot 3 with rightmost larger value 4 yields [1,4,5,3,2]; the suffix remains unordered for the smallest result."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Sort the suffix
        code_mapping: sort.Ints(nums[pivot+1:])
        visible_proof: A little sorter arranges the remaining tail in ascending order.
        handoff: "Sorting only the suffix [5,3,2] ascending yields [1,4,2,3,5]."
  causal_inference:
    visual_paradox: The nearest larger arrangement appears by sorting the suffix, although that tail was already descending.
    constraint_question: "Why does sorting only the tail after the pivot swap yield the nearest larger flower arrangement?"
    invariant_rule: Find the rightmost ascent, swap with the rightmost larger suffix value, then sort the suffix ascending.
    code_mapping: if pivot >= 0 { successor := len(nums)-1; for nums[successor] <= nums[pivot] { successor-- }; nums[pivot], nums[successor] = nums[successor], nums[pivot] }
    counterfactual:
      scenario: Sort the entire flower row after swapping the pivot.
      consequence: The fixed prefix changes and the result can skip the immediately next arrangement.
  anchor:
    technique: Sort suffix after pivot
    performer: tya
    action: Tya sorts the flower magnets after the rightmost ascent pivot has traded with its successor.
    apparatus: the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge
    expression: The nearest larger arrangement appears by sorting the suffix, although that tail was already descending.
  witness: null
  data:
    representation: "Five ranked flower magnets on one refrigerator rail plus a tail-only sorting tray."
    input_sample: nums=[1,3,5,4,2]
    solution_target: "[1,4,2,3,5]"
  worked_trace:
    input: nums=[1,3,5,4,2]
    three_stages:
      - "The rightmost ascent in [1,3,5,4,2] is 3<5 at index 1."
      - "The rightmost value greater than 3 is 4; swap to form [1,4,5,3,2]."
      - "Sort the suffix [5,3,2] into [2,3,5], producing [1,4,2,3,5]."
    expected_result: "[1,4,2,3,5]"
  visible_motion: Tya sorts the flower magnets after the rightmost ascent pivot has traded with its successor.
  sensory_tells:
    - The brass magnet clasp rings softly.
    - Frost gathers beside the suffix hinge.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
