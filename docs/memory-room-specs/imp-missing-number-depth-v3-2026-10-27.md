# Missing Number — a physical invariant

Missing Number uses Leo as the scene owner. the complete 0+1+2+3 balance holds six units, but removing present blocks 3,0,1 leaves the unseen value 2 without looking for a gap in order.

```yaml
room:
  problem: "imp-52-missing-number"
  id: "imp-missing-number-depth-v3-2026-10-27"
  source_room_id: "imp-52-missing-number"
  grammar: "v3.1"
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-missing-number-leo-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "The full range 0..n sums to n(n+1)/2; subtract each observed distinct number, leaving the unique missing value."
  setting: "sunlit-pantry-complete-number-basket"
  setting_line: "a sunlit family pantry with a 0-to-3 number basket, three present blocks 3,0,1, a total-weight balance, and a missing 2 socket"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "worn painted block edges"
    - "brass balance pivot scratches"
    - "flour dust in the pantry"
    - "pine basket weave"
    - "soft chalk on the total card"
  learner_inference:
    problem_name_question: "How can Leo recover the one missing number using only a complete total and the present values?"
    domain_question: "How can Leo recover the one missing number using only a complete total and the present values?"
    physical_evidence: "a sunlit family pantry with a 0-to-3 number basket, three present blocks 3,0,1, a total-weight balance, and a missing 2 socket"
    reveal: "Missing Number — Array Arithmetic"
  depth_layout:
    foreground: "A four-socket range board leaves only position two empty while the observed 0,1,3 blocks sit in a separate basket."
    midground: "Leo lifts the last observed block away from the balance."
    background: "A two-unit counterweight remains on the balance after the full-range total loses the observed values."
  code_recovery:
    - zone: "foreground"
      code_mapping: "remaining:=int64(len(a))*int64(len(a)+1)/2"
      visible_proof: "The four range sockets establish a complete total of six for 0..3."
    - zone: "midground"
      code_mapping: "for _,value:=range a { remaining-=int64(value) }"
      visible_proof: "Leo removes blocks 3, 0, and 1 from the balance."
    - zone: "background"
      code_mapping: "return int(remaining)"
      visible_proof: "Leo points to the unfilled 2 socket and a two-unit balance."
  causal_inference:
    visual_paradox: "the complete 0+1+2+3 balance holds six units, but removing present blocks 3,0,1 leaves the unseen value 2 without looking for a gap in order"
    constraint_question: "How can Leo recover the one missing number using only a complete total and the present values?"
    invariant_rule: "The full range 0..n sums to n(n+1)/2; subtract each observed distinct number, leaving the unique missing value."
    code_mapping: "remaining:=int64(len(a))*int64(len(a)+1)/2; for _,value:=range a { remaining-=int64(value) }; return int(remaining)"
    counterfactual:
      scenario: "What if Leo summed only the observed blocks and called that the answer?"
      consequence: "He would return four, the observed total, instead of the missing two."
  anchor:
    technique: "Gauss total minus observed values"
    performer: "leo"
    action: "Leo removes each present numbered block from the complete-range balance."
    apparatus: "a sunlit family pantry with a 0-to-3 number basket, three present blocks 3,0,1, a total-weight balance, and a missing 2 socket"
    expression: "the complete 0+1+2+3 balance holds six units, but removing present blocks 3,0,1 leaves the unseen value 2 without looking for a gap in order"
  witness: null
  data:
    representation: "a sunlit family pantry with a 0-to-3 number basket, three present blocks 3,0,1, a total-weight balance, and a missing 2 socket"
    input_sample: "nums=[3,0,1]"
    solution_target: "2"
  visible_motion: "Leo lifts the last observed number block as the two-unit counterweight remains on the scale."
  sensory_tells:
    - "Each present block makes a small wooden tap as it leaves the balance."
    - "The two-unit remainder steadies the brass needle."
  event_effects:
    - event: "Read the missing remainder"
      evidence: "Leo points to the unfilled 2 socket and a two-unit balance."
      effect: "The leftover total is the sole missing range value."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The trace carries the exact catalog input and output while the balance and missing socket make the remainder visible.
