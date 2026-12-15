# Unique Paths — Grid DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-77-unique-paths"
  id: "dp-unique-paths-depth-v3-2026-10-27"
  source_room_id: "imp-77-unique-paths"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-unique-paths-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family garden stepping-stone grid in the warm stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Every top-row stone is reachable only from the previous stone."
    midground: "The old dp[j] is the path count from above; dp[j-1] is the current row’s left count."
    background: "The last row entry contains every legal route to the far corner."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "One stone holds many possible journeys although Leo takes only one step onto it. Every trip into this stone arrives from exactly one of two directions."
    reveal_problem: "Unique Paths"
    reveal_domain: "Grid DP"
  causal_inference:
    visual_paradox: "One stone holds many possible journeys although Leo takes only one step onto it."
    constraint_question: "From which two stones can a traveler legally enter here?"
    invariant_rule: "Each interior path count is the sum of paths from above and left; the top and left edges each have one path."
    code_mapping: "dp[j] += dp[j-1]"
    counterfactual:
      scenario: "If diagonal steps were allowed?"
      consequence: "The two-source sum would undercount journeys by ignoring the diagonal predecessor."
  anchor:
    technique: "one-row grid path-count DP"
    performer: "leo"
    action: "Leo steps onto one crossing stone."
    apparatus: "Merging footprint trails"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Leo steps onto one crossing stone."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family garden stepping-stone grid in the warm stone vault"
    input_sample: "A three-row, four-column garden grid admits ten right/down paths."
    solution_target: "The one-row table uses O(n) space."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
