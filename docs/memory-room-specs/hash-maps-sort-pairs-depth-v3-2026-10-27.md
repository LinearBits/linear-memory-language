# Sort Pairs — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-sort-pairs
  id: hash-maps-sort-pairs-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-sort-pairs
  source_problem_id: prep-hash-maps-sort-pairs
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-sort-pairs-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: A successor table and destination set identify the start, then
      each card is visited once.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry brass link rail with three loose successor cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry brass link rail with three loose successor cards?
    domain_question: How can shuffled cards form one continuous route without
      repeatedly sorting them?
    physical_evidence: The cards arrive C→D, A→B, B→C but form one uninterrupted A-to-D route.
    reveal: Sort Pairs — find the source absent from destinations and follow successors
  depth_layout:
    foreground: Three loose cards read C→D, A→B, and B→C in that shuffled input order.
    midground: A appears as a source but never a destination, so the chain must
      begin at A.
    background: The finished rail orders A→B, B→C, C→D and ends at D.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "dest := make(map[string]bool, len(inputMap)); for _, v := range inputMap { dest[v] = true }"
        visible_proof: Three loose cards read C→D, A→B, and B→C in that shuffled input order.
        handoff: 'Full verified input: inputMap={A:B, B:C, C:D}. Target route:
          ["A-B","B-C","C-D"]. The loose cards are shown shuffled.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "var start string; for k := range inputMap { if !dest[k] { start = k; break } }"
        visible_proof: A appears as a source but never a destination, so the chain must
          begin at A.
        handoff: The source not present among destination values is the unique head of
          this unbranched chain.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "var route []string; cur := start; for { next, ok := inputMap[cur]; if !ok { break }; route = append(route, cur+\"-\"+next); cur = next }; return route"
        visible_proof: The finished rail orders A→B, B→C, C→D and ends at D.
        handoff: Walk from A through the successor map until no next pair remains;
          return three origin-destination strings in route order.
  causal_inference:
    visual_paradox: The cards arrive C→D, A→B, B→C but form one uninterrupted A-to-D route.
    constraint_question: How can shuffled cards form one continuous route without
      repeatedly sorting them?
    invariant_rule: The chain starts at the source absent from the destination set
      and continues through successor lookups.
    code_mapping: "dest := make(map[string]bool, len(inputMap)); for _, v := range inputMap { dest[v] = true }; var start string; for k := range inputMap { if !dest[k] { start = k; break } }; var route []string; cur := start; for { next, ok := inputMap[cur]; if !ok { break }; route = append(route, cur+\"-\"+next); cur = next }; return route"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness starts at C because that card was first in input, the A→B
        and B→C links are stranded.
  anchor:
    technique: find the source absent from destinations and follow successors
    performer: ness
    action: Ness links the B→C card between A→B and C→D.
    apparatus: the Sunlit Linear Pantry brass link rail with three loose successor cards
    expression: The cards arrive C→D, A→B, B→C but form one uninterrupted A-to-D route.
  witness: null
  data:
    representation: the Sunlit Linear Pantry brass link rail with three loose successor cards
    input_sample: 'Full verified input: inputMap={A:B, B:C, C:D}. Target route:
      ["A-B","B-C","C-D"]. The loose cards are shown shuffled.'
    solution_target: Walk from A through the successor map until no next pair
      remains; return three origin-destination strings in route order.
  visible_motion: Ness links the B→C card between A→B and C→D.
  sensory_tells:
    - Each ringed card clicks onto the rail.
    - The linked row gives a soft wooden rattle.
  event_effects:
    - event: Ness links the B→C card to the brass route rail.
      evidence: The unsorted tray still shows C→D, A→B, B→C while the rail now reads A→B, B→C, C→D.
      effect: Following each destination as the next source makes one A-to-D chain.
  difficulty_rug: One neutral jute rug on the foreground tabletop has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Scuffed card corners
    - Brass ring scratches
    - Cedar rail grain
    - Worn paper lettering
    - Tiny hinge pins
    - Pantry dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
