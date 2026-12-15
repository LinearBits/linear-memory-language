# Maximum Number of Points with Cost — Grid DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-73-maximum-number-of-points-with-cost"
  id: "dp-maximum-points-cost-depth-v3-2026-10-27"
  source_room_id: "imp-73-maximum-number-of-points-with-cost"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-maximum-points-cost-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family fair-prize row in a warm subterranean stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Each prior column stores the best achievable total ending there."
    midground: "A propagated score loses one per column traveled."
    background: "Add each cell’s points to the stronger arrival from left or right."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A richer distant chest can lose to a nearer modest chest because sideways travel consumes points. The spool shortens by one mark for each sideways step."
    reveal_problem: "Maximum Number of Points with Cost"
    reveal_domain: "Grid DP"
  causal_inference:
    visual_paradox: "A richer distant chest can lose to a nearer modest chest because sideways travel consumes points."
    constraint_question: "How can the best previous-row choice reach every new column without testing every pair?"
    invariant_rule: "Left and right sweeps propagate previous scores with one point lost per sideways step; each cell adds its points to the better sweep."
    code_mapping: "left[j] = max(dp[j], left[j-1]-1); right[j] = max(dp[j], right[j+1]-1)"
    counterfactual:
      scenario: "If sideways moves were free?"
      consequence: "Every row could simply take its largest chest; the sweep penalty would be wrong."
  anchor:
    technique: "row DP with left-to-right and right-to-left penalty sweeps"
    performer: "tya"
    action: "Tya pulls one prize chest from the next row."
    apparatus: "Tensioned score spool"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Tya pulls one prize chest from the next row."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family fair-prize row in a warm subterranean stone vault"
    input_sample: "For points [[3,5,1,0],[4,0,2,5],[4,3,2,1]], the best total after movement costs is twelve."
    solution_target: "The final answer is the greatest value in the last dp row."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
