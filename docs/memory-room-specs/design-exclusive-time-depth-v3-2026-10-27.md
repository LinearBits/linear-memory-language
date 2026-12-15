# Exclusive Time of Functions — Call Stacks / time accounting

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-exclusive-time-of-functions
  id: design-exclusive-time-depth-v3-2026-10-27
  source_room_id: prep-design-exclusive-time-of-functions
  grammar: v3.1
  asset_version: "v5"
  reviewed_preview_asset: /assets/memory-scene-previews/design-exclusive-time-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: warm-kitchen-clock-stack
  setting_line: "Dex with short spiky dark-purple hair, spectacles and purple rune coat lifts a finished inner household chore card from a stack beside the family timer."
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  depth_layout:
    foreground: "Arrival chore cards wait by one ticking kitchen timer."
    midground: "Only the top nested card owns the recent clock beads; its outer card remains paused beneath."
    background: "Dex lifts the completed top card after its final bead, leaving separate bead totals."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "The household timer, nested task cards, and beads landing only on the upper card cue a call stack and exclusive time."
    reveal_problem: "Exclusive Time of Functions"
    reveal_domain: "Call Stacks / time accounting"
  causal_inference:
    visual_paradox: "The outer chore spans the clock interval but receives no beads while a smaller chore sits on top."
    constraint_question: "Who owns each tick while the caller is paused, especially the ending tick?"
    invariant_rule: "Every tick before prev has been credited exactly once to the active stack top; an end event includes tick t, so the next uncredited tick is t+1."
    code_mapping: "res[stack[len(stack)-1]] += ts - prev + 1; stack = stack[:len(stack)-1]; prev = ts + 1"
    counterfactual:
      scenario: "What if Dex credited only t-prev at a function end?"
      consequence: "The ending function would lose its final tick and the returned exclusive times would be too small."
  anchor:
    technique: "Call Stacks / time accounting"
    performer: dex
    action: "lift the completed top card after its last clock bead is credited"
    apparatus: "nested chore-card stack, kitchen timer, and separate bead tally trays"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "lift the completed top card after its last clock bead is credited"
  sensory_tells:
    - "ringing timer vibration around the end instant"
    - "paper edge tension at the card Dex lifts"
  event_effects: []
  data:
    representation: "call stack as chore cards, each active tick as a bead given to the top card"
    input_sample: "0:start:0, 1:start:2, 1:end:5, 0:end:6"
    solution_target: "[3,4]"
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(stack) > 0 { res[stack[len(stack)-1]] += ts - prev }; stack = append(stack, id); prev = ts"
        visible_proof: "Arrival chore cards wait by one ticking kitchen timer."
        handoff: "The new inner card pauses its caller at the start tick."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "res[stack[len(stack)-1]] += ts - prev + 1; stack = stack[:len(stack)-1]"
        visible_proof: "Only the top nested card owns the recent clock beads; its outer card remains paused beneath."
        handoff: "The finished card takes the inclusive end tick before leaving the stack."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "prev = ts + 1; return res"
        visible_proof: "Dex lifts the completed top card after its final bead, leaving separate bead totals."
        handoff: "The caller resumes at the next uncredited tick."
  trap: null
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
