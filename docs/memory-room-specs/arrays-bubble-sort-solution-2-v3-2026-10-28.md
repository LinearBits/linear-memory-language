# bubble-sort — 2nd solution (Cocktail shaker passes)

This published room uses the [1st solution room](arrays-bubble-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: bubble-sort
  id: arrays-bubble-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-bubble-sort-depth-v3-2026-10-27
  source_problem_id: bubble-sort
  source_solution_approach_id: cocktail-shaker-passes
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-bubble-sort-solution-2-v5-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²) worst; O(n) best"
    space: "O(1)"
    friction_model: "The brass rocker walks the unfinished shelf forward and backward as both fences close; a quiet pass stops immediately."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family jam pantry with a brass two-slot rocker and finished right shelf
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does one jar repeatedly move to the shelf's far end?
    domain_question: "Which sort sweeps adjacent pairs in both directions and stops after no swap?"
    physical_evidence: One pass finishes a large jar on the right and the return pass finishes a small jar on the left.
    reveal: bubble-sort — Cocktail shaker passes
  depth_layout:
    foreground: Finished small and large shelves close in from opposite ends.
    midground: Only adjacent out-of-order jars trade places.
    background: The return sweep carries a small jar left before both fences advance.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Fence the unfinished span
        code_mapping: left,right:=0,len(nums)-1; for left<right { swapped:=false
        visible_proof: Finished small and large shelves close in from opposite ends.
        handoff: "Set left=0 and right=5; the unfinished interval is the only place a jar may move."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Sweep forward
        code_mapping: for index:=left; index<right; index++ { if nums[index]>nums[index+1] { nums[index],nums[index+1]=nums[index+1],nums[index]; swapped=true } }
        visible_proof: Only adjacent out-of-order jars trade places.
        handoff: "The forward pass pushes 9 right, and the return pass moves 1 left while recording any swap."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Shrink both ends
        code_mapping: right--; for index:=right; index>left; index-- { if nums[index-1]>nums[index] { nums[index-1],nums[index]=nums[index],nums[index-1]; swapped=true } }; left++; if !swapped { return }
        visible_proof: The return sweep carries a small jar left before both fences advance.
        handoff: "After each pair of passes both fences close; if neither pass swapped, the ordered row returns."
  causal_inference:
    visual_paradox: One pass finishes a large jar on the right and the return pass finishes a small jar on the left.
    constraint_question: "Why do both outer shelf ends become final after a forward and backward adjacent sweep?"
    invariant_rule: Sweep adjacent pairs forward and backward, shrinking both boundaries after each bidirectional pass.
    code_mapping: right--; for index:=right; index>left; index-- { if nums[index-1]>nums[index] { nums[index-1],nums[index]=nums[index],nums[index-1]; swapped=true } }; left++; if !swapped { return }
    counterfactual:
      scenario: Stop after the forward sweep and claim both ends are finished.
      consequence: A small jar can remain inside the row instead of reaching the left fence.
  anchor:
    technique: Cocktail shaker passes
    performer: bruno
    action: Bruno swaps one small jam jar backward while both finished shelf ends remain fenced.
    apparatus: the family jam pantry with a brass two-slot rocker and finished right shelf
    expression: One pass finishes a large jar on the right and the return pass finishes a small jar on the left.
  witness: null
  data:
    representation: the family jam pantry with a brass two-slot rocker and finished right shelf
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  worked_trace:
    input: "[5,2,8,1,9,3]"
    three_stages:
      - "Start [5,2,8,1,9,3] with left=0, right=5 and swapped=false."
      - "The forward pass gives [2,5,1,8,3,9]; the backward pass brings 1 to the left."
      - "Fences shrink; later passes yield [1,2,3,5,8,9], and a quiet pass exits."
    expected_result: "[1,2,3,5,8,9]"
  visible_motion: Bruno swaps one small jam jar backward while both finished shelf ends remain fenced.
  sensory_tells:
    - The brass rocker rings on contact.
    - Fine flour dust shivers on the pine shelf.
  event_effects: []
  trap: At a peripheral boarded hatch, Destiny urges a needless new sweep after a full forward-and-backward pass moved no jar; swapped=false must return.
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
