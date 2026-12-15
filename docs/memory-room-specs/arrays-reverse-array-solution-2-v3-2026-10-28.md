# prep-arrays-reverse-array — 2nd solution (Extra buffer copy)

This published room uses the [1st solution room](arrays-reverse-array-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-reverse-array
  id: arrays-reverse-array-solution-2-v3-2026-10-28
  source_room_id: arrays-reverse-array-depth-v3-2026-10-27
  source_problem_id: prep-arrays-reverse-array
  source_solution_approach_id: extra-buffer-copy
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-reverse-array-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n) auxiliary"
    friction_model: "Five photo cards are copied once into a separate mirrored rack and once back to the source rack, with a full spare row."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit family photo-card rack with two inward brass clips
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do two family photos trade places at opposite ends?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: The original photo row stays untouched while a separate row forms in reverse order.
    reveal: prep-arrays-reverse-array — Extra buffer copy
  depth_layout:
    foreground: The additional photo row has the same number of slots.
    midground: The first original photo lands at the last temporary slot.
    background: Only after every mirror slot is filled does the original rack change.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Open a second rack
        code_mapping: reversed := make([]int, len(nums))
        visible_proof: The additional photo row has the same number of slots.
        handoff: "Allocate five empty auxiliary slots while the original rack remains [1,2,3,4,5]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Place at a mirror index
        code_mapping: for index, value := range nums { reversed[len(nums)-1-index] = value }
        visible_proof: The first original photo lands at the last temporary slot.
        handoff: "Writing each source index i to auxiliary index 4-i fills [5,4,3,2,1]; copying back begins only after all five slots are filled."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Copy the reversed row back
        code_mapping: copy(nums, reversed)
        visible_proof: Only after every mirror slot is filled does the original rack change.
        handoff: "Copying the complete mirror rack back makes the original rack [5,4,3,2,1]."
  causal_inference:
    visual_paradox: The original photo row stays untouched while a separate row forms in reverse order.
    constraint_question: "Why does each original photo move to the opposite-index slot of the second rack before any source card changes?"
    invariant_rule: Write each original value into the mirrored index of a temporary array, then copy that array back.
    code_mapping: for index, value := range nums { reversed[len(nums)-1-index] = value }
    counterfactual:
      scenario: Copy each photo into its original index on the second rack.
      consequence: Copying the rack back leaves the row unchanged.
  anchor:
    technique: Extra buffer copy
    performer: tya
    action: Tya copies one family photo into its mirrored slot on a second rack.
    apparatus: the sunlit family photo-card rack with two inward brass clips
    expression: The original photo row stays untouched while a separate row forms in reverse order.
  witness: null
  data:
    representation: "Two five-slot family photo racks, one original and one auxiliary mirror rack."
    input_sample: "[1,2,3,4,5]"
    solution_target: "[5,4,3,2,1]"
  worked_trace:
    input: "[1,2,3,4,5]"
    three_stages:
      - "Original rack is [1,2,3,4,5]; allocate five empty mirror slots."
      - "Cards 1 through 5 land at mirror positions 4 through 0, completing [5,4,3,2,1]."
      - "Copy all five mirror slots back; the original rack now reads [5,4,3,2,1]."
    expected_result: "[5,4,3,2,1]"
  visible_motion: Tya copies one family photo into its mirrored slot on a second rack.
  sensory_tells:
    - The crossing ribbon snaps taut.
    - Old photo-card paper dust rises from the clips.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
