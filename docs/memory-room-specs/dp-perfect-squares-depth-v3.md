# Perfect Squares — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-64-perfect-squares"
  id: "dp-perfect-squares-depth-v3-2026-10-27"
  source_room_id: "imp-64-perfect-squares"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-perfect-squares-depth-v6-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family patio-paving alcove inside the amber vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Any positive area can always use that many unit squares."
    midground: "Remove one square slab and reuse the best plan for the remainder."
    background: "Three raised pebbles on the patio ledger record the minimum slab count."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A larger square slab can finish the patio with fewer pieces than many little slabs. A candidate last slab leaves one already-solved smaller patch."
    reveal_problem: "Perfect Squares"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "A larger square slab can finish the patio with fewer pieces than many little slabs."
    constraint_question: "Which square can be the final slab of this exact area?"
    invariant_rule: "dp[i] is the fewest square numbers summing to i; try every j*j <= i as the last square."
    code_mapping: "dp[i] = min(dp[i], dp[i-j*j]+1)"
    counterfactual:
      scenario: "If only the largest fitting square were tried?"
      consequence: "A locally large slab could miss a smaller total-piece decomposition."
  anchor:
    technique: "minimum-count DP over square predecessors"
    performer: "leo"
    action: "Leo places one square slab on the patio."
    apparatus: "One sliding square slab"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Leo places one square slab on the patio."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family patio-paving alcove inside the amber vault"
    input_sample: "For an area of twelve unit squares, three 2×2 slabs correspond to 4+4+4 and beat twelve single tiles."
    solution_target: "The return value is dp[n]."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
