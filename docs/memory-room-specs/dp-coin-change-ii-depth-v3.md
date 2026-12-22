# Coin Change II — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-60-coin-change-ii"
  id: "dp-coin-change-ii-depth-v3-2026-10-27"
  source_room_id: "imp-60-coin-change-ii"
  grammar: v3.1
  asset_version: v5
  draft_preview_asset: /assets/memory-scene-previews/imp-60-coin-change-ii-diorama-v1.png
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-coin-change-ii-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family sticker counter in the subterranean stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "There is one way to make nothing: choose no coins."
    midground: "Process one denomination before the next to avoid counting rearrangements."
    background: "The target tally counts distinct handfuls, not drop sequences."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Several insertion orders converge to one physical handful and count only once. Only this denomination can be newly added while the jar is open."
    reveal_problem: "Coin Change II"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "Several insertion orders converge to one physical handful and count only once."
    constraint_question: "Why may a bowl reuse the current jar but never return to an earlier jar?"
    invariant_rule: "After each denomination, dp[amount] counts combinations using only denominations processed so far."
    code_mapping: "for _, coin := range coins { for i := coin; i <= n; i++ { dp[i] += dp[i-coin] } }"
    counterfactual:
      scenario: "If amount were the outer loop and coins the inner?"
      consequence: "Different insertion orders would be counted separately, giving nine instead of four at target five."
  anchor:
    technique: "coin-outer unbounded combination counting"
    performer: "dex"
    action: "Dex drops one coin from the active jar into a bowl."
    apparatus: "One open coin jar"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Dex drops one coin from the active jar into a bowl."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family sticker counter in the subterranean stone vault"
    input_sample: "Coins [1,2,5] make amount 5 in four unordered handfuls."
    solution_target: "The [1,2,5] example returns 4 at amount 5."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
