# Minimum Deletions to Make String Balanced — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-75-minimum-deletions-to-make-string-balanced"
  id: "dp-balanced-string-deletions-depth-v3-2026-10-27"
  source_room_id: "imp-75-minimum-deletions-to-make-string-balanced"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-balanced-string-deletions-depth-v6-buffer-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family laundry sorting line in the amber stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Each b adds one possible earlier conflict for a later a."
    midground: "A late a can be deleted, or all earlier b can be deleted."
    background: "After each sock, dp remains the fewest deletions for the seen prefix."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "One pale sock found late can be cheaper to remove than every dark sock before it. Ness removes the cheaper side of this order conflict."
    reveal_problem: "Minimum Deletions to Make String Balanced"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "One pale sock found late can be cheaper to remove than every dark sock before it."
    constraint_question: "For this new a after b socks, which side of the conflict should be deleted?"
    invariant_rule: "For each prefix, dp is the fewest deletions to place all a before b; on a, choose deleting it (dp+1) or deleting all prior b (bCount)."
    code_mapping: "if s[i] == 'b' { bCount++ } else { dp = min(dp+1, bCount) }"
    counterfactual:
      scenario: "If the late a were always removed?"
      consequence: "Some prefixes would be cheaper to fix by removing the earlier b socks."
  anchor:
    technique: "one-pass deletion DP with preceding-b count"
    performer: "ness"
    action: "Ness lifts one out-of-order pale sock."
    apparatus: "One lifted pale sock"
    expression: "Focused on the single constrained decision."
  support:
    owner: "buffer"
    mode: "string iteration"
    action: "Buffer lays one a tile beneath the indexed sock string."
  witness: null
  visible_motion: "Ness lifts one out-of-order pale sock."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family laundry sorting line in the amber stone vault"
    input_sample: "The string aababbab needs two deletions to become balanced."
    solution_target: "Return dp after the single left-to-right pass."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
