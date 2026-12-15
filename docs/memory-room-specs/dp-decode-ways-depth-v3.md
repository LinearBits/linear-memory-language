# Decode Ways — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-78-decode-ways"
  id: "dp-decode-ways-depth-v3-2026-10-27"
  source_room_id: "imp-78-decode-ways"
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-decode-ways-buffer-destiny-v7-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family gift-note decoder desk inside the amber vault"
  texture_details:
    - pressed fibers on the sealed birthday note
    - rubbed brass on the answer-count plate
    - dust in the stone archive joints
    - creased edges on the two reading slips
    - cobweb threads inside the leading-zero trap box
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Buffer holds a 1 tile beside the 13 note; the separate 06 note cannot begin a valid decoding."
    midground: "A nonzero last digit may stand alone; a valid pair may add the ways two places back."
    background: "Only the previous two prefix counts are needed."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "The same little note can open into more than one valid message, but a lone zero opens into none. Dex joins adjacent stamps only when they form a permitted letter."
    reveal_problem: "Decode Ways"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "The same little note can open into more than one valid message, but a lone zero opens into none."
    constraint_question: "Can the last symbol stand alone, join its predecessor, or neither?"
    invariant_rule: "Ways for a prefix add prior one-symbol ways when the last digit is nonzero and prior two-symbol ways when the pair lies from 10 through 26."
    code_mapping: "if s[i] != '0' { next = cur }; if two >= 10 && two <= 26 { next += prev }"
    counterfactual:
      scenario: "If a zero could become a letter alone?"
      consequence: "The note 06 would be counted as valid although its leading zero makes it invalid."
  anchor:
    technique: "rolling one-or-two-digit decoding recurrence"
    performer: "dex"
    action: "Dex folds one adjacent digit pair."
    apparatus: "One folded pair"
    expression: "Focused on the single constrained decision."
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a 1 tile beside Dex's 13 note."
      face: "Eyes on the two legal reading paths."
  witness: null
  visible_motion: "Dex folds one adjacent digit pair."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family gift-note decoder desk inside the amber vault"
    input_sample: "The canonical Go implementation returns zero for an empty string or a leading zero."
    solution_target: "Return cur after the scan."
  code_recovery:
    - zone: foreground
      code_mapping: "if len(s) == 0 || s[0] == '0' { return 0 }; prev, cur := 1, 1"
      visible_proof: "Zero cannot be the first letter by itself."
    - zone: midground
      code_mapping: "next := 0; if s[i] != '0' { next = cur }; two := int(s[i-1]-'0')*10 + int(s[i]-'0'); if two >= 10 && two <= 26 { next += prev }"
      visible_proof: "Dex joins adjacent stamps only when they form a permitted letter."
    - zone: background
      code_mapping: "prev, cur = cur, next; return cur"
      visible_proof: "The final count is every legal reading of the whole note."
  trap: "Canonical horned, pointed-eared Destiny peeks from behind the separate 06 trap door; a leading zero has zero valid readings."
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
