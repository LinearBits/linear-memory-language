# Longest Palindromic Subsequence — Interval DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-67-longest-palindromic-subsequence"
  id: "dp-longest-palindromic-subsequence-depth-v3-2026-10-27"
  source_room_id: "imp-67-longest-palindromic-subsequence"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-longest-palindromic-subsequence-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family bead-bracelet repair bench in the stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "A single bead mirrors itself."
    midground: "Solve inner bracelet pieces before larger outer pieces."
    background: "Matching ends add a pair; otherwise skip one of the ends."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A loose bead can be skipped and the remaining bracelet still mirrors perfectly. The outer pair can wrap a solved inner bracelet."
    reveal_problem: "Longest Palindromic Subsequence"
    reveal_domain: "Interval DP"
  causal_inference:
    visual_paradox: "A loose bead can be skipped and the remaining bracelet still mirrors perfectly."
    constraint_question: "What happens when the two ends match, and when they do not?"
    invariant_rule: "dp[i][j] is the longest mirrored subsequence within inclusive interval i..j; matching ends add two to the inner interval, otherwise drop one end."
    code_mapping: "if s[i] == s[j] { dp[i][j] = dp[i+1][j-1]+2 } else { dp[i][j] = max(dp[i+1][j], dp[i][j-1]) }"
    counterfactual:
      scenario: "If unmatched beads had to remain adjacent?"
      consequence: "That would ask for a substring, not a subsequence, and miss the BBBB answer."
  anchor:
    technique: "length-ordered interval DP"
    performer: "buffer"
    action: "Buffer pairs the two outer matching beads."
    apparatus: "Matching outer beads"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Buffer pairs the two outer matching beads."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family bead-bracelet repair bench in the stone vault"
    input_sample: "BBBAB has longest palindromic subsequence BBBB of length four."
    solution_target: "The full-string answer is dp[0][n-1]."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
