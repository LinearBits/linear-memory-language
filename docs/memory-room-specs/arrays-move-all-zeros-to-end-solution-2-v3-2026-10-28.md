# prep-arrays-move-all-zeros-to-end — 2nd solution (Stable buffer rewrite)

This published room uses the [1st solution room](arrays-move-all-zeros-to-end-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-move-all-zeros-to-end
  id: arrays-move-all-zeros-to-end-solution-2-v3-2026-10-28
  source_room_id: arrays-move-all-zeros-to-end-depth-v3-2026-10-27
  source_problem_id: prep-arrays-move-all-zeros-to-end
  source_solution_approach_id: stable-buffer-rewrite
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-move-all-zeros-to-end-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n) auxiliary"
    friction_model: "One pass copies the four nonzero marbles into a separate seven-slot tray, then a second pass rewrites the source and fills three zero slots."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family marble tray with colored live marbles, dull zero plugs, and a compact front run
  setting_line: the family marble tray with colored live marbles, dull zero plugs, and a compact front run
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: How can colored marbles keep their order while cork plugs collect at the back?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: Live marbles preserve their order while all dull zero plugs vanish until the final refill.
    reveal: prep-arrays-move-all-zeros-to-end — Stable buffer rewrite
  depth_layout:
    foreground: A separate tray receives only colored marbles in encounter order.
    midground: The original tray receives the compact colored run.
    background: Dull plugs occupy only slots after the last live marble.
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Collect nonzero marbles
        code_mapping: nonZeros := make([]int, 0, len(nums)); for _, value := range nums { if value != 0 { nonZeros = append(nonZeros, value) } }
        visible_proof: A separate tray receives only colored marbles in encounter order.
        handoff: "After scanning [0,3,0,5,1,0,2], the auxiliary tray contains [3,5,1,2]; copying may begin only after its encounter order is complete."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Rewrite the front
        code_mapping: copy(nums, nonZeros)
        visible_proof: The original tray receives the compact colored run.
        handoff: "The original row now starts [3,5,1,2], but positions 4 through 6 still contain stale values and must be set to zero."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Fill the tail with zero
        code_mapping: for index := len(nonZeros); index < len(nums); index++ { nums[index] = 0 }
        visible_proof: Dull plugs occupy only slots after the last live marble.
        handoff: "After positions 4 through 6 become zero, the original row is [3,5,1,2,0,0,0]."
  causal_inference:
    visual_paradox: Live marbles preserve their order while all dull zero plugs vanish until the final refill.
    constraint_question: "Why must the separate tray accept only nonzero marbles before the original row is rewritten?"
    invariant_rule: Collect nonzeros into an auxiliary buffer, copy them back in order, then fill the remaining positions with zeros.
    code_mapping: copy(nums, nonZeros)
    counterfactual:
      scenario: Copy zero plugs into the nonzero buffer.
      consequence: The zeros stay between live marbles and the compact order is lost.
  anchor:
    technique: Stable buffer rewrite
    performer: h
    action: H carries the next colored marble into a separate ordered buffer tray.
    apparatus: the family marble tray with colored live marbles, dull zero plugs, and a compact front run
    expression: Live marbles preserve their order while all dull zero plugs vanish until the final refill.
  witness: null
  data:
    representation: "Two seven-slot marble trays: the original mixed row and an auxiliary ordered row for nonzero marbles."
    input_sample: nums=[0,3,0,5,1,0,2]
    solution_target: "[3,5,1,2,0,0,0]"
  worked_trace:
    input: nums=[0,3,0,5,1,0,2]
    three_stages:
      - "Scan seven source slots; append 3,5,1,2 to the auxiliary tray, leaving the source unchanged."
      - "Copy the four auxiliary values into source slots 0 through 3; the last three source slots remain stale."
      - "Fill source slots 4,5,6 with zero; final source is [3,5,1,2,0,0,0]."
    expected_result: "[3,5,1,2,0,0,0]"
  visible_motion: H carries the next colored marble into a separate ordered buffer tray.
  sensory_tells:
    - A glass marble clinks in its cubby.
    - Dry wood dust follows the sliding marble.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
