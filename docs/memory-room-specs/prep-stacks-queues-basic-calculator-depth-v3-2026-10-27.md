# Basic Calculator — a physical invariant

Basic Calculator uses Leo as the scene owner. the inner subtraction changes sign twice, so a negative inner result adds back to the outer total

```yaml
room:
  problem: "prep-stacks-queues-basic-calculator"
  id: "prep-stacks-queues-basic-calculator-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-basic-calculator"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-basic-calculator-leo-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "On '(', save the current total and sign; on ')', combine the inner value as savedTotal + savedSign*inner."
  setting: "brass-clockwork-foundry-basic-calculator"
  setting_line: "a brass clockwork calculation foundry with nested parenthesis hoops, a running-total dial, and stacked sign-and-total brass cards"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "thumb-worn brass parentheses"
    - "graphite smudges on total dial"
    - "tiny gear oil at hoop hinges"
    - "frayed number-card corners"
    - "copper filings under the stack"
  learner_inference:
    problem_name_question: "How can Leo resume the exact total and sign after each nested parenthesis closes?"
    domain_question: "How can Leo resume the exact total and sign after each nested parenthesis closes?"
    physical_evidence: "a brass clockwork calculation foundry with nested parenthesis hoops, a running-total dial, and stacked sign-and-total brass cards"
    reveal: "Basic Calculator — stack saved total and sign at each open parenthesis"
  depth_layout:
    foreground: "Leo reads 12 and the outer minus before entering the first hoop."
    midground: "The inner 1+5 hoop closes to 6, then 3-6 folds to -3."
    background: "The outer saved 12 and minus fold with -3 to become 15."
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res += sign * num"
        visible_proof: "Leo turns the dial to 12 and marks the minus card."
        handoff: "12 enters before the outer subtraction in \"12-(3-(1+5))\"."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "stack = append(stack, res, sign); res, sign = 0, 1"
        visible_proof: "Leo places paired cards on the stack before stepping inside."
        handoff: "At the innermost hoop, the stack holds outer (12,-1) and inner (3,-1)."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "prevSign := stack[len(stack)-1]; prevRes := stack[len(stack)-2]; stack = stack[:len(stack)-2]; res = prevRes + prevSign*res; return res"
        visible_proof: "Leo closes both hoops inside-out and reveals 15."
        handoff: "1+5=6; 3-6=-3; 12-(-3)=15."
  causal_inference:
    visual_paradox: "the inner subtraction changes sign twice, so a negative inner result adds back to the outer total"
    constraint_question: "How can Leo resume the exact total and sign after each nested parenthesis closes?"
    invariant_rule: "On '(', save the current total and sign; on ')', combine the inner value as savedTotal + savedSign*inner."
    code_mapping: "res += sign * num; stack = append(stack, res, sign); res, sign = 0, 1; prevSign := stack[len(stack)-1]; prevRes := stack[len(stack)-2]; stack = stack[:len(stack)-2]; res = prevRes + prevSign*res; return res"
    counterfactual:
      scenario: "What if Leo discarded the sign before an opening bracket?"
      consequence: "The outer minus could not turn the inner -3 into an addition."
  anchor:
    technique: "stack saved total and sign at each open parenthesis"
    performer: "leo"
    action: "Leo stores a total-sign pair before entering a smaller calculation hoop."
    apparatus: "a brass clockwork calculation foundry with nested parenthesis hoops, a running-total dial, and stacked sign-and-total brass cards"
    expression: "the inner subtraction changes sign twice, so a negative inner result adds back to the outer total"
  witness: null
  data:
    representation: "a brass clockwork calculation foundry with nested parenthesis hoops, a running-total dial, and stacked sign-and-total brass cards"
    input_sample: "s=\"12-(3-(1+5))\""
    solution_target: "15"
  visible_motion: "Only the middle Leo echo performs the active step: Leo stores a total-sign pair before entering a smaller calculation hoop. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A bracket hoop clicks shut around its completed value."
    - "The total dial ticks from 12 through -3 to 15."
  event_effects:
    - event: "Fold completed parentheses"
      evidence: "Leo closes both hoops inside-out and reveals 15."
      effect: "On '(', save the current total and sign; on ')', combine the inner value as savedTotal + savedSign*inner."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
