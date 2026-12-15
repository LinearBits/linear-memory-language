# Sentence Screen Fitting — String Simulation

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-83-sentence-screen-fitting"
  id: "dp-sentence-screen-fitting-depth-v3-2026-10-27"
  source_room_id: "imp-83-sentence-screen-fitting"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-sentence-screen-fitting-depth-v5-rug-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family theater-sign rehearsal table in the amber vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Join words with spaces and include a trailing space for wraparound."
    midground: "Each row tentatively advances by its column count."
    background: "A space can be passed; a split word forces a retreat to its prior space."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A sign row can leave blank space rather than tear a word in half. The frame accepts only a row’s worth of characters."
    reveal_problem: "Sentence Screen Fitting"
    reveal_domain: "String Simulation"
  causal_inference:
    visual_paradox: "A sign row can leave blank space rather than tear a word in half."
    constraint_question: "When the row ends inside a word, how far must the ribbon retreat?"
    invariant_rule: "After adding row width, advance over a space or retreat until the preceding character is a space; completed ribbon cycles count full sentences."
    code_mapping: "if s[start%n] == ' ' { start++ } else { for start > 0 && s[(start-1)%n] != ' ' { start-- } }"
    counterfactual:
      scenario: "If Buffer kept the cursor inside a split word?"
      consequence: "The next row would start with a word fragment and count an invalid sentence fit."
  anchor:
    technique: "cyclic joined-string row simulation"
    performer: "buffer"
    action: "Buffer pulls one ribbon section back from a split word."
    apparatus: "Fixed-width sign frame"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Buffer pulls one ribbon section back from a split word."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family theater-sign rehearsal table in the amber vault"
    input_sample: "Sentence [i,like,pie] fits twice on four rows of six columns."
    solution_target: "The number of full repeated ribbons is start/n."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
