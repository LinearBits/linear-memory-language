# Isomorphic Strings — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-is-isomorphic
  id: strings-is-isomorphic-depth-v3-2026-10-27
  source_room_id: prep-strings-is-isomorphic
  source_problem_id: prep-strings-is-isomorphic
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-is-isomorphic-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1) for ASCII alphabet
    friction_model: Buffer checks each aligned position once against two bounded lock cabinets.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with parallel letter rails and two-way brass locks
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can EGG be relabeled as ADD without a mapping conflict?
    domain_question: Why must both forward and reverse maps agree?
    physical_evidence: Two different G positions pull on the same D lock while no other source may claim it.
    reveal: Isomorphic Strings — Two-way character mapping
  depth_layout:
    foreground: The top rail is E-G-G and the lower rail is A-D-D.
    midground: E owns A and G owns D; the second G cannot choose a different destination lock.
    background: The repeated G threads converge on D without contradicting the E-to-A assignment.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if len(s) != len(t) { return false }; forward := map[byte]byte{}; reverse := map[byte]byte{}
        visible_proof: The top rail is E-G-G and the lower rail is A-D-D.
        handoff: 'Full verified sample: s="egg", t="add"; expected true. Both strings have equal length and correspond position by position.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if v, ok := forward[a]; ok && v != b { return false }; if v, ok := reverse[b]; ok && v != a { return false }
        visible_proof: E owns A and G owns D; the second G cannot choose a different destination lock.
        handoff: Check both forward and reverse maps so one source never forks and two sources never collide.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: forward[a], reverse[b] = b, a; return true
        visible_proof: The repeated G threads converge on D without contradicting the E-to-A assignment.
        handoff: The verified answer is true. In foo/bar, the repeated o would need both a and r, so it is false.
  causal_inference:
    visual_paradox: Two different G positions pull on the same D lock while no other source may claim it.
    constraint_question: Why may both G occurrences choose D, but a different source letter may not?
    invariant_rule: A bijection permits repeated use of one source-to-target pair but forbids either direction from contradicting an earlier pair.
    code_mapping: if v, ok := forward[a]; ok && v != b { return false }; if v, ok := reverse[b]; ok && v != a { return false }
    counterfactual:
      scenario: What if a second source letter also claimed the D lock?
      consequence: Two source characters would collapse onto one target, violating the reverse mapping.
  anchor:
    technique: Two-way character mapping
    performer: buffer
    action: Buffer tightens one G-to-D thread while the E-to-A thread stays fixed.
    apparatus: the tile weaver’s gallery with parallel letter rails and two-way brass locks
    expression: Two different G positions pull on the same D lock while no other source may claim it.
  witness: null
  data:
    representation: the tile weaver’s gallery with parallel letter rails and two-way brass locks
    input_sample: s="egg", t="add"
    solution_target: true; E maps to A and both G positions map to D
  visible_motion: Buffer pulls the second G-to-D thread taut; both G positions consistently use the same D lock.
  sensory_tells:
    - The second G-to-D thread tightens with one faint twang.
    - A brass destination lock clicks shut.
  event_effects: []
  subordinate_texture_details:
    - Brass pins
    - Cedar grain
    - Woven thread fibers
    - Paper label edges
    - Dust shaft
    - Miniature lamp
  trap: "Destiny peeks from a separate hatch marked ab→cc → false. Both source letters mapping to c violates the reverse one-to-one guard; the valid EGG→ADD ropes remain distinct."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
