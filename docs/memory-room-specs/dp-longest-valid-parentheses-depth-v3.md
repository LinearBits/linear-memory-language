# Longest Valid Parentheses — Stack

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-69-longest-valid-parentheses"
  id: "dp-longest-valid-parentheses-depth-v3-2026-10-27"
  source_room_id: "imp-69-longest-valid-parentheses"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-longest-valid-parentheses-buffer-v6-2026-10-29.png"
  publication_state: test
  difficulty: Hard
  plate_review: full-and-card-reviewed
  setting: foundry-crucible-stack-alcove
  setting_line: "a family curtain-ring repair bench in a foundry clockwork alcove"
  texture_details:
    - worn brass on the curtain rings
    - frayed cloth along the measuring ribbon
    - soot between the foundry's brick furnace arches
    - rubbed leather on Link's belt
    - dust caught in the wooden clasp tray
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Buffer holds an opening-parenthesis tile beside the nine-ring sequence; a brass sentinel peg reads -1 before the first tile."
    midground: "The unmatched close at index two becomes a new stop peg while Link snaps the final close at index eight."
    background: "A rigid measuring ribbon spans only the contiguous positions three through eight and ends at six."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "The input rail reads ())(())(); an unmatched close at index two stops the prior span, while Link's final close makes the measured suffix from three through eight reach six."
    reveal_problem: "Longest Valid Parentheses"
    reveal_domain: "Stack"
  causal_inference:
    visual_paradox: "Closing one small clasp reveals a longer continuous span than the clasp pair itself."
    constraint_question: "Where does the current valid stretch start after the latest unmatched ring?"
    invariant_rule: "The stack holds unmatched open indices and a last-invalid sentinel; after a close, current valid length is i minus the top boundary."
    code_mapping: "stack = stack[:len(stack)-1]; if len(stack) == 0 { stack = append(stack, i) } else { l := i-stack[len(stack)-1] }"
    counterfactual:
      scenario: "If Link forgot the sentinel after an unmatched close?"
      consequence: "A later valid stretch could be measured across the broken clasp and become too long."
  anchor:
    technique: "unmatched-index stack with sentinel boundary"
    performer: "link"
    action: "Link snaps one closing ring onto its open mate."
    apparatus: "One snapping clasp"
    expression: "Focused on the single constrained decision."
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a '(' tile beside the curtain-ring input."
      face: "Eyes on Link's next closing clasp."
  witness: null
  visible_motion: "Link snaps one closing ring onto its open mate."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family curtain-ring repair bench in a foundry clockwork alcove"
    input_sample: "In ())(())(), the longest contiguous valid substring is (())() with length six."
    solution_target: "The canonical Go code computes i-stack[len(stack)-1] and maximizes res."
  code_recovery:
    - zone: foreground
      code_mapping: "stack := []int{-1}; res := 0"
      visible_proof: "The first boundary peg is stamped -1 before index zero."
    - zone: midground
      code_mapping: "if s[i] == '(' { stack = append(stack, i) } else { stack = stack[:len(stack)-1]; if len(stack) == 0 { stack = append(stack, i) }"
      visible_proof: "The unmatched close at index two resets the stop peg; Link closes the last open ring at index eight."
    - zone: background
      code_mapping: "l := i - stack[len(stack)-1]; if l > res { res = l }; return res"
      visible_proof: "The rigid measuring ribbon starts after boundary two and ends at index eight with length six."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
