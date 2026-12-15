# Range Sum Query 2D - Immutable — 2-D Prefix Sum

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-81-range-sum-query-2d-immutable"
  id: "dp-range-sum-2d-depth-v3-2026-10-27"
  source_room_id: "imp-81-range-sum-query-2d-immutable"
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-range-sum-2d-depth-v4-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family quilt-inspection table in the amber stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Each ledger corner stores the sum from the quilt origin to that boundary."
    midground: "Add above and left totals, then remove their overlap before adding the current patch."
    background: "Use the far corner, subtract top and left, then restore the shared excluded corner."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "One inner quilt patch is known without recounting any of its stitched squares. The crossing of the two prior measured regions must count once."
    reveal_problem: "Range Sum Query 2D - Immutable"
    reveal_domain: "2-D Prefix Sum"
  causal_inference:
    visual_paradox: "One inner quilt patch is known without recounting any of its stitched squares."
    constraint_question: "Which four outside areas must be removed or restored from the full corner total?"
    invariant_rule: "prefix[r+1][c+1] sums the rectangle from origin through cell r,c; any inclusive query uses four prefix corners by inclusion-exclusion."
    code_mapping: "prefix[row2+1][col2+1] - prefix[row1][col2+1] - prefix[row2+1][col1] + prefix[row1][col1]"
    counterfactual:
      scenario: "If Ness forgot the final overlap add-back?"
      consequence: "The upper-left excluded area would be subtracted twice and the query sum would be too small."
  anchor:
    technique: "padded two-dimensional prefix sums and inclusion-exclusion"
    performer: "ness"
    action: "Ness lifts one boundary flap over the chosen quilt rectangle."
    apparatus: "One stitched square"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Ness lifts one boundary flap over the chosen quilt rectangle."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family quilt-inspection table in the amber stone vault"
    input_sample: "A padded prefix row and column make rectangles touching an edge use the same four-corner formula."
    solution_target: "row2 and col2 are inclusive, so the far prefix indices add one."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
