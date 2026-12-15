# Longest Happy String — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-longest-happy-string
  id: strings-longest-happy-string-depth-v3-2026-10-27
  source_room_id: prep-strings-longest-happy-string
  source_problem_id: prep-strings-longest-happy-string
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-longest-happy-string-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(a+b+c)
    space: O(1) auxiliary excluding the output string
    friction_model: Only three piles are compared each turn; every appended tile is handled once.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with three supply jars and a spring-loaded triple-repeat gate
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does one C stay unused even though the output can grow no longer safely?
    domain_question: Which greedy choice keeps a string long without ever making three equal letters?
    physical_evidence: A supply tile remains, yet adding it would make the valid output break the no-three rule.
    reveal: Longest Happy String — Highest safe remaining count
  depth_layout:
    foreground: The jars begin with A=1, B=1, C=7; an earlier Buffer smiles and reaches for the largest safe C pile rather than the tiny A or B piles.
    midground: The ribbon reads C-C-A-C-C-B-C-C; its last two C tiles close the gate against a third.
    background: One C remains in Buffer’s hand, but C-C-C would violate the rule.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: letters := []struct{ ch byte; count int }{{'a', a}, {'b', b}, {'c', c}}
        visible_proof: The jars begin with A=1, B=1, C=7; an earlier Buffer smiles and reaches for the largest safe C pile rather than the tiny A or B piles.
        handoff: "Full verified input: a=1, b=1, c=7. The output may use at most those counts and may not contain aaa, bbb, or ccc."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: sort.Slice(letters, func(i, j int) bool { return letters[i].count > letters[j].count }); if len(out) >= 2 && out[len(out)-1] == ch && out[len(out)-2] == ch { continue }
        visible_proof: The ribbon reads C-C-A-C-C-B-C-C; its last two C tiles close the gate against a third.
        handoff: Re-sort the three piles by remaining count, then choose the highest pile that does not make three equal tail letters.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if !placed { break }; return string(out)
        visible_proof: One C remains in Buffer’s hand, but C-C-C would violate the rule.
        handoff: The verified longest example output is "ccaccbcc" (length 8); the seventh C stays unused.
  causal_inference:
    visual_paradox: A supply tile remains, yet adding it would make the valid output break the no-three rule.
    constraint_question: Why can the last C not follow the C-C tail?
    invariant_rule: Choose the largest remaining pile that does not create three equal consecutive letters; stop when none is safe.
    code_mapping: sort.Slice(letters, func(i, j int) bool { return letters[i].count > letters[j].count }); if len(out) >= 2 && out[len(out)-1] == ch && out[len(out)-2] == ch { continue }
    counterfactual:
      scenario: What if Buffer always picked C merely because it had the largest original count?
      consequence: A C-C-C run would form before the smaller A and B could separate C pairs.
  anchor:
    technique: Highest safe remaining count
    performer: buffer
    action: Buffer tries to append one remaining C tile to the output ribbon.
    apparatus: the tile weaver’s gallery with three supply jars and a spring-loaded triple-repeat gate
    expression: A supply tile remains, yet adding it would make the valid output break the no-three rule.
  witness: null
  data:
    representation: the tile weaver’s gallery with three supply jars and a spring-loaded triple-repeat gate
    input_sample: a=1, b=1, c=7
    solution_target: '"ccaccbcc" length 8; one C remains unused'
  visible_motion: The earlier Buffer celebrates the larger safe C choice while the final Buffer raises the last C and the triple-repeat gate blocks it after the C-C tail.
  sensory_tells:
    - The triple-repeat gate snaps shut with one metallic clack.
    - The held C tile rattles against the felt guard.
  event_effects: []
  subordinate_texture_details:
    - Brass hinge
    - Felt gasket
    - Cedar grain
    - Spun-wool rug
    - Sawdust
    - Incandescent lamp
  trap: A tiny boarded door in the entry-side wall holds Destiny beside three C tiles, exposing the invalid continuation that Buffer avoids when the gate closes.
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
