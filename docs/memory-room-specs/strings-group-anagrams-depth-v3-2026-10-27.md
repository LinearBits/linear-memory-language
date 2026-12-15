# Group Anagrams — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-group-anagrams
  id: strings-group-anagrams-depth-v3-2026-10-27
  source_room_id: prep-strings-group-anagrams
  source_problem_id: prep-strings-group-anagrams
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-group-anagrams-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(total input letters + 26 per word)
    space: O(total input letters) including grouped output
    friction_model: Buffer counts each letter once and files each card under one fixed-width signature.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with three cedar filing cubbies and bead-edged word cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which differently ordered words carry identical letter inventories?
    domain_question: What hash key groups equal multisets without depending on order?
    physical_evidence: Cards with visibly different letter order share one cubby while similar-looking BAT stays separate.
    reveal: Group Anagrams — Hash by 26-letter count signature
  depth_layout:
    foreground: Six word cards wait for filing; the ATE card is the one Buffer moves.
    midground: EAT, TEA, and ATE carry the same A-E-T beads despite different letter positions.
    background: TAN and NAT share a second cubby; BAT remains alone in a third.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: groups := map[[26]int][]string{}
        visible_proof: Six word cards wait for filing; the ATE card is the one Buffer moves.
        handoff: 'Full sample input: ["eat","tea","tan","ate","nat","bat"]. Each lowercase word is checked on its own.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: var key [26]int; for i := 0; i < len(word); i++ { key[word[i]-'a']++ }; groups[key] = append(groups[key], word)
        visible_proof: EAT, TEA, and ATE carry the same A-E-T beads despite different letter positions.
        handoff: A 26-count array is the map key; word order does not change the signature, but repeated letters do.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for _, bucket := range groups { result = append(result, bucket) }; return result
        visible_proof: TAN and NAT share a second cubby; BAT remains alone in a third.
        handoff: Verified output has groups [eat,tea,ate], [tan,nat], [bat], in any outer or inner order.
  causal_inference:
    visual_paradox: Cards with visibly different letter order share one cubby while similar-looking BAT stays separate.
    constraint_question: Why may EAT, TEA, and ATE share a drawer but BAT cannot?
    invariant_rule: The key is the full letter-count signature, so anagrams share a bucket regardless of order.
    code_mapping: var key [26]int; for i := 0; i < len(word); i++ { key[word[i]-'a']++ }; groups[key] = append(groups[key], word)
    counterfactual:
      scenario: What if Buffer keyed only by word length?
      consequence: BAT and EAT would incorrectly share a bucket despite different letters.
  anchor:
    technique: Hash by 26-letter count signature
    performer: buffer
    action: Buffer inserts the ATE card into its matching felt-lined cubby.
    apparatus: the tile weaver’s gallery with three cedar filing cubbies and bead-edged word cards
    expression: Cards with visibly different letter order share one cubby while similar-looking BAT stays separate.
  witness: null
  data:
    representation: the tile weaver’s gallery with three cedar filing cubbies and bead-edged word cards
    input_sample: strs=["eat","tea","tan","ate","nat","bat"]
    solution_target: groups [eat,tea,ate], [tan,nat], [bat], in any order
  visible_motion: Buffer files ATE beside EAT and TEA because all three cards carry the same A-E-T bead inventory.
  sensory_tells:
    - The ATE card scrapes the felt-lined drawer.
    - Three small letter beads tap the card edge.
  event_effects: []
  subordinate_texture_details:
    - Cedar grain
    - Brass hinges
    - Felt drawer lining
    - Paper card fibers
    - Dusty sunbeam
    - Woven rug
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
