# prep-arrays-find-duplicate-and-missing — 2nd solution (Frequency counting)

This published room uses the [1st solution room](arrays-find-duplicate-and-missing-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-find-duplicate-and-missing
  id: arrays-find-duplicate-and-missing-solution-2-v3-2026-10-28
  source_room_id: arrays-find-duplicate-and-missing-depth-v3-2026-10-27
  source_problem_id: prep-arrays-find-duplicate-and-missing
  source_solution_approach_id: frequency-counting
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-find-duplicate-and-missing-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "One green delivery aisle is traversed once; an arm-reach count cubby stores each expected shirt motif."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family team-shirt sorting bench with five expected motif count cubbies and the delivered jerseys
  setting_line: the family team-shirt sorting bench with five expected motif count cubbies and the delivered jerseys
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which shirt identity was delivered twice, and which never arrived?
    domain_question: "Which counting-array method distinguishes a duplicated value from an absent one?"
    physical_evidence: One motif cubby has two tallies while another remains empty, although the delivered shirts stay untouched.
    reveal: prep-arrays-find-duplicate-and-missing — Frequency counting
  depth_layout:
    foreground: There is one count slot for every expected team motif.
    midground: Each jersey adds one tally to its own motif cubby.
    background: The doubled and empty cubbies identify the two answers.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Prepare expected cubbies
        code_mapping: counts := make([]int, len(nums)+1)
        visible_proof: There is one count slot for every expected team motif.
        handoff: "Five expected cubbies are empty, so each delivered jersey can add exactly one tally."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Count delivered shirts
        code_mapping: for _, value := range nums { counts[value]++ }
        visible_proof: Each jersey adds one tally to its own motif cubby.
        handoff: "After [3,1,3,4,5], counts for 1..5 are [1,0,2,1,1]; the scan can now distinguish two from zero."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Read two and zero
        code_mapping: for value := 1; value <= len(nums); value++ { if counts[value] == 2 { duplicate = value }; if counts[value] == 0 { missing = value } }
        visible_proof: The doubled and empty cubbies identify the two answers.
        handoff: "The count of 3 is two and the count of 2 is zero; return duplicate 3 before missing 2."
  causal_inference:
    visual_paradox: One motif cubby has two tallies while another remains empty, although the delivered shirts stay untouched.
    constraint_question: "Why does the occupied soccer cubby have two tallies while the star cubby stays empty?"
    invariant_rule: Count each value from 1 through n; the value with count two is duplicated and the value with count zero is missing.
    code_mapping: for _, value := range nums { counts[value]++ }
    counterfactual:
      scenario: Build count cubbies only through n-1.
      consequence: The expected value n has no place to be counted, so its absence or duplication cannot be read.
  anchor:
    technique: Frequency counting
    performer: bruno
    action: Bruno drops a second identical shirt tally into its occupied motif cubby.
    apparatus: the family team-shirt sorting bench with five expected motif count cubbies and the delivered jerseys
    expression: One motif cubby has two tallies while another remains empty, although the delivered shirts stay untouched.
  witness: null
  data:
    representation: the family team-shirt sorting bench with five expected motif count cubbies and the delivered jerseys
    input_sample: nums=[3,1,3,4,5]
    solution_target: (3,2)
  worked_trace:
    input: nums=[3,1,3,4,5]
    three_stages:
      - "Cubbies for expected values 1 through 5 start at zero."
      - "Scanning delivered 3,1,3,4,5 produces counts [1,0,2,1,1]."
      - "The count-two cubby is 3 and the count-zero cubby is 2; result (3,2)."
    expected_result: (3,2)
  visible_motion: Bruno drops a second identical shirt tally into its occupied motif cubby.
  sensory_tells:
    - A count peg visibly trembles when the second 3 arrives.
    - Loose shirt lint floats over the unmatched trays.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
