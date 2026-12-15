# Longest Common Prefix — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-longest-common-prefix
  id: strings-longest-common-prefix-depth-v3-2026-10-27
  source_room_id: prep-strings-longest-common-prefix
  source_problem_id: prep-strings-longest-common-prefix
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-longest-common-prefix-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(number of words times shortest compared prefix)
    space: O(1) extra excluding returned prefix
    friction_model: Buffer checks one vertical column at a time until any ribbon disagrees or ends.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with three aligned letter ribbons and one brass divider
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How far can FLOWER, FLOW, and FLIGHT share their front columns?
    domain_question: What makes the first mismatching column the exact answer boundary?
    physical_evidence: The top two ribbons continue with O while the third forces all three ribbons to stop after L.
    reveal: Longest Common Prefix — Vertical prefix scan
  depth_layout:
    foreground: FLOWER, FLOW, and FLIGHT each start in the same leftmost F-L slots.
    midground: The third column is O, O, I; the first disagreement stops the scan.
    background: The divider keeps F-L on the common side and leaves every later tile out.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if len(strs) == 0 { return "" }; first := strs[0]
        visible_proof: FLOWER, FLOW, and FLIGHT each start in the same leftmost F-L slots.
        handoff: 'Full verified input: ["flower","flow","flight"]; target output is "fl".'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if i >= len(word) || word[i] != first[i] { return first[:i] }
        visible_proof: The third column is O, O, I; the first disagreement stops the scan.
        handoff: At each position in the first word, every other word must have that position and the same byte.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return first
        visible_proof: The divider keeps F-L on the common side and leaves every later tile out.
        handoff: The verified longest common prefix is "fl". If all columns of first match, return first.
  causal_inference:
    visual_paradox: The top two ribbons continue with O while the third forces all three ribbons to stop after L.
    constraint_question: Why can no later matching tile extend a prefix after a mismatch at the third column?
    invariant_rule: A common prefix ends at the first column missing from or unequal in any word.
    code_mapping: if i >= len(word) || word[i] != first[i] { return first[:i] }
    counterfactual:
      scenario: What if Buffer resumed comparing after the O-O-I mismatch?
      consequence: Any later agreement would be a shared subsequence, not a prefix.
  anchor:
    technique: Vertical prefix scan
    performer: buffer
    action: Buffer lowers one divider after the L column.
    apparatus: the tile weaver’s gallery with three aligned letter ribbons and one brass divider
    expression: The top two ribbons continue with O while the third forces all three ribbons to stop after L.
  witness: null
  data:
    representation: the tile weaver’s gallery with three aligned letter ribbons and one brass divider
    input_sample: strs=["flower","flow","flight"]
    solution_target: '"fl"'
  visible_motion: Buffer drops the brass divider immediately after the shared F-L columns when O-O-I conflict appears.
  sensory_tells:
    - The divider lands with one brass click.
    - The linen ribbons give a soft scrape beneath it.
  event_effects: []
  subordinate_texture_details:
    - Cedar grain
    - Brass rivets
    - Dyed linen ribbon
    - Woven rug
    - Dust beam
    - Chipped ceramic spool
  trap:
    wrong_approach: 'Continue comparing after the O/O/I mismatch in column 2.'
    manifestation: 'Destiny peeks from the right hatch with the saved FL swatch; the first mismatch returns the shared prefix FL.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
