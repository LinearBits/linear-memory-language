# Find Repeated Substrings of Size K — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-find-repeated-substrings-size-k
  id: strings-repeated-substrings-size-k-depth-v3-2026-10-27
  source_room_id: prep-strings-find-repeated-substrings-size-k
  source_problem_id: prep-strings-find-repeated-substrings-size-k
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-repeated-substrings-size-k-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O((n-k+1)k) with substring hashing
    space: O((n-k+1)k) for stored distinct substrings
    friction_model: The frame moves one slot at a time and every viewed k-letter segment is hashed for its tally.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with one letter rail, two brass three-slot frames, and a tally drawer
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which length-three word appears twice in BANANA?
    domain_question: How does a fixed window count overlapping occurrences exactly once in the answer?
    physical_evidence: Two matching three-letter views share a physical letter yet count as separate occurrences.
    reveal: Find Repeated Substrings of Size K — Fixed-length substring tally
  depth_layout:
    foreground: A single B-A-N-A-N-A rail sits below two three-slot frames.
    midground: The second ANA frame overlaps the first on one A; the counter receives its second peg.
    background: The ANA drawer shows two pegs, but only one output ticket is needed.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: for i := 0; i+k <= len(s); i++ { sub := s[i:i+k] }
        visible_proof: A single B-A-N-A-N-A rail sits below two three-slot frames.
        handoff: 'Full sample: s="banana", k=3. A window takes exactly three consecutive bytes at each possible start.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: seen[sub]++; if seen[sub] == 2 { result = append(result, sub) }
        visible_proof: The second ANA frame overlaps the first on one A; the counter receives its second peg.
        handoff: "Sliding one position at a time permits overlapping occurrences: banana has ANA at starts 1 and 3."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return result
        visible_proof: The ANA drawer shows two pegs, but only one output ticket is needed.
        handoff: The verified result is ["ana"]. Emitting only when a count first reaches two avoids duplicate results.
  causal_inference:
    visual_paradox: Two matching three-letter views share a physical letter yet count as separate occurrences.
    constraint_question: Why may the two ANA windows overlap and still represent different starts?
    invariant_rule: Check every length-k slice, including overlaps, and emit a substring exactly when its tally reaches two.
    code_mapping: seen[sub]++; if seen[sub] == 2 { result = append(result, sub) }
    counterfactual:
      scenario: What if Buffer skipped ahead by k slots after each window?
      consequence: Overlapping repeats such as ANA in banana would be missed.
  anchor:
    technique: Fixed-length substring tally
    performer: buffer
    action: Buffer moves one three-slot frame rightward across BANANA.
    apparatus: the tile weaver’s gallery with one letter rail, two brass three-slot frames, and a tally drawer
    expression: Two matching three-letter views share a physical letter yet count as separate occurrences.
  witness: null
  data:
    representation: the tile weaver’s gallery with one letter rail, two brass three-slot frames, and a tally drawer
    input_sample: s="banana", k=3
    solution_target: '["ana"]; starts 1 and 3 overlap at one A'
  visible_motion: Buffer slides the second three-slot frame to the final ANA, overlapping the earlier ANA at one A tile.
  sensory_tells:
    - The moving brass frame gives one soft rail scrape.
    - Two pegs chime together in the ANA tally drawer.
  event_effects: []
  subordinate_texture_details:
    - Worn cedar grain
    - Brass rivets
    - Glass scratches
    - Felt rug fibers
    - Warm dust motes
    - Ceramic spool
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
