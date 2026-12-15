# prep-arrays-trap-rain-water — 2nd solution (Prefix/suffix maxima)

This published room uses the [1st solution room](arrays-trap-rain-water-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-trap-rain-water
  id: arrays-trap-rain-water-solution-2-v3-2026-10-28
  source_room_id: arrays-trap-rain-water-depth-v3-2026-10-27
  source_problem_id: prep-arrays-trap-rain-water
  source_solution_approach_id: prefix-suffix-maxima
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-trap-rain-water-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n) for two maxima arrays"
    friction_model: "A left pass and a right pass fill two six-slot height rails; a third pass measures each basin against the lower stored boundary."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the household rooftop gutter with uneven clay blocks and separate trapped puddles
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do separate valleys between roof blocks hold rain?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: Each low roof pocket fills to the lower of two stored wall heights without inward pointers.
    reveal: prep-arrays-trap-rain-water — Prefix/suffix maxima
  depth_layout:
    foreground: One upper rail records the tallest wall seen from the left at each gutter block.
    midground: A second upper rail records the tallest wall seen from the right.
    background: The lower stored wall determines water above this block.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Store left maxima
        code_mapping: n := len(height); if n == 0 { return 0 }; leftMax := make([]int,n); rightMax := make([]int,n); leftMax[0] = height[0]; for index := 1; index < n; index++ { leftMax[index] = leftMax[index-1]; if height[index] > leftMax[index] { leftMax[index] = height[index] } }
        visible_proof: One upper rail records the tallest wall seen from the left at each gutter block.
        handoff: "For [4,2,0,3,2,5], the left-max rail becomes [4,4,4,4,4,5] before the right pass begins."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Store right maxima
        code_mapping: rightMax[n-1] = height[n-1]; for index := n-2; index >= 0; index-- { rightMax[index] = rightMax[index+1]; if height[index] > rightMax[index] { rightMax[index] = height[index] } }
        visible_proof: A second upper rail records the tallest wall seen from the right.
        handoff: "The right-max rail becomes [5,5,5,5,5,5]; each basin now has both boundaries available."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Add bounded water
        code_mapping: water := 0; for index, value := range height { boundary := leftMax[index]; if rightMax[index] < boundary { boundary = rightMax[index] }; water += boundary-value }; return water
        visible_proof: The lower stored wall determines water above this block.
        handoff: "Per-block trapped water is [0,2,4,1,2,0], totaling 9 units."
  causal_inference:
    visual_paradox: Each low roof pocket fills to the lower of two stored wall heights without inward pointers.
    constraint_question: "Why does the lower of the stored left and right walls set the waterline above each roof block?"
    invariant_rule: Precompute tallest walls from both directions; water above each bar is min(leftMax[i], rightMax[i]) minus height[i].
    code_mapping: rightMax[n-1] = height[n-1]; for index := n-2; index >= 0; index-- { rightMax[index] = rightMax[index+1]; if height[index] > rightMax[index] { rightMax[index] = height[index] } }
    counterfactual:
      scenario: Use the higher stored wall rail above a basin.
      consequence: Water spills over the lower side, so the basin is counted too full.
  anchor:
    technique: Prefix/suffix maxima
    performer: bruno
    action: Bruno reads stored tallest-left and tallest-right wall rails above one gutter basin.
    apparatus: the household rooftop gutter with uneven clay blocks and separate trapped puddles
    expression: Each low roof pocket fills to the lower of two stored wall heights without inward pointers.
  witness: null
  data:
    representation: "Six clay roof blocks with separate six-slot left-max and right-max rails above them."
    input_sample: heights=[4,2,0,3,2,5]
    solution_target: 9 units trapped
  worked_trace:
    input: heights=[4,2,0,3,2,5]
    three_stages:
      - "Scan left to right to store leftMax=[4,4,4,4,4,5]."
      - "Scan right to left to store rightMax=[5,5,5,5,5,5]."
      - "Take min(leftMax,rightMax)-height at each of six blocks: [0,2,4,1,2,0], sum=9."
    expected_result: 9 units trapped
  visible_motion: Bruno reads stored tallest-left and tallest-right wall rails above one gutter basin.
  sensory_tells:
    - Rain drips into a copper bowl below the gutter.
    - Wet clay shines with cool condensation.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
