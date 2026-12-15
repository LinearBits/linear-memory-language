# Swap Even Odd — a physical invariant in a Tile Weaver Gallery toy-repair shelf with copper dividers between block pairs

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-swap-even-odd
  id: strings-swap-even-odd-depth-v3-2026-10-27
  source_room_id: prep-strings-swap-even-odd
  source_problem_id: prep-strings-swap-even-odd
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-swap-even-odd-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Buffer exchanges one pair of byte blocks at a time and advances by two.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery toy-repair shelf with copper dividers
    between block pairs
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What order remains after Buffer swaps each pair of ABCDEF?
    domain_question: Which neighboring blocks share a copper pair divider?
    physical_evidence: All six blocks change neighbors while none crosses a copper pair divider.
    reveal: Swap Even Odd — Swap independent adjacent pairs
  depth_layout:
    foreground: The upper shelf reads A B | C D | E F.
    midground: "Each pair reverses locally: B A | D C | F E."
    background: The lower shelf reads B A | D C | F E after the final exchange.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: b := []byte(s)
        visible_proof: The upper shelf reads A B | C D | E F.
        handoff: 'Full verified input: s="abcdef". The target string is "badcfe".'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for i := 0; i+1 < len(b); i += 2 { b[i], b[i+1] = b[i+1], b[i] }
        visible_proof: "Each pair reverses locally: B A | D C | F E."
        handoff: The loop advances by two, so a character never crosses a pair boundary.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return string(b)
        visible_proof: The lower shelf reads B A | D C | F E after the final exchange.
        handoff: For s="abcdef", return "badcfe"; for odd length, the final block has no
          partner and stays put.
  causal_inference:
    visual_paradox: All six blocks change neighbors while none crosses a copper pair divider.
    constraint_question: Why can E and F exchange without C or D moving again?
    invariant_rule: Swap only even-indexed characters with the next character; step
      by two and leave an unmatched tail.
    code_mapping: for i := 0; i+1 < len(b); i += 2 { b[i], b[i+1] = b[i+1], b[i] }
    counterfactual:
      scenario: What if Buffer advanced the loop by one after each swap?
      consequence: A block would be swapped again with a member of another pair.
  anchor:
    technique: Swap independent adjacent pairs
    performer: buffer
    action: Buffer exchanges only the two blocks in the last pair.
    apparatus: a Tile Weaver Gallery toy-repair shelf with copper dividers between
      block pairs
    expression: All six blocks change neighbors while none crosses a copper pair divider.
  witness: null
  data:
    representation: a Tile Weaver Gallery toy-repair shelf with copper dividers
      between block pairs
    input_sample: s="abcdef"
    solution_target: '"badcfe"'
  visible_motion: Buffer exchanges the final E and F toy blocks inside their
    copper pair divider.
  sensory_tells:
    - Two painted blocks tap as Buffer trades their slots.
    - Copper dividers ring faintly against the cedar shelf.
  event_effects: []
  subordinate_texture_details:
    - Toy block paint chips
    - Copper patina
    - Cedar shelf grain
    - Woven felt liner
    - Tiny screws
    - Wool dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
