# Infix to Postfix — a physical invariant

Infix to Postfix uses Leo as the scene owner. the input reads 2+3*4-5, but the multiplication stamp must emerge before the waiting addition stamp

```yaml
room:
  problem: "prep-stacks-queues-infix-to-postfix"
  id: "prep-stacks-queues-infix-to-postfix-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-infix-to-postfix"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-infix-to-postfix-buffer-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Send operands directly to output; before pushing an operator, pop waiting operators of equal-or-higher precedence; flush at the end."
  setting: "brass-clockwork-foundry-infix-to-postfix"
  setting_line: "a brass clockwork notation workshop where number tiles travel straight along an output conveyor while operator stamps wait on a precedence rack"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "inked number tile edges"
    - "operator rack brass wear"
    - "conveyor canvas weave"
    - "chalk precedence glyphs"
    - "tiny gear oil specks"
  learner_inference:
    problem_name_question: "When does Leo release a waiting operator so the output preserves infix precedence?"
    domain_question: "When does Leo release a waiting operator so the output preserves infix precedence?"
    physical_evidence: "a brass clockwork notation workshop where number tiles travel straight along an output conveyor while operator stamps wait on a precedence rack"
    reveal: "Infix to Postfix — operator stack shunting into postfix"
  depth_layout:
    foreground: "Small Buffer holds a 2 tile beside the 2+3*4-5 input while number tiles stream to the output conveyor."
    midground: "The * stamp overtakes + because multiplication must bind first."
    background: "The completed output ribbon reads 234*+5-."
  code_recovery:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if c >= '0' && c <= '9' { out = append(out, byte(c)) }"
        visible_proof: "Leo passes each numeral straight through."
        handoff: "The input 2+3*4-5 begins output 234 as its numbers arrive."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for len(ops) > 0 && prec(ops[len(ops)-1]) >= prec(c) { out = append(out, byte(ops[len(ops)-1))); ops = ops[:len(ops)-1] }; ops = append(ops, c)"
        visible_proof: "Leo releases multiplication before addition."
        handoff: "At -, pop * then + before pushing -."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for len(ops) > 0 { out = append(out, byte(ops[len(ops)-1))); ops = ops[:len(ops)-1] }; return string(out)"
        visible_proof: "Leo pulls out the complete 234*+5- strip."
        handoff: "Return postfix 234*+5-."
  causal_inference:
    visual_paradox: "the input reads 2+3*4-5, but the multiplication stamp must emerge before the waiting addition stamp"
    constraint_question: "When does Leo release a waiting operator so the output preserves infix precedence?"
    invariant_rule: "Send operands directly to output; before pushing an operator, pop waiting operators of equal-or-higher precedence; flush at the end."
    code_mapping: "if c >= '0' && c <= '9' { out = append(out, byte(c)) }; for len(ops) > 0 && prec(ops[len(ops)-1]) >= prec(c) { out = append(out, byte(ops[len(ops)-1))); ops = ops[:len(ops)-1] }; ops = append(ops, c); for len(ops) > 0 { out = append(out, byte(ops[len(ops)-1))); ops = ops[:len(ops)-1] }; return string(out)"
    counterfactual:
      scenario: "What if Leo popped only strictly stronger operators and left equal ones?"
      consequence: "Equal-precedence left-associative operations could appear in the wrong order."
  anchor:
    technique: "operator stack shunting into postfix"
    performer: "leo"
    action: "Leo holds + while * enters, then releases * before + when - arrives."
    apparatus: "a brass clockwork notation workshop where number tiles travel straight along an output conveyor while operator stamps wait on a precedence rack"
    expression: "the input reads 2+3*4-5, but the multiplication stamp must emerge before the waiting addition stamp"
  support:
    - owner: buffer
      performer: buffer
      doing: holding a 2 tile beside the infix input and postfix output
      face: eyes on the operator rack
  witness: null
  data:
    representation: "a brass clockwork notation workshop where number tiles travel straight along an output conveyor while operator stamps wait on a precedence rack"
    input_sample: "exp=\"2+3*4-5\""
    solution_target: "\"234*+5-\""
  visible_motion: "One Leo releases the multiplication stamp before the waiting addition stamp while Buffer holds a 2 tile."
  sensory_tells:
    - "Operator stamps click against the rank rack."
    - "The final postfix ribbon rasps through the output slot."
  event_effects:
    - event: "Drain the rack"
      evidence: "Leo pulls out the complete 234*+5- strip."
      effect: "Send operands directly to output; before pushing an operator, pop waiting operators of equal-or-higher precedence; flush at the end."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
