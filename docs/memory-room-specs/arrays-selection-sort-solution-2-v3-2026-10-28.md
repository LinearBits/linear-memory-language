# selection-sort — 2nd solution (Bidirectional min-max selection)

This published room uses the [1st solution room](arrays-selection-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: selection-sort
  id: arrays-selection-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-selection-sort-depth-v3-2026-10-27
  source_problem_id: selection-sort
  source_solution_approach_id: bidirectional-min-max-selection
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-selection-sort-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²)"
    space: "O(1)"
    friction_model: "Every pair of outer slots requires scanning the remaining vegetable interval once, giving repeated cross-grid travel."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the household vegetable bench with a fixed sorted-prefix fence
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which vegetable belongs at the next fixed place?
    domain_question: "Which selection sort finds both extremes in one scan and closes both outer fences?"
    physical_evidence: One survey of the middle vegetable pile finishes both outer slots.
    reveal: selection-sort — Bidirectional min-max selection
  depth_layout:
    foreground: Two brass markers identify the smallest and largest vegetables in one pass.
    midground: The minimum enters the next sorted prefix slot.
    background: A moved maximum marker follows its vegetable before the right swap.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Survey both extremes
        code_mapping: for left,right:=0,len(nums)-1; left<right; left,right=left+1,right-1 { minimum,maximum:=left,left; for index:=left+1; index<=right; index++ { if nums[index]<nums[minimum] { minimum=index }; if nums[index]>nums[maximum] { maximum=index } }
        visible_proof: Two brass markers identify the smallest and largest vegetables in one pass.
        handoff: "With [9,2,8,1,5,3], the scan finds minimum 1 at index 3 and maximum 9 at index 0."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Place the minimum
        code_mapping: nums[left],nums[minimum]=nums[minimum],nums[left]
        visible_proof: The minimum enters the next sorted prefix slot.
        handoff: "Swapping 1 into the left slot moves maximum 9 to index 3, so its marker must follow."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Repair and place maximum
        code_mapping: if maximum==left { maximum=minimum }; nums[right],nums[maximum]=nums[maximum],nums[right] }
        visible_proof: A moved maximum marker follows its vegetable before the right swap.
        handoff: "Swap the relocated 9 with the rightmost 3; only then close both fences and repeat."
  causal_inference:
    visual_paradox: One survey of the middle vegetable pile finishes both outer slots.
    constraint_question: "Why must the maximum marker be moved after the minimum swap when the maximum began at left?"
    invariant_rule: Find both extreme values in the unsorted interval; swap the minimum left, repair the maximum index if it moved, then swap the maximum right.
    code_mapping: if maximum==left { maximum=minimum }; nums[right],nums[maximum]=nums[maximum],nums[right]
    counterfactual:
      scenario: Leave the maximum marker at the old left index after the minimum swap.
      consequence: The right swap can move the wrong vegetable and leave the maximum unsorted.
  anchor:
    technique: Bidirectional min-max selection
    performer: ness
    action: Ness places the minimum turnip at the left fence while the selected maximum waits for the right fence.
    apparatus: the household vegetable bench with a fixed sorted-prefix fence
    expression: One survey of the middle vegetable pile finishes both outer slots.
  witness: null
  data:
    representation: the household vegetable bench with a fixed sorted-prefix fence
    input_sample: "[9,2,8,1,5,3]"
    solution_target: "[1,2,3,5,8,9]"
  worked_trace:
    input: "[9,2,8,1,5,3]"
    three_stages:
      - "Input [9,2,8,1,5,3] has minIndex=3 and maxIndex=0."
      - "After the minimum swap the row is [1,2,8,9,5,3], so maxIndex must become 3."
      - "After the right swap the row is [1,2,8,3,5,9]; later passes give [1,2,3,5,8,9]."
    expected_result: "[1,2,3,5,8,9]"
  visible_motion: Ness places the minimum turnip at the left fence while the selected maximum waits for the right fence.
  sensory_tells:
    - Dry soil falls from the lifted turnip.
    - A brass balance trembles beside the bench.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
