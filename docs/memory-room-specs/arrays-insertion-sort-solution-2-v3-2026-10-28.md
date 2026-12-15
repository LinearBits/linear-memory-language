# insertion-sort — 2nd solution (Binary-position insertion)

This published room uses the [1st solution room](arrays-insertion-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: insertion-sort
  id: arrays-insertion-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-insertion-sort-depth-v3-2026-10-27
  source_problem_id: insertion-sort
  source_solution_approach_id: binary-position-insertion
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-insertion-sort-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²) moves; O(log n) comparisons per insertion"
    space: "O(1)"
    friction_model: "A midpoint caliper finds the slot in a sorted prefix, but every displaced recipe card still shifts one place along a quadratic corridor."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit family cookbook rack with a sorted prefix and one open card gap
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where does this one recipe card fit among already ordered cards?
    domain_question: "Which insertion method bisects the sorted prefix before shifting cards into a gap?"
    physical_evidence: Half the possible insertion slots close after one midpoint comparison, yet cards still shift afterward.
    reveal: insertion-sort — Binary-position insertion
  depth_layout:
    foreground: A brass caliper halves only the already ordered cookbook cards.
    midground: Cards from the insertion point to the new card shift right.
    background: The new recipe enters the vacant slot after equal recipes.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Bisect the sorted prefix
        code_mapping: for index:=1; index<len(nums); index++ { value:=nums[index]; left,right:=0,index; for left<right { middle:=left+(right-left)/2; if nums[middle]<=value { left=middle+1 } else { right=middle } }
        visible_proof: A brass caliper halves only the already ordered cookbook cards.
        handoff: "For new key 5 after earlier key 5, the upper-bound search advances past the equal card."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Open the gap
        code_mapping: copy(nums[left+1:index+1],nums[left:index])
        visible_proof: Cards from the insertion point to the new card shift right.
        handoff: "Every card strictly after the found slot shifts one place right, opening a single gap."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Seat the new card
        code_mapping: nums[left]=value }
        visible_proof: The new recipe enters the vacant slot after equal recipes.
        handoff: "Seat the new 5 after the older 5; later keys finish the stable sorted row."
  causal_inference:
    visual_paradox: Half the possible insertion slots close after one midpoint comparison, yet cards still shift afterward.
    constraint_question: "Why does the equal earlier recipe remain before the newly arriving recipe?"
    invariant_rule: Binary search the sorted prefix for the position after equal keys, shift larger cards right, then insert.
    code_mapping: copy(nums[left+1:index+1],nums[left:index])
    counterfactual:
      scenario: Insert before equal cards instead of after them.
      consequence: Equal recipes reverse their original relative order, breaking stable insertion.
  anchor:
    technique: Binary-position insertion
    performer: tya
    action: Tya seats the later 5 after the earlier 5 in a gap located by the brass caliper.
    apparatus: the sunlit family cookbook rack with a sorted prefix and one open card gap
    expression: Half the possible insertion slots close after one midpoint comparison, yet cards still shift afterward.
  witness: null
  data:
    representation: the sunlit family cookbook rack with a sorted prefix and one open card gap
    input_sample: "[5,2,8,1,5,3]"
    solution_target: "[1,2,3,5,5,8]"
  worked_trace:
    input: "[5,2,8,1,5,3]"
    three_stages:
      - "Input [5,2,8,1,5,3] reaches a sorted prefix [1,2,5,8] before the later 5."
      - "Binary search uses <= and chooses the slot after the earlier 5; the 8 shifts right."
      - "The later 5 enters after the older 5; final order is [1,2,3,5,5,8]."
    expected_result: "[1,2,3,5,5,8]"
  visible_motion: Tya seats the later 5 after the earlier 5 in a gap located by the brass caliper.
  sensory_tells:
    - Paper edges rasp in the brass slots.
    - Chalk dust lifts where the card lands.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
