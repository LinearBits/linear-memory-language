# Longest Line of Consecutive One in Matrix — a physical invariant in the Matrices wing

The learner watches ness act in stained-glass repair studio with a three-by-four light panel, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-longest-line-of-consecutive-one-in-matrix
  id: matrices-longest-line-ones-depth-v3-2026-10-27
  source_room_id: prep-matrices-longest-line-of-consecutive-one-in-matrix
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-longest-line-ones-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(n) rolling rows
    friction_model: At each1, extend horizontal, vertical, diagonal, and anti-diagonal counts from their predecessor cells; reset all counts at0 and keep the maximum.
  setting: stained-glass repair studio with a three-by-four light panel
  setting_line: stained-glass repair studio with a three-by-four light panel
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which of four directional streak counts survives when a cell is1?
    domain_question: Which of four directional streak counts survives when a cell is1?
    physical_evidence: Horizontal and vertical glowing runs stop at two, but a diagonal through separated rows reaches three.
    reveal: Longest Line of Consecutive One in Matrix — Four-direction one-run DP
  depth_layout:
    foreground: Lit ones occupy (0,1),(0,2),(1,1),(1,2),(2,3).
    midground: Ness stretches a gold thread over the winning three-cell diagonal.
    background: Horizontal and vertical glowing runs stop at two, but a diagonal through separated rows reaches three.
  code_stages:
    - zone: foreground
      code_mapping: "dp := make([][4]int, n); res := 0"
      visible_proof: matrix [[0,1,1,0],[0,1,1,0],[0,0,0,1]] → 3. Lit ones occupy (0,1),(0,2),(1,1),(1,2),(2,3).
      handoff: Diagonal cells (0,1),(1,2),(2,3) yield streak lengths1,2,3; no other direction exceeds2.
    - zone: midground
      code_mapping: "nd[j][0] = 1; if j > 0 { nd[j][0] = nd[j-1][0] + 1 }; nd[j][1] = dp[j][1] + 1"
      visible_proof: At (1,2), the diagonal count from (0,1) reaches2 while horizontal and vertical also reach2.
      handoff: At each1, extend horizontal, vertical, diagonal, and anti-diagonal counts from their predecessor cells; reset all counts at0 and keep the maximum.
    - zone: background
      code_mapping: "nd[j][2] = 1; if j > 0 { nd[j][2] = dp[j-1][2] + 1 }; nd[j][3] = 1; if j < n-1 { nd[j][3] = dp[j+1][3] + 1 }; for d := 0; d < 4; d++ { if nd[j][d] > res { res = nd[j][d] } }"
      visible_proof: At (2,3), the diagonal count becomes3; gold thread marks the three one-cells.
      handoff: Diagonal cells (0,1),(1,2),(2,3) yield streak lengths1,2,3; no other direction exceeds2.
  causal_inference:
    visual_paradox: Horizontal and vertical glowing runs stop at two, but a diagonal through separated rows reaches three.
    constraint_question: Which of four directional streak counts survives when a cell is1?
    invariant_rule: At each1, extend horizontal, vertical, diagonal, and anti-diagonal counts from their predecessor cells; reset all counts at0 and keep the maximum.
    code_mapping: "dp := make([][4]int, n); res := 0; nd[j][0] = 1; if j > 0 { nd[j][0] = nd[j-1][0] + 1 }; nd[j][1] = dp[j][1] + 1; nd[j][2] = 1; if j > 0 { nd[j][2] = dp[j-1][2] + 1 }; nd[j][3] = 1; if j < n-1 { nd[j][3] = dp[j+1][3] + 1 }; for d := 0; d < 4; d++ { if nd[j][d] > res { res = nd[j][d] } }"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Checking only rows and columns would report2 and miss the diagonal run of3.
  anchor:
    technique: Four-direction one-run DP
    performer: ness
    action: Ness stretches a gold thread over the winning three-cell diagonal.
    apparatus: stained-glass repair studio with a three-by-four light panel
    expression: Horizontal and vertical glowing runs stop at two, but a diagonal through separated rows reaches three.
  witness: null
  data:
    representation: stained-glass repair studio with a three-by-four light panel
    input_sample: matrix [[0,1,1,0],[0,1,1,0],[0,0,0,1]]
    worked_trace: Diagonal cells (0,1),(1,2),(2,3) yield streak lengths1,2,3; no other direction exceeds2.
    solution_target: "3"
  visible_motion: Ness stretches a gold thread over the winning three-cell diagonal.
  sensory_tells:
    - The gold thread pings at the third glass square.
    - Solder grit shifts under Ness's hand.
  texture_details:
    - solder specks
    - glass bubbles
    - wool sleeve fibers
    - lead came grooves
    - scratched brass
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
