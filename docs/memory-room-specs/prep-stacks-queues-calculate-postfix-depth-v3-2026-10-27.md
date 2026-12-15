# Calculate Postfix — a physical invariant

Calculate Postfix uses Leo as the scene owner. an operator reaches the press with no parentheses, yet its top two stored operands determine exactly what it acts on

```yaml
room:
  problem: "prep-stacks-queues-calculate-postfix"
  id: "prep-stacks-queues-calculate-postfix-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-calculate-postfix"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-calculate-postfix-leo-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Push every numeric token; for an operator pop b then a, compute a op b, and push the result."
  setting: "brass-clockwork-foundry-calculate-postfix"
  setting_line: "a pneumatic foundry token belt feeding an operand stack and a two-input arithmetic press, with an operator always arriving after its operands"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "conveyor tooth wear"
    - "inked minus on negative tile"
    - "brass piston scratches"
    - "chalk operand arrows"
    - "felt padding in stack slots"
  learner_inference:
    problem_name_question: "How can Leo preserve left and right operand order when a postfix operator arrives?"
    domain_question: "How can Leo preserve left and right operand order when a postfix operator arrives?"
    physical_evidence: "a pneumatic foundry token belt feeding an operand stack and a two-input arithmetic press, with an operator always arriving after its operands"
    reveal: "Calculate Postfix — operand stack postfix evaluation"
  depth_layout:
    foreground: "The belt begins with 10,6,9,3,+ and negative eleven as a number tile."
    midground: "The operator press repeatedly pops the top two operands in right-then-left order."
    background: "One final stack tile shows 22."
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "sign, start := 1, 0; if tok[0] == '-' { sign, start = -1, 1 }; v := 0; for i := start; i < len(tok); i++ { v = v*10 + int(tok[i]-'0') }; stack = append(stack, sign*v)"
        visible_proof: "Leo routes the -11 tile into the operand stack."
        handoff: "The exact 13-token catalog input ends with 17,+,5,+."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "b := stack[len(stack)-1]; a := stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, applyOp(a, b, tok))"
        visible_proof: "Leo feeds left and right operand slots in order."
        handoff: "The top operand is the right operand for '-' and '/'."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return stack[0]"
        visible_proof: "Leo lifts the single 22 tile."
        handoff: "The catalog sequence evaluates to 22."
  causal_inference:
    visual_paradox: "an operator reaches the press with no parentheses, yet its top two stored operands determine exactly what it acts on"
    constraint_question: "How can Leo preserve left and right operand order when a postfix operator arrives?"
    invariant_rule: "Push every numeric token; for an operator pop b then a, compute a op b, and push the result."
    code_mapping: "sign, start := 1, 0; if tok[0] == '-' { sign, start = -1, 1 }; v := 0; for i := start; i < len(tok); i++ { v = v*10 + int(tok[i]-'0') }; stack = append(stack, sign*v); b := stack[len(stack)-1]; a := stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, applyOp(a, b, tok)); return stack[0]"
    counterfactual:
      scenario: "What if Leo popped a before b for division?"
      consequence: "He would reverse noncommutative operations and change the answer."
  anchor:
    technique: "operand stack postfix evaluation"
    performer: "leo"
    action: "Leo pops right operand b before left operand a when each operator arrives."
    apparatus: "a pneumatic foundry token belt feeding an operand stack and a two-input arithmetic press, with an operator always arriving after its operands"
    expression: "an operator reaches the press with no parentheses, yet its top two stored operands determine exactly what it acts on"
  witness: null
  data:
    representation: "a pneumatic foundry token belt feeding an operand stack and a two-input arithmetic press, with an operator always arriving after its operands"
    input_sample: "tokens=[\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]"
    solution_target: "22"
  visible_motion: "Only the middle Leo echo performs the active step: Leo pops right operand b before left operand a when each operator arrives. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Each operator stamp lands with a short piston hiss."
    - "The last tile rings once against the output tray."
  event_effects:
    - event: "Return the lone value"
      evidence: "Leo lifts the single 22 tile."
      effect: "Push every numeric token; for an operator pop b then a, compute a op b, and push the result."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
