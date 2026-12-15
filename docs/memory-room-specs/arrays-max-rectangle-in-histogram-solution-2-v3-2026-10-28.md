# prep-arrays-max-rectangle-in-histogram — 2nd solution (Expand around each bar)

This published room uses the [1st solution room](histogram-max-rectangle-implementation-depth-v2-2026-10-26.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-max-rectangle-in-histogram
  id: arrays-max-rectangle-in-histogram-solution-2-v3-2026-10-28
  source_room_id: histogram-max-rectangle-implementation-depth-v2
  source_problem_id: prep-arrays-max-rectangle-in-histogram
  source_solution_approach_id: expand-around-each-bar
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-max-rectangle-in-histogram-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²)"
    space: "O(1)"
    friction_model: "Each candidate center expands across adjacent bars in an orange center-by-boundary cross-grid."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the sunlit market pantry with three equal-width crate stacks and one broad measuring canvas
  setting_line: |
    A market pantry has three neighboring stacks of equal-width produce crates, low in the middle and taller at each side. Dex fixes one stack height, then stretches an amber measuring canvas left and right across every neighbor at least that tall.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: What is the largest rectangular canvas that fits across the three crate stacks?
    domain_question: "Which center-expansion method fixes one bar as height and widens only across bars at least that tall?"
    physical_evidence: One selected bar dictates a broad rectangle height while its width grows in both directions.
    reveal: prep-arrays-max-rectangle-in-histogram — Expand around each bar
  depth_layout:
    foreground: The current bar fixes the roof height of one candidate rectangle.
    midground: Both edges stop before any shorter neighboring bar.
    background: The measured width times fixed height challenges the best-area plaque.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Choose a limiting bar
        code_mapping: for center, height := range heights { left, right := center, center
        visible_proof: The current bar fixes the roof height of one candidate rectangle.
        handoff: "At center index 1, height one fixes the candidate canvas roof."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Expand while tall enough
        code_mapping: for left > 0 && heights[left-1] >= height { left-- }; for right+1 < len(heights) && heights[right+1] >= height { right++ }
        visible_proof: Both edges stop before any shorter neighboring bar.
        handoff: "Both neighboring bars have height two, so expansion reaches indices 0 and 2."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Compare area
        code_mapping: area := height * (right-left+1); if area > best { best = area } }; return best
        visible_proof: The measured width times fixed height challenges the best-area plaque.
        handoff: "Width three times height one gives area three; compare against best and return 3."
  causal_inference:
    visual_paradox: One selected bar dictates a broad rectangle height while its width grows in both directions.
    constraint_question: "Why can a height-one canvas span all three crates but a taller canvas cannot?"
    invariant_rule: Treat each bar as the limiting height, expand while neighboring bars are at least that tall, and keep the largest height-times-width.
    code_mapping: for left > 0 && heights[left-1] >= height { left-- }; for right+1 < len(heights) && heights[right+1] >= height { right++ }
    counterfactual:
      scenario: Stop expanding at a neighbor of equal height.
      consequence: An equal-height bar that could support the same roof is omitted and the area is understated.
  anchor:
    technique: Expand around each bar
    performer: dex
    action: Dex stretches one rectangle from a fixed bar until a shorter bar blocks it.
    apparatus: |
      three equal-width produce-crate stacks, two width handles, and amber measuring canvas
    expression: One selected bar dictates a broad rectangle height while its width grows in both directions.
  witness: null
  data:
    representation: |
      three neighboring produce-crate stacks with exact heights in the trace and one largest fitting canvas
    input_sample: heights=[2,1,2]
    solution_target: area 3
  worked_trace:
    input: heights=[2,1,2]
    three_stages:
      - "Crate heights [2,1,2] place the limiting height-one bar in the middle."
      - "Expanding from center 1 includes both height-two neighbors, spanning width three."
      - "Area 1×3=3 is the largest rectangle for this sample."
    expected_result: area 3
  visible_motion: Dex stretches one rectangle from a fixed bar until a shorter bar blocks it.
  sensory_tells:
    - |
      The left canvas handle trembles at the selected roof height.
    - |
      Cedar dust rests across the full-width canvas edge where it meets the crates.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
