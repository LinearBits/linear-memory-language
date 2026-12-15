# Prefix to Postfix — a physical invariant

Prefix to Postfix uses Leo as the scene owner. an operator appears before its operands in prefix, but scanning backward makes two already-built operand ribbons available before the operator is processed

```yaml
room:
  problem: "prep-stacks-queues-prefix-to-postfix"
  id: "prep-stacks-queues-prefix-to-postfix-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-prefix-to-postfix"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-prefix-to-postfix-buffer-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n²) string copies"
    space: "O(n²)"
    friction_model: "Scan prefix from right to left; push operand strings; for operator pop a then b and push a+b+operator."
  setting: "brass-clockwork-foundry-prefix-to-postfix"
  setting_line: "a pneumatic notation workshop with prefix tiles *+AB-CD on a right-to-left conveyor and a stack of partial paper ribbons"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "paper ribbon deckle edges"
    - "wooden letter tile nicks"
    - "brass reverse-drive gears"
    - "glue sheen at joints"
    - "felt stack-tray lint"
  learner_inference:
    problem_name_question: "Which popped ribbon goes first when Leo converts a prefix operator to postfix?"
    domain_question: "Which popped ribbon goes first when Leo converts a prefix operator to postfix?"
    physical_evidence: "a pneumatic notation workshop with prefix tiles *+AB-CD on a right-to-left conveyor and a stack of partial paper ribbons"
    reveal: "Prefix to Postfix — reverse scan with expression stack"
  depth_layout:
    foreground: "Small Buffer holds an A tile beside the *+AB-CD prefix belt while Leo starts at the rightmost D."
    midground: "He constructs CD- and AB+ as separate partial ribbons."
    background: "The final * joins them to AB+CD-*."
  code_recovery:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "for i := len(exp) - 1; i >= 0; i-- { c := exp[i] }"
        visible_proof: "Leo turns the belt toward the rightmost operand."
        handoff: "Read *+AB-CD from the final D toward the opening *."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "a := stack[len(stack)-1]; b := stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, a+b+string(c))"
        visible_proof: "Leo glues the left ribbon, then right, then operator."
        handoff: "Processing - builds CD-; processing + builds AB+."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return stack[len(stack)-1]"
        visible_proof: "Leo lifts the finished AB+CD-* strip."
        handoff: "The result is AB+CD-*."
  causal_inference:
    visual_paradox: "an operator appears before its operands in prefix, but scanning backward makes two already-built operand ribbons available before the operator is processed"
    constraint_question: "Which popped ribbon goes first when Leo converts a prefix operator to postfix?"
    invariant_rule: "Scan prefix from right to left; push operand strings; for operator pop a then b and push a+b+operator."
    code_mapping: "for i := len(exp) - 1; i >= 0; i-- { c := exp[i] }; a := stack[len(stack)-1]; b := stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, a+b+string(c)); return stack[len(stack)-1]"
    counterfactual:
      scenario: "What if Leo appended b before a for the subtraction operator?"
      consequence: "C-D would become D-C and alter the expression."
  anchor:
    technique: "reverse scan with expression stack"
    performer: "leo"
    action: "Leo reads the prefix belt backward and glues the top two partial ribbons before appending the operator."
    apparatus: "a pneumatic notation workshop with prefix tiles *+AB-CD on a right-to-left conveyor and a stack of partial paper ribbons"
    expression: "an operator appears before its operands in prefix, but scanning backward makes two already-built operand ribbons available before the operator is processed"
  support:
    - owner: buffer
      performer: buffer
      doing: holding an A tile beside the reverse-scan prefix belt
      face: eyes on the right-to-left scan
  witness: null
  data:
    representation: "a pneumatic notation workshop with prefix tiles *+AB-CD on a right-to-left conveyor and a stack of partial paper ribbons"
    input_sample: "exp=\"*+AB-CD\""
    solution_target: "\"AB+CD-*\""
  visible_motion: "One Leo joins the AB+ and CD- ribbons under the final * stamp while Buffer holds an A tile."
  sensory_tells:
    - "The reverse conveyor clicks one tile at a time."
    - "The final glued ribbon slides out with a soft scrape."
  event_effects:
    - event: "Read the sole expression"
      evidence: "Leo lifts the finished AB+CD-* strip."
      effect: "Scan prefix from right to left; push operand strings; for operator pop a then b and push a+b+operator."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
