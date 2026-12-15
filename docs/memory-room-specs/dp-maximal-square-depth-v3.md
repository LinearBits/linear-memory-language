# Maximal Square — Grid DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-71-maximal-square"
  id: "dp-maximal-square-depth-v3-2026-10-27"
  source_room_id: "imp-71-maximal-square"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-maximal-square-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family kitchen floor-tile repair bay within the amber vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "An extra empty top row and left column provide safe zero neighbors."
    midground: "A filled tile extends only the smallest of its three neighboring squares."
    background: "Track the largest side and square it for the requested area."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A new tile cannot extend a big square unless three neighboring square patches all support it. The weakest adjacent patch limits how wide the new square can be."
    reveal_problem: "Maximal Square"
    reveal_domain: "Grid DP"
  causal_inference:
    visual_paradox: "A new tile cannot extend a big square unless three neighboring square patches all support it."
    constraint_question: "Why does the weakest neighboring patch set the new square’s side?"
    invariant_rule: "At a filled cell, the largest square ending there has side one plus the minimum of top, left and upper-left sides."
    code_mapping: "side := min(dp[r-1][c], dp[r][c-1], dp[r-1][c-1]) + 1"
    counterfactual:
      scenario: "If one upper neighbor were missing?"
      consequence: "The claimed larger square would contain a gap; the side must shrink to the weak neighbor plus one."
  anchor:
    technique: "grid DP from top, left and diagonal neighbors"
    performer: "bruno"
    action: "Bruno presses one dry square tile into place."
    apparatus: "One newly pressed tile"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Bruno presses one dry square tile into place."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family kitchen floor-tile repair bay within the amber vault"
    input_sample: "A filled cell contributes to a square only when matrix[r-1][c-1] is 1; final area is side squared."
    solution_target: "The canonical Go return is res*res."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
