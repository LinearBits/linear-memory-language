# 0/1 Knapsack — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-63-0-1-knapsack"
  id: "dp-knapsack-depth-v3-2026-10-27"
  source_room_id: "imp-63-0-1-knapsack"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-knapsack-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family hiking-pack station in the subterranean stone archive"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "A ledger niche records the best pack value attainable for each allowed weight."
    midground: "A reverse pass keeps this item from using itself twice."
    background: "Compare skipping the item with taking it after the prior capacity."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A valued item may stay outside an apparently roomy bag because an earlier choice is better. This object is only one physical camera."
    reveal_problem: "0/1 Knapsack"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "A valued item may stay outside an apparently roomy bag because an earlier choice is better."
    constraint_question: "How does the capacity ledger prevent one physical item from being packed twice?"
    invariant_rule: "When processing each item, descending capacity reads the prior-item state at c-w before writing dp[c]."
    code_mapping: "for c := capacity; c >= w; c-- { dp[c] = max(dp[c], dp[c-w]+v) }"
    counterfactual:
      scenario: "If Bruno scanned capacity upward?"
      consequence: "The same item could feed its own later state and appear in the bag more than once."
  anchor:
    technique: "descending-capacity 0/1 knapsack"
    performer: "bruno"
    action: "Bruno considers placing a single tagged item in the pack."
    apparatus: "Single camera tag"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Bruno considers placing a single tagged item in the pack."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family hiking-pack station in the subterranean stone archive"
    input_sample: "Each item is indivisible and may be chosen at most once; return the best value at capacity."
    solution_target: "The canonical Go line writes only if dp[c-w]+v improves dp[c]."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
