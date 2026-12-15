# Longest String Chain — String DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-68-longest-string-chain"
  id: "dp-longest-string-chain-depth-v3-2026-10-27"
  source_room_id: "imp-68-longest-string-chain"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-longest-string-chain-depth-v6-buffer-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family-name letter-stamp bench inside the amber vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "A possible predecessor is always exactly one letter shorter."
    midground: "Remove each position once to find all direct predecessor words."
    background: "One valid predecessor gives its chain length plus this card."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A longer card inherits a chain only through a card missing exactly one letter. Only one removed tile can reveal the immediate parent card."
    reveal_problem: "Longest String Chain"
    reveal_domain: "String DP"
  causal_inference:
    visual_paradox: "A longer card inherits a chain only through a card missing exactly one letter."
    constraint_question: "Which shorter card could immediately precede this word?"
    invariant_rule: "After sorting by length, dp[word] is one plus the best chain among all one-deletion predecessors already processed."
    code_mapping: "pred := w[:i] + w[i+1:]; if v, ok := dp[pred]; ok && v+1 > dp[w] { dp[w] = v+1 }"
    counterfactual:
      scenario: "If two letters were removed at once?"
      consequence: "The cards would skip a required one-letter step and form an invalid chain."
  anchor:
    technique: "length-sorted predecessor hash DP"
    performer: "dex"
    action: "Dex lifts one letter tile from a card."
    apparatus: "One lifted letter tile"
    expression: "Focused on the single constrained decision."
  support:
    owner: "buffer"
    mode: "two Buffers compare A and BA as predecessor strings"
    action: "Each Buffer lays one letter tile beside its word card."
  witness: null
  visible_motion: "Dex lifts one letter tile from a card."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family-name letter-stamp bench inside the amber vault"
    input_sample: "The cards a → ba → bda → bdca form a chain of length four."
    solution_target: "Unlinked words start at one; res tracks the maximum."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
