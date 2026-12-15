# Word Break — a physical invariant in a Tile Weaver Gallery paint-and-banner alcove with a seven-letter banner and reachable seam pegs

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-word-break
  id: strings-word-break-depth-v3-2026-10-27
  source_room_id: prep-strings-word-break
  source_problem_id: prep-strings-word-break
  grammar: v3.1
  asset_version: v8
  reviewed_preview_asset: /assets/memory-scene-previews/strings-word-break-depth-v8-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n³) worst case when hashing every candidate substring
    space: O(n + dictionary)
    friction_model: Buffer lights a prefix peg only after a reachable earlier peg
      and a matching dictionary stamp.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery paint-and-banner alcove with a seven-letter
    banner and reachable seam pegs
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can the RAINBOW banner be split into RAIN and BOW?
    domain_question: Which prefix seam positions can be reached from dictionary words?
    physical_evidence: A single RAINBOW banner becomes two valid stamped words
      without reordering any letter.
    reveal: Word Break — Reachable-prefix dynamic programming
  depth_layout:
    foreground: The single banner spells R A I N B O W; the two dictionary stamps
      read RAIN and BOW.
    midground: RAIN reaches peg 4 from peg 0; BOW then reaches peg 7 from peg 4.
    background: The lit 0, 4, 7 pegs show RAIN | BOW spans the whole banner.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: dp := make([]bool, len(s)+1); dp[0] = true
        visible_proof: The single banner spells R A I N B O W; the two dictionary stamps
          read RAIN and BOW.
        handoff: 'Full verified input: s="rainbow", wordDict=["rain","bow"]. The target
          answer is true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if dp[j] && dict[s[j:i]] { dp[i] = true }
        visible_proof: RAIN reaches peg 4 from peg 0; BOW then reaches peg 7 from peg 4.
        handoff: A prefix end i is reachable only when some earlier reachable j is
          followed by a dictionary word s[j:i].
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return dp[len(s)]
        visible_proof: The lit 0, 4, 7 pegs show RAIN | BOW spans the whole banner.
        handoff: For s="rainbow" and wordDict=["rain","bow"], dp[7] is true; an empty s
          returns true from dp[0].
  causal_inference:
    visual_paradox: A single RAINBOW banner becomes two valid stamped words without
      reordering any letter.
    constraint_question: Why does peg 7 light only after peg 4 already has a valid path?
    invariant_rule: A prefix is reachable when an earlier reachable boundary is
      followed by a dictionary word.
    code_mapping: if dp[j] && dict[s[j:i]] { dp[i] = true }
    counterfactual:
      scenario: What if Buffer lit peg 7 solely because BOW appears at the end?
      consequence: An unreachable preceding prefix could be hidden, falsely claiming a
        complete segmentation.
  anchor:
    technique: Reachable-prefix dynamic programming
    performer: buffer
    action: Buffer fastens the seam between the two valid dictionary segments.
    apparatus: a Tile Weaver Gallery paint-and-banner alcove with a seven-letter
      banner and reachable seam pegs
    expression: A single RAINBOW banner becomes two valid stamped words without
      reordering any letter.
  witness: null
  data:
    representation: a Tile Weaver Gallery paint-and-banner alcove with a
      seven-letter banner and reachable seam pegs
    input_sample: s="rainbow", wordDict=["rain","bow"]
    solution_target: true; RAIN | BOW reaches index 7
  visible_motion: Buffer clicks the seam after RAIN, then reaches the end through
    the BOW stamp.
  sensory_tells:
    - The center seam clasp gives a dry brass click.
    - Watercolor paper rustles as the two banner segments settle.
  event_effects: []
  subordinate_texture_details:
    - Watercolor feathering
    - Paper fibers
    - Brass peg wear
    - Glue dots
    - Cedar grain
    - Tiny brush hairs
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
