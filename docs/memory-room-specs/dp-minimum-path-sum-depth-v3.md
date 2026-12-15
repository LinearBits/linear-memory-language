# Minimum Path Sum — Grid DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-74-minimum-path-sum"
  id: "dp-minimum-path-sum-depth-v3-2026-10-27"
  source_room_id: "imp-74-minimum-path-sum"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-minimum-path-sum-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family errand maze of floor tiles within the stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Top row and left column each have only one legal predecessor."
    midground: "The current tile adds its cost to the better of above and left."
    background: "The bottom-right tile contains the least cost of any legal path."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A longer-looking approach can still be the cheaper route once earlier tile costs are included. Lumen’s next step inherits the total already paid on its cheaper approach."
    reveal_problem: "Minimum Path Sum"
    reveal_domain: "Grid DP"
  causal_inference:
    visual_paradox: "A longer-looking approach can still be the cheaper route once earlier tile costs are included."
    constraint_question: "Which prior tile can legally lead to this position?"
    invariant_rule: "Each cell’s accumulated cost is its own cost plus the smaller accumulated cost from above or left."
    code_mapping: "grid[r][c] += min(grid[r-1][c], grid[r][c-1])"
    counterfactual:
      scenario: "If Lumen could also step diagonally?"
      consequence: "The two-neighbor recurrence would omit a legal predecessor and could miss the true minimum."
  anchor:
    technique: "in-place grid minimum-path DP"
    performer: "lumen"
    action: "Lumen steps from one cheaper neighboring tile."
    apparatus: "One chosen wet tile"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Lumen steps from one cheaper neighboring tile."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family errand maze of floor tiles within the stone vault"
    input_sample: "Grid [[1,3,1],[1,5,1],[4,2,1]] has minimum right-right-down-down path cost seven."
    solution_target: "Only right and down moves are allowed."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
