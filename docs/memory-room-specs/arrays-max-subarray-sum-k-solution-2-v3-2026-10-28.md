# max-subarray-sum-k — 2nd solution (Prefix-sum window query)

This published room uses the [1st solution room](arrays-max-subarray-sum-k-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: max-subarray-sum-k
  id: arrays-max-subarray-sum-k-solution-2-v3-2026-10-28
  source_room_id: arrays-max-subarray-sum-k-depth-v3-2026-10-27
  source_problem_id: max-subarray-sum-k
  source_solution_approach_id: prefix-sum-window-query
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-max-subarray-sum-k-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Build one extra cumulative-total row, then compare each pair of boundary bowls in one linear pass."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which consecutive fixed-size group gives the best total?
    domain_question: "Which fixed-window method stores a cumulative row and subtracts two boundary totals?"
    physical_evidence: The meals between two brass totals are weighed without touching any of their cubbies.
    reveal: max-subarray-sum-k — Prefix-sum window query
  depth_layout:
    foreground: An extra row records the sum through every breakfast cubby.
    midground: Only the two bowls at the window boundaries feed the scale.
    background: The peak latch stores the greatest exact-k total.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Store cumulative totals
        code_mapping: if k<=0 || k>len(values) { return 0 }; prefix:=make([]int,len(values)+1); for index,value:=range values { prefix[index+1]=prefix[index]+value }; best:=prefix[k]
        visible_proof: An extra row records the sum through every breakfast cubby.
        handoff: "All eight prefix totals are stored, so a length-three tray needs no interior recount."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Subtract boundary totals
        code_mapping: for end:=k+1; end<=len(values); end++ { windowSum:=prefix[end]-prefix[end-k]
        visible_proof: Only the two bowls at the window boundaries feed the scale.
        handoff: "For end=7, subtract prefix[4]=9 from prefix[7]=21 to get the window [3,2,7] total 12."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep the heaviest tray
        code_mapping: if windowSum>best { best=windowSum } }; return best
        visible_proof: The peak latch stores the greatest exact-k total.
        handoff: "The 12-unit window exceeds earlier complete windows, so the best latch holds 12."
  causal_inference:
    visual_paradox: The meals between two brass totals are weighed without touching any of their cubbies.
    constraint_question: "Why do just two stored boundary totals reveal an entire exact-width meal tray?"
    invariant_rule: A length-k window ending at end is prefix[end] minus prefix[end-k]; keep the largest result.
    code_mapping: windowSum:=prefix[end]-prefix[end-k]
    counterfactual:
      scenario: Subtract the prefix before end-k instead of at end-k.
      consequence: The scale includes one extra cubby and no longer measures exactly k values.
  anchor:
    technique: Prefix-sum window query
    performer: leo
    action: Leo subtracts two stored breakfast totals to weigh one exact-width tray.
    apparatus: the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail
    expression: The meals between two brass totals are weighed without touching any of their cubbies.
  witness: null
  data:
    representation: the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail
    input_sample: values=[2,1,5,1,3,2,7,1], k=3
    solution_target: maximum sum 12
  worked_trace:
    input: values=[2,1,5,1,3,2,7,1], k=3
    three_stages:
      - "Input [2,1,5,1,3,2,7,1] produces prefix [0,2,3,8,9,12,14,21,22]."
      - "The length-three window ending at index 6 has total 21-9=12."
      - "The maximum exact-three total is 12."
    expected_result: maximum sum 12
  visible_motion: Leo subtracts two stored breakfast totals to weigh one exact-width tray.
  sensory_tells:
    - Breakfast steam curls from the new parcel.
    - Tray wheels rasp through pine dust.
  event_effects: []
  trap: At a peripheral boarded pantry hatch, Destiny offers an empty or overlong tray; the reference returns 0 before indexing prefix[k] when k<=0 or k>len(values).
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
