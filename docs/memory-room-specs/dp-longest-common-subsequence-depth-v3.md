# Longest Common Subsequence — String DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-65-longest-common-subsequence"
  id: "dp-longest-common-subsequence-depth-v3-2026-10-27"
  source_room_id: "imp-65-longest-common-subsequence"
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-longest-common-subsequence-depth-v7-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family-photo ribbon table in the stone archive"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  texture_details:
    - felt fibers in Buffer's long green legs
    - grain in the two wooden photo rails
    - small brass hinges on each frame
    - woven colored thread in the foreground basket
    - worn chalk dust on the DP slate
  depth_layout:
    foreground: "Rows and columns represent prefixes of the two messages."
    midground: "Equal last symbols add one to the best result before both."
    background: "When symbols differ, discard one suffix symbol and keep the longer prior answer."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Matching frames can join across skipped photos without changing the order on either ribbon. Both ribbons advance together only where their frames match."
    reveal_problem: "Longest Common Subsequence"
    reveal_domain: "String DP"
  causal_inference:
    visual_paradox: "Matching frames can join across skipped photos without changing the order on either ribbon."
    constraint_question: "When the last frames differ, which ribbon should lose a frame?"
    invariant_rule: "dp[i][j] is the longest common subsequence of the first i and j symbols; a match extends the diagonal, a mismatch keeps the better neighbor."
    code_mapping: "if text1[i-1] == text2[j-1] { dp[i][j] = dp[i-1][j-1]+1 } else { dp[i][j] = max(dp[i-1][j], dp[i][j-1]) }"
    counterfactual:
      scenario: "If a frame were moved backward to make a match?"
      consequence: "That would break subsequence order and overstate the shared story."
  anchor:
    technique: "two-dimensional prefix sequence DP"
    performer: "buffer"
    action: "Buffer joins one matching pair of photo frames."
    apparatus: "Joined matching photos"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Buffer joins one matching pair of photo frames."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family-photo ribbon table in the stone archive"
    input_sample: "CAB and ABC share a longest in-order subsequence of length two, AB."
    solution_target: "The full answer is dp[m][n]."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
