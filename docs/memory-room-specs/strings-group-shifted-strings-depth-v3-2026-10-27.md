# Group Shifted Strings — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-group-shifted-strings
  id: strings-group-shifted-strings-depth-v3-2026-10-27
  source_room_id: prep-strings-group-shifted-strings
  source_problem_id: prep-strings-group-shifted-strings
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-group-shifted-strings-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(total input letters)
    space: O(total input letters) including groups and keys
    friction_model: Buffer measures only the bridges between neighboring letters on each strip.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with bridge-linked word strips and a brass alphabet wheel
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do ABC, BCD, and XYZ belong together?
    domain_question: Which signature survives a uniform alphabet shift and wraparound?
    physical_evidence: ABC and XYZ sit far apart on the alphabet wheel yet fit the same drawer.
    reveal: Group Shifted Strings — Modulo-26 adjacent-gap signature
  depth_layout:
    foreground: ABC, BCD, XYZ, and AZ arrive as separate physical strips.
    midground: ABC, BCD, and XYZ have equal short bridges between adjacent letters; AZ has one long bridge.
    background: The XYZ strip joins ABC and BCD; AZ remains in its own drawer.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: groups := map[string][]string{}
        visible_proof: ABC, BCD, XYZ, and AZ arrive as separate physical strips.
        handoff: 'Full sample input: ["abc","bcd","xyz","az"]. A shift changes each letter by the same amount with z wrapping to a.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: delta := (int(word[i]) - int(word[i-1]) + 26) % 26; key = append(key, byte(delta))
        visible_proof: ABC, BCD, and XYZ have equal short bridges between adjacent letters; AZ has one long bridge.
        handoff: Normalize each adjacent letter difference modulo 26. The absolute starting letter is irrelevant.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: groups[string(key)] = append(groups[string(key)], word); for _, bucket := range groups { result = append(result, bucket) }; return result
        visible_proof: The XYZ strip joins ABC and BCD; AZ remains in its own drawer.
        handoff: Verified groups are [abc,bcd,xyz] and [az], in any group order. One-letter strings all share the empty gap key.
  causal_inference:
    visual_paradox: ABC and XYZ sit far apart on the alphabet wheel yet fit the same drawer.
    constraint_question: Which property stays unchanged when every letter advances together?
    invariant_rule: Adjacent modulo-26 gaps remain equal under a uniform shift.
    code_mapping: delta := (int(word[i]) - int(word[i-1]) + 26) % 26; key = append(key, byte(delta))
    counterfactual:
      scenario: What if Buffer compared only the first character?
      consequence: ABC and XYZ would be split even though their gap patterns match.
  anchor:
    technique: Modulo-26 adjacent-gap signature
    performer: buffer
    action: Buffer slides one XYZ strip into the matching cedar drawer.
    apparatus: the tile weaver’s gallery with bridge-linked word strips and a brass alphabet wheel
    expression: ABC and XYZ sit far apart on the alphabet wheel yet fit the same drawer.
  witness: null
  data:
    representation: the tile weaver’s gallery with bridge-linked word strips and a brass alphabet wheel
    input_sample: strings=["abc","bcd","xyz","az"]
    solution_target: groups [abc,bcd,xyz] and [az], in any order
  visible_motion: Buffer adds XYZ to the ABC and BCD drawer because every strip has two one-step brass bridges.
  sensory_tells:
    - The XYZ strip gives one wood-on-felt slide.
    - The brass alphabet wheel hums faintly at its axle.
  event_effects: []
  subordinate_texture_details:
    - Brass screws
    - Cedar scuffs
    - Felt lining
    - Woven rug fibers
    - Dust motes
    - Ceramic ink pot
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
