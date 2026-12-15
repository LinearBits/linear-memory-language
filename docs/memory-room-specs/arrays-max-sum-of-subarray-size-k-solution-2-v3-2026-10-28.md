# prep-arrays-max-sum-of-subarray-size-k — 2nd solution (Brute-force windows)

This published room uses the [1st solution room](arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-max-sum-of-subarray-size-k
  id: arrays-max-sum-of-subarray-size-k-solution-2-v3-2026-10-28
  source_room_id: arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27
  source_problem_id: prep-arrays-max-sum-of-subarray-size-k
  source_solution_approach_id: brute-force-windows
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-max-sum-of-subarray-size-k-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(nk)"
    space: "O(1)"
    friction_model: "For each frame start, every one of k baskets is recounted; repeated visits make an orange start-by-offset grid."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch
  setting_line: the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which fixed-size adjacent fruit group weighs the most?
    domain_question: "Which brute-force window scan recounts all k values for each start?"
    physical_evidence: Neighboring frames share most baskets, yet the scale recounts the whole group each time.
    reveal: prep-arrays-max-sum-of-subarray-size-k — Brute-force windows
  depth_layout:
    foreground: Each candidate covers exactly k consecutive baskets.
    midground: The scale visits every basket even if the previous frame used it.
    background: The peak latch holds the largest finished window total.
  implementation_sequence:
    performer: ben
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Place a fixed frame
        code_mapping: for start := 0; start+k <= len(nums); start++ { sum := 0
        visible_proof: Each candidate covers exactly k consecutive baskets.
        handoff: "Place a frame over exactly four consecutive baskets and reset its sum to zero."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Recount all k baskets
        code_mapping: for i := start; i < start+k; i++ { sum += nums[i] }
        visible_proof: The scale visits every basket even if the previous frame used it.
        handoff: "At the final start, recount values 3,1,0,20 from scratch to get 24."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep the heaviest
        code_mapping: if sum > best { best = sum } }; return best
        visible_proof: The peak latch holds the largest finished window total.
        handoff: "Compare each finished four-basket sum; 24 beats earlier totals and is returned."
  causal_inference:
    visual_paradox: Neighboring frames share most baskets, yet the scale recounts the whole group each time.
    constraint_question: "Why does the last four-basket frame weigh 24 even though earlier baskets were weighed before?"
    invariant_rule: For every valid length-k start, sum its k values from scratch and keep the largest total.
    code_mapping: for i := start; i < start+k; i++ { sum += nums[i] }
    counterfactual:
      scenario: Weigh only the first length-k frame.
      consequence: A heavier later frame is never considered.
  anchor:
    technique: Brute-force windows
    performer: ben
    action: Ben weighs every fruit in one fixed-width picnic frame afresh.
    apparatus: the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch
    expression: Neighboring frames share most baskets, yet the scale recounts the whole group each time.
  witness: null
  data:
    representation: the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch
    input_sample: nums=[1,4,2,10,2,3,1,0,20]; k=4
    solution_target: "24"
  worked_trace:
    input: nums=[1,4,2,10,2,3,1,0,20]; k=4
    three_stages:
      - "Input [1,4,2,10,2,3,1,0,20] has k=4; each frame covers four positions."
      - "Earlier window sums are 17,18,17,16,6; the final [3,1,0,20] sums to 24."
      - "The best latch finishes at 24 and the function returns 24."
    expected_result: "24"
  visible_motion: Ben weighs every fruit in one fixed-width picnic frame afresh.
  sensory_tells:
    - Fruit brushes the timber frame.
    - The brass weight cup trembles.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
