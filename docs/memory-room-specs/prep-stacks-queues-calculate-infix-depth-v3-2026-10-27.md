# Calculate Infix — a physical invariant

Calculate Infix uses Leo as the scene owner. 2+3*4-6/2 looks sequential, but left-to-right evaluation would ignore the stronger presses and produce the wrong total

```yaml
room:
  problem: "prep-stacks-queues-calculate-infix"
  id: "prep-stacks-queues-calculate-infix-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-calculate-infix"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-calculate-infix-buffer-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Before pushing operator op, apply every waiting operator with equal-or-higher precedence; preserve operand order for subtraction and division."
  setting: "brass-clockwork-foundry-calculate-infix"
  setting_line: "a pneumatic arithmetic workshop with a number tray, operator rack, and strong-operator press that settles multiplication and division before addition and subtraction"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "machined operator stamps"
    - "chalk precedence marks"
    - "grease at press hinge"
    - "paper number-token fibers"
    - "worn brass tray corners"
  learner_inference:
    problem_name_question: "When should Leo apply a waiting operator before stacking a new one?"
    domain_question: "When should Leo apply a waiting operator before stacking a new one?"
    physical_evidence: "a pneumatic arithmetic workshop with a number tray, operator rack, and strong-operator press that settles multiplication and division before addition and subtraction"
    reveal: "Calculate Infix — two stacks with precedence"
  depth_layout:
    foreground: "Small Buffer holds a plus tile beside the complete 2+3*4-6/2 input as Leo separates numbers from operators."
    midground: "The multiplication press turns 3*4 into 12 before the minus; division turns 6/2 into 3."
    background: "The remaining sum resolves as 2+12-3=11."
  code_recovery:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var nums []int64; var ops []byte; nums = append(nums, val)"
        visible_proof: "Leo sorts number tiles and operator stamps."
        handoff: "The example tokens read 2,+,3,*,4,-,6,/,2."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for len(ops) > 0 && opPrec(ops[len(ops)-1]) >= opPrec(c) { applyTop() }"
        visible_proof: "Leo presses multiplication before hanging minus."
        handoff: "At '-', the waiting '*' turns 3 and 4 into 12."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for len(ops) > 0 { applyTop() }; return nums[0]"
        visible_proof: "Leo clears the rack and reveals 11."
        handoff: "2+12-3=11."
  causal_inference:
    visual_paradox: "2+3*4-6/2 looks sequential, but left-to-right evaluation would ignore the stronger presses and produce the wrong total"
    constraint_question: "When should Leo apply a waiting operator before stacking a new one?"
    invariant_rule: "Before pushing operator op, apply every waiting operator with equal-or-higher precedence; preserve operand order for subtraction and division."
    code_mapping: "var nums []int64; var ops []byte; nums = append(nums, val); for len(ops) > 0 && opPrec(ops[len(ops)-1]) >= opPrec(c) { applyTop() }; for len(ops) > 0 { applyTop() }; return nums[0]"
    counterfactual:
      scenario: "What if Leo applied each operator immediately when read?"
      consequence: "He would collapse 2+3 before seeing the multiplication and change the expression."
  anchor:
    technique: "two stacks with precedence"
    performer: "leo"
    action: "Leo presses a waiting operator when it is at least as strong as the incoming one."
    apparatus: "a pneumatic arithmetic workshop with a number tray, operator rack, and strong-operator press that settles multiplication and division before addition and subtraction"
    expression: "2+3*4-6/2 looks sequential, but left-to-right evaluation would ignore the stronger presses and produce the wrong total"
  support:
    - owner: buffer
      performer: buffer
      doing: holding a plus tile beside the complete infix expression
      face: eyes on the precedence press
  witness: null
  data:
    representation: "a pneumatic arithmetic workshop with a number tray, operator rack, and strong-operator press that settles multiplication and division before addition and subtraction"
    input_sample: "exp=\"2+3*4-6/2\""
    solution_target: "11"
  visible_motion: "One Leo presses the waiting stronger operator while the small Buffer holds a plus tile beside the input."
  sensory_tells:
    - "The multiplication piston thumps before the addition lever moves."
    - "Two operand tiles clack into one result tile."
  event_effects:
    - event: "Flush the operator rack"
      evidence: "Leo clears the rack and reveals 11."
      effect: "Before pushing operator op, apply every waiting operator with equal-or-higher precedence; preserve operand order for subtraction and division."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
