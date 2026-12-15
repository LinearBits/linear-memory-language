# prep-arrays-rotate-array — 2nd solution (Extra buffer rotation)

This published room uses the [1st solution room](arrays-rotate-array-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-rotate-array
  id: arrays-rotate-array-solution-2-v3-2026-10-28
  source_room_id: arrays-rotate-array-depth-v3-2026-10-27
  source_problem_id: prep-arrays-rotate-array
  source_solution_approach_id: extra-buffer-copy
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-rotate-array-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n) auxiliary"
    friction_model: "After one modulo guard, every jar crosses once to its wrapped offset in a second seven-slot row and once back to the original row."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the long spice-jar pantry with three connected reversal rails
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How did the old end of the spice row become its beginning?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: One circular offset moves every jar to a new position without reversing any segment.
    reveal: prep-arrays-rotate-array — Extra buffer rotation
  depth_layout:
    foreground: An empty shelf cannot take a modulo; otherwise one offset fits within the row.
    midground: Each original jar feeds exactly one wrapped temporary slot.
    background: The filled offset row replaces the original shelf.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Guard and normalize
        code_mapping: n := len(nums); if n == 0 { return }; k %= n
        visible_proof: An empty shelf cannot take a modulo; otherwise one offset fits within the row.
        handoff: "For seven jars, k=3 remains 3 after modulo; the empty-row guard prevents dividing by zero."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Place in the shifted row
        code_mapping: rotated := make([]int, n); for index, value := range nums { rotated[(index+k)%n] = value }
        visible_proof: Each original jar feeds exactly one wrapped temporary slot.
        handoff: "Each source index i lands at auxiliary (i+3)%7; after all placements the auxiliary row is [5,6,7,1,2,3,4]."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Copy the row back
        code_mapping: copy(nums, rotated)
        visible_proof: The filled offset row replaces the original shelf.
        handoff: "Copy the filled auxiliary row back; the source becomes [5,6,7,1,2,3,4]."
  causal_inference:
    visual_paradox: One circular offset moves every jar to a new position without reversing any segment.
    constraint_question: "Why does placing each jar at its wrapped offset preserve the original order after a right rotation?"
    invariant_rule: Normalize k modulo n, place each item at (i+k)%n in a temporary array, then copy back; guard empty input.
    code_mapping: rotated := make([]int, n); for index, value := range nums { rotated[(index+k)%n] = value }
    counterfactual:
      scenario: Use k directly as an array offset without reducing it modulo n.
      consequence: A large shift can target a slot beyond the temporary row.
  anchor:
    technique: Extra buffer rotation
    performer: leo
    action: Leo places one spice jar into its shifted slot on a second row.
    apparatus: the long spice-jar pantry with three connected reversal rails
    expression: One circular offset moves every jar to a new position without reversing any segment.
  witness: null
  data:
    representation: "Two seven-slot spice-jar rails, one source and one auxiliary row with a three-slot circular offset."
    input_sample: "[1,2,3,4,5,6,7], k=3"
    solution_target: "[5,6,7,1,2,3,4]"
  worked_trace:
    input: "[1,2,3,4,5,6,7], k=3"
    three_stages:
      - "n=7 and k=3; the source begins [1,2,3,4,5,6,7]."
      - "Jar 1 moves from slot 0 to slot 3 and jar 5 from slot 4 to slot 0; all seven offset placements fill [5,6,7,1,2,3,4]."
      - "Copy seven auxiliary slots back to the source to complete the right rotation."
    expected_result: "[5,6,7,1,2,3,4]"
  visible_motion: Leo places one spice jar into its shifted slot on a second row.
  sensory_tells:
    - The brass jar clips chime as a segment turns.
    - Cinnamon dust hangs in the window light.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
