# quick-sort — 2nd solution (Three-way middle-pivot partition)

This published room uses the [1st solution room](arrays-quick-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: quick-sort
  id: arrays-quick-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-quick-sort-depth-v3-2026-10-27
  source_problem_id: quick-sort
  source_solution_approach_id: three-way-middle-pivot
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-quick-sort-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n log n) average; O(n²) worst"
    space: "O(log n) average recursion; O(n) worst"
    friction_model: "A three-lane partition walks each active luggage row once; balanced outer lanes form logarithmic tiers."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family luggage packing counter with a red-ribbon pivot suitcase
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What role does the red-ribbon case play in ordering the line?
    domain_question: "Which quicksort partitions lesser, equal, and greater values around a middle pivot?"
    physical_evidence: A whole band of equal suitcases stops recursing while only the lighter and heavier sides continue.
    reveal: quick-sort — Three-way middle-pivot partition
  depth_layout:
    foreground: The central suitcase sets the comparison weight.
    midground: One suitcase crosses into the less, equal, or greater lane.
    background: Equal suitcases stay fixed between two recursive branches.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Choose the middle pivot
        code_mapping: if left>=right { return }; pivot:=nums[left+(right-left)/2]; less,scan,greater:=left,left,right
        visible_proof: The central suitcase sets the comparison weight.
        handoff: "Input [2,7,1,5,5,3,5] chooses middle index 3 as pivot value 5."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Form three regions
        code_mapping: for scan<=greater { if nums[scan]<pivot { nums[less],nums[scan]=nums[scan],nums[less]; less++; scan++ } else if nums[scan]>pivot { nums[scan],nums[greater]=nums[greater],nums[scan]; greater-- } else { scan++ } }
        visible_proof: One suitcase crosses into the less, equal, or greater lane.
        handoff: "One partition makes less-than-5, equal-5, and greater-than-5 lanes; the equal band is final."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Sort only outer lanes
        code_mapping: sortRange(left,less-1); sortRange(greater+1,right)
        visible_proof: Equal suitcases stay fixed between two recursive branches.
        handoff: "Recurse only on the two outer lanes; their sorted values frame the three fixed 5 cases."
  causal_inference:
    visual_paradox: A whole band of equal suitcases stops recursing while only the lighter and heavier sides continue.
    constraint_question: "Why can the entire equal-to-pivot center band stay finished while only outer lanes recurse?"
    invariant_rule: Partition around the middle value into less, equal, and greater regions; recurse only on the two outer regions.
    code_mapping: for scan<=greater { if nums[scan]<pivot { nums[less],nums[scan]=nums[scan],nums[less]; less++; scan++ } else if nums[scan]>pivot { nums[scan],nums[greater]=nums[greater],nums[scan]; greater-- } else { scan++ } }
    counterfactual:
      scenario: Recurse over the finished equal band.
      consequence: A row of duplicate suitcases is processed repeatedly instead of stopping after one partition.
  anchor:
    technique: Three-way middle-pivot partition
    performer: bruno
    action: Bruno moves one suitcase equal to the middle pivot into the finished center band.
    apparatus: the family luggage packing counter with a red-ribbon pivot suitcase
    expression: A whole band of equal suitcases stops recursing while only the lighter and heavier sides continue.
  witness: null
  data:
    representation: the family luggage packing counter with a red-ribbon pivot suitcase
    input_sample: "[2,7,1,5,5,3,5]"
    solution_target: "[1,2,3,5,5,5,7]"
  worked_trace:
    input: "[2,7,1,5,5,3,5]"
    three_stages:
      - "The middle suitcase is 5 in [2,7,1,5,5,3,5]."
      - "Partition bands are less [2,1,3], equal [5,5,5], greater [7]."
      - "Sorting outer bands gives [1,2,3,5,5,5,7]."
    expected_result: "[1,2,3,5,5,5,7]"
  visible_motion: Bruno moves one suitcase equal to the middle pivot into the finished center band.
  sensory_tells:
    - The brass luggage scale rings.
    - Worn suitcase dust puffs at the moving bag.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
