# prep-arrays-find-duplicate-number — 2nd solution (Hash set lookup)

This published room uses the [1st solution room](arrays-find-duplicate-number-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-find-duplicate-number
  id: arrays-find-duplicate-number-solution-2-v3-2026-10-28
  source_room_id: arrays-find-duplicate-number-depth-v3-2026-10-27
  source_problem_id: prep-arrays-find-duplicate-number
  source_solution_approach_id: hash-set-lookup
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-find-duplicate-number-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n) average"
    space: "O(n)"
    friction_model: "One green train-token aisle is crossed once; each seen-set lookup reaches a nearby cubby on average."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family toy train track with six ordered tokens and a separate seen-value cubby rack
  setting_line: the family toy train track with six ordered tokens and a separate seen-value cubby rack
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which train token value appears a second time in the arriving row?
    domain_question: "Which seen-set method returns the first repeated value?"
    physical_evidence: A repeated train token rings the bell immediately without two runners meeting on the track.
    reveal: prep-arrays-find-duplicate-number — Hash set lookup
  depth_layout:
    foreground: The separate rack starts empty while the train row stays fixed.
    midground: An occupied cubby proves that the arriving value appeared earlier.
    background: Only a first arrival receives a new seen marker.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Open seen cubbies
        code_mapping: seen := map[int]bool{}
        visible_proof: The separate rack starts empty while the train row stays fixed.
        handoff: "The seen rack is empty; inspect each arriving value before adding its marker."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Check before storing
        code_mapping: for _, value := range nums { if seen[value] { return value }
        visible_proof: An occupied cubby proves that the arriving value appeared earlier.
        handoff: "Values 4,2,3,5 occupy four cubbies; the next value 3 hits an occupied one and returns."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Record a new value
        code_mapping: seen[value] = true }
        visible_proof: Only a first arrival receives a new seen marker.
        handoff: "First arrivals add markers only after a failed lookup; the repeated 3 ends the scan."
  causal_inference:
    visual_paradox: A repeated train token rings the bell immediately without two runners meeting on the track.
    constraint_question: "Why does the second train token 3 stop at an already occupied cubby?"
    invariant_rule: Track each visited value in a set; the first value already present is the duplicate.
    code_mapping: for _, value := range nums { if seen[value] { return value }
    counterfactual:
      scenario: Mark a token before checking whether its cubby is occupied.
      consequence: A first arrival appears repeated immediately and can be returned incorrectly.
  anchor:
    technique: Hash set lookup
    performer: link
    action: Link checks the arriving train token against an already occupied seen cubby.
    apparatus: the family toy train track with six ordered tokens and a separate seen-value cubby rack
    expression: A repeated train token rings the bell immediately without two runners meeting on the track.
  witness: null
  data:
    representation: the family toy train track with six ordered tokens and a separate seen-value cubby rack
    input_sample: nums=[4,2,3,5,3,1]
    solution_target: "3"
  worked_trace:
    input: nums=[4,2,3,5,3,1]
    three_stages:
      - "The separate seen rack starts empty before reading [4,2,3,5,3,1]."
      - "Tokens 4,2,3,5 fill four cubbies; the fifth token is another 3."
      - "The occupied 3 cubby triggers return 3 before that token is stored."
    expected_result: "3"
  visible_motion: Link checks the arriving train token against an already occupied seen cubby.
  sensory_tells:
    - Clockwork wheels carry a small vibration blur.
    - Wood shavings linger around the loop entrance.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
