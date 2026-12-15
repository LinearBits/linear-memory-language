# Minimum Insertions to Form a Palindrome — a physical invariant in the subterranean stone vault

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-min-insertions-to-form-palin
  id: strings-min-insertions-palindrome-depth-v3-2026-10-27
  source_room_id: prep-strings-min-insertions-to-form-palin
  source_problem_id: prep-strings-min-insertions-to-form-palin
  grammar: v3.1
  asset_version: v8
  reviewed_preview_asset: /assets/memory-scene-previews/strings-min-insertions-palindrome-depth-v8-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n^2)
    space: O(n^2)
    friction_model: Every interval of the original rail gets one ledger cell and each cell compares its two ends.
  setting: subterranean-stone-vault
  setting_line: a subterranean stone vault with a cedar mirror rail and brass center seam
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can MBADM become a mirror with the fewest added tiles?
    domain_question: Which original letters can stay as one longest palindromic spine?
    physical_evidence: Five original letters become a seven-letter mirror without moving any original tile.
    reveal: Minimum Insertions to Form a Palindrome — Interval DP for longest palindromic subsequence
  depth_layout:
    foreground: The sealed source rail reads M-B-A-D-M; no original tile may be reordered or removed.
    midground: The fixed M-A-M spine mirrors across A; B and D need two new partners.
    background: The lower rail reads M-B-D-A-D-B-M; copper rims mark the inserted D and B.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: n := len(s); if n == 0 { return 0 }; dp := make([][]int, n); for i := range dp { dp[i] = make([]int, n); dp[i][i] = 1 }
        visible_proof: The sealed source rail reads M-B-A-D-M; no original tile may be reordered or removed.
        handoff: 'Full verified input: s="mbadm". The longest palindromic subsequence has length 3, and the target is 2 insertions.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if s[i] == s[j] { dp[i][j] = dp[i+1][j-1] + 2 } else { dp[i][j] = max(dp[i+1][j], dp[i][j-1]) }
        visible_proof: The fixed M-A-M spine mirrors across A; B and D need two new partners.
        handoff: "Interval DP grows inward: equal endpoints add two to the inside LPS; unequal endpoints keep the better side."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return n - dp[0][n-1]
        visible_proof: The lower rail reads M-B-D-A-D-B-M; copper rims mark the inserted D and B.
        handoff: The verified count is len(mbadm)-LPS = 5-3 = 2. The completed palindrome is one witness, not a required output string.
  causal_inference:
    visual_paradox: Five original letters become a seven-letter mirror without moving any original tile.
    constraint_question: Why do B and D need mirrors while M-A-M can remain as the preserved spine?
    invariant_rule: Keep a longest palindromic subsequence; every original character outside it needs one inserted mirror.
    code_mapping: return n - dp[0][n-1]
    counterfactual:
      scenario: What if Buffer chose a shorter palindromic spine?
      consequence: More original tiles would lack mirrors and the insertion count would increase.
  anchor:
    technique: Interval DP for longest palindromic subsequence
    performer: buffer
    action: Buffer presses the newly inserted B tile opposite the original B across the center A.
    apparatus: a subterranean stone vault with a cedar mirror rail and brass center seam
    expression: Five original letters become a seven-letter mirror without moving any original tile.
  witness: null
  data:
    representation: a subterranean stone vault with a cedar mirror rail and brass center seam
    input_sample: s="mbadm"
    solution_target: 2 insertions; MBDADBM is one witness palindrome
  visible_motion: Buffer presses the final copper-rimmed B mirror tile into the completed M-B-D-A-D-B-M rail.
  sensory_tells:
    - The copper-rimmed B tile taps its mirror slot.
    - A tiny brass center seam resonates in the stone vault.
  event_effects: []
  subordinate_texture_details:
    - Damp flagstone
    - Carved cedar grain
    - Brass rivets
    - Felt rug
    - Candle soot
    - Tiny dust flecks
  trap: 'Destiny peeks from a tiny separate vault hatch marked s="" → 0. Buffer exits at the empty-input guard before building the interval table; the MBADM trace remains unchanged.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
