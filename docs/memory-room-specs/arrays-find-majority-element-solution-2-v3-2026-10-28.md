# prep-arrays-find-majority-element — 2nd solution (Frequency map)

This published room uses the [1st solution room](arrays-find-majority-element-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-find-majority-element
  id: arrays-find-majority-element-solution-2-v3-2026-10-28
  source_room_id: arrays-find-majority-element-depth-v3-2026-10-27
  source_problem_id: prep-arrays-find-majority-element
  source_solution_approach_id: frequency-map
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-find-majority-element-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n) average"
    space: "O(n)"
    friction_model: "One green ballot aisle is scanned once; each ballot reaches its color cubby at arm length."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family ballot table with a seven-token row, separate candidate count cubbies, and a strict-majority bell
  setting_line: the family ballot table with a seven-token row, separate candidate count cubbies, and a strict-majority bell
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which ballot value occurs more than half the time?
    domain_question: "Which frequency-map method detects a count strictly above half the ballot row?"
    physical_evidence: The final 2 adds a fourth peg to its own cubby and rings the bell above the half-of-seven mark.
    reveal: prep-arrays-find-majority-element — Frequency map
  depth_layout:
    foreground: Each ballot color has its own count space.
    midground: Only the cubby for the current ballot gains one peg.
    background: The bell rings only above half the total ballot count.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Prepare candidate cubbies
        code_mapping: counts := map[int]int{}
        visible_proof: Each ballot color has its own count space.
        handoff: "Two candidate cubbies begin at zero; count each of the seven ballots."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Count each arrival
        code_mapping: for _, value := range nums { counts[value]++
        visible_proof: Only the cubby for the current ballot gains one peg.
        handoff: "After six ballots, counts are 2:3 and 1:3; neither exceeds half of seven."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Cross the majority line
        code_mapping: if counts[value] > len(nums)/2 { return value } }
        visible_proof: The bell rings only above half the total ballot count.
        handoff: "The last 2 makes count[2]=4, which exceeds 7/2; return 2."
  causal_inference:
    visual_paradox: The final 2 adds a fourth peg to its own cubby and rings the bell above the half-of-seven mark.
    constraint_question: "Why does the final pink ballot trigger the bell only after its count reaches four?"
    invariant_rule: Increment a frequency map and return a value as soon as its count exceeds n/2.
    code_mapping: for _, value := range nums { counts[value]++
    counterfactual:
      scenario: Ring the bell at exactly half the ballots.
      consequence: A tied candidate is accepted even though a strict majority requires more than half.
  anchor:
    technique: Frequency map
    performer: tya
    action: Tya adds a pink ballot tally that passes the half-length threshold.
    apparatus: the family ballot table with a seven-token row, separate candidate count cubbies, and a strict-majority bell
    expression: The final 2 adds a fourth peg to its own cubby and rings the bell above the half-of-seven mark.
  witness: null
  data:
    representation: the family ballot table with a seven-token row, separate candidate count cubbies, and a strict-majority bell
    input_sample: nums=[2,2,1,1,1,2,2]
    solution_target: "2"
  worked_trace:
    input: nums=[2,2,1,1,1,2,2]
    three_stages:
      - "The seven-ballot row is [2,2,1,1,1,2,2] with an empty count cabinet."
      - "After six arrivals both candidates have three tallies."
      - "The final 2 raises its tally to four, above half of seven; result 2."
    expected_result: "2"
  visible_motion: Tya adds a pink ballot tally that passes the half-length threshold.
  sensory_tells:
    - The majority bell gives a soft brass chime.
    - Felt fibers float from the counted ballots.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
