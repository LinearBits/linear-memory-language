# Custom Sort String — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-custom-sort-string
  id: strings-custom-sort-string-depth-v3-2026-10-27
  source_room_id: prep-strings-custom-sort-string
  source_problem_id: prep-strings-custom-sort-string
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-custom-sort-string-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(length of s + length of order + alphabet size)
    space: O(1) extra excluding output
    friction_model: Buffer handles each counted tile once; the fixed 26-slot tray does not grow with input length.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a brass precedence rail and four-slot output ribbon
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can the output rearrange ABCD to obey C before B before A?
    domain_question: Which frequency pass preserves every copy while applying a custom order?
    physical_evidence: The output changes the input order but never changes the number of any letter.
    reveal: Custom Sort String — Frequency count then custom-order emission
  depth_layout:
    foreground: An empty source bowl retains four tile impressions while the four real tiles move to the output rail.
    midground: The brass rail forces C before B before A, even though the input arrived A-B-C-D.
    background: D remains outside the C-B-A rule and waits in a separate final basket.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: var count [26]int; for _, ch := range s { count[ch-'a']++ }
        visible_proof: An empty source bowl retains four tile impressions while the four real tiles move to the output rail.
        handoff: 'Full sample: order="cba", s="abcd"; input has one each of a, b, c, d.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for _, ch := range order { for count[ch-'a'] > 0 { out = append(out, byte(ch)); count[ch-'a']-- } }
        visible_proof: The brass rail forces C before B before A, even though the input arrived A-B-C-D.
        handoff: For each letter in order, append every counted copy and reduce its count to zero.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for i, n := range count { for n > 0 { out = append(out, byte(i)+'a'); n-- } }; return string(out)
        visible_proof: D remains outside the C-B-A rule and waits in a separate final basket.
        handoff: Appending the leftover d yields one valid output, "cbad"; its exact place among ordered groups is otherwise unconstrained.
  causal_inference:
    visual_paradox: The output changes the input order but never changes the number of any letter.
    constraint_question: Why can D wait outside the C-B-A rule without violating it?
    invariant_rule: Count every input character, emit ordered characters by that count, then emit remaining characters.
    code_mapping: for _, ch := range order { for count[ch-'a'] > 0 { out = append(out, byte(ch)); count[ch-'a']-- } }
    counterfactual:
      scenario: What if Buffer emitted the remaining D before counting all A, B, and C copies?
      consequence: The precedence rule might still hold in this sample, but a missing count would lose duplicates; every source tile must first be tallied.
  anchor:
    technique: Frequency count then custom-order emission
    performer: buffer
    action: Buffer slides the C tile into the first output slot.
    apparatus: the tile weaver’s gallery with a brass precedence rail and four-slot output ribbon
    expression: The output changes the input order but never changes the number of any letter.
  witness: null
  data:
    representation: the tile weaver’s gallery with a brass precedence rail and four-slot output ribbon
    input_sample: order="cba", s="abcd"
    solution_target: '"cbad" is one valid output'
  visible_motion: Buffer sets the C tile in front of B and A, following the overhead C-B-A precedence rail.
  sensory_tells:
    - The C tile taps the first brass slot.
    - The linen ribbon scrapes softly beneath the sliding tile.
  event_effects: []
  subordinate_texture_details:
    - Brass rivets
    - Cedar scuffs
    - Woven rug
    - Dust motes
    - Linen ribbon edge
    - Ceramic bead
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
