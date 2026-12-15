# Filling Bookcase Shelves — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-62-filling-bookcase-shelves"
  id: "dp-bookcase-shelves-depth-v3-2026-10-27"
  source_room_id: "imp-62-filling-bookcase-shelves"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-bookcase-shelves-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family bookcase alcove cut into the stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Keep the least finished height for every prefix."
    midground: "Move its first book left while width fits; track the tallest book."
    background: "The prior prefix height plus this shelf height competes for dp[i]."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Adding a short book can leave shelf height unchanged, while a wide book forces a new shelf. One more book is legal only while the gauge still closes."
    reveal_problem: "Filling Bookcase Shelves"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "Adding a short book can leave shelf height unchanged, while a wide book forces a new shelf."
    constraint_question: "Where should the current shelf begin to minimize total bookcase height?"
    invariant_rule: "dp[i] is the least total height for the first i books; consider each fitting suffix as the final shelf."
    code_mapping: "dp[i] = min(dp[i], dp[j-1]+h)"
    counterfactual:
      scenario: "If Bruno reordered books by height?"
      consequence: "The shelf would solve a different problem because the original order must remain."
  anchor:
    technique: "prefix DP with backward shelf-break search"
    performer: "bruno"
    action: "Bruno holds one book against a fixed-width shelf gauge."
    apparatus: "Shelf width gauge"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Bruno holds one book against a fixed-width shelf gauge."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family bookcase alcove cut into the stone vault"
    input_sample: "Books [[1,1],[2,3],[2,3],[1,1],[1,1]] with width 4 need total height 5."
    solution_target: "Each candidate uses dp[j-1]+h; answer is dp[n]."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
