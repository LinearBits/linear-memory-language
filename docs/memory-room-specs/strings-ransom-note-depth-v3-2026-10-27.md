# Ransom Note — a physical invariant in a Tile Weaver Gallery newspaper craft alcove with a clipping tray and paper note

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-ransom-note
  id: strings-ransom-note-depth-v3-2026-10-27
  source_room_id: prep-strings-ransom-note
  source_problem_id: prep-strings-ransom-note
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-ransom-note-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(m+n)
    space: O(1)
    friction_model: Buffer counts ASCII letters in the magazine once and spends each
      requested letter once.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery newspaper craft alcove with a clipping tray
    and paper note
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can Buffer spell AAB from the three BAA magazine clippings?
    domain_question: Which source letters remain available after each clipping is spent?
    physical_evidence: Two identical A shapes appear on the note even though each
      magazine clipping can be taken only once.
    reveal: Ransom Note — Consumable character frequencies
  depth_layout:
    foreground: The magazine tray holds B, A, A; the requested note reads A, A, B.
    midground: The first two A clippings are consumed; Buffer now uses the one B.
    background: The paper note reads A A B, made from exactly the three available
      clippings.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: stock := map[byte]int{}; for i := range magazine {
          stock[magazine[i]]++ }
        visible_proof: The magazine tray holds B, A, A; the requested note reads A, A, B.
        handoff: 'Full verified input: note="aab", magazine="baa". The target answer is
          true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for i := range note { if stock[note[i]] == 0 { return false };
          stock[note[i]]-- }
        visible_proof: The first two A clippings are consumed; Buffer now uses the one B.
        handoff: A letter with zero remaining copies cannot be used again, even if its
          shape is visible in the completed note.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return true
        visible_proof: The paper note reads A A B, made from exactly the three available
          clippings.
        handoff: For note="aab" and magazine="baa", no count goes below zero, so return
          true; note="aa", magazine="ab" returns false.
  causal_inference:
    visual_paradox: Two identical A shapes appear on the note even though each
      magazine clipping can be taken only once.
    constraint_question: Why can a pasted letter shape no longer be taken from the magazine again?
    invariant_rule: "A frequency count is a consumable supply: spend one copy per
      note letter and fail at zero."
    code_mapping: for i := range note { if stock[note[i]] == 0 { return false };
      stock[note[i]]-- }
    counterfactual:
      scenario: What if Buffer let one A clipping pay for both A positions?
      consequence: A note requiring more A copies than the magazine contains would
        incorrectly pass.
  anchor:
    technique: Consumable character frequencies
    performer: buffer
    action: Buffer spends one final A clipping from the magazine tray.
    apparatus: a Tile Weaver Gallery newspaper craft alcove with a clipping tray and
      paper note
    expression: Two identical A shapes appear on the note even though each magazine
      clipping can be taken only once.
  witness: null
  data:
    representation: a Tile Weaver Gallery newspaper craft alcove with a clipping
      tray and paper note
    input_sample: note="aab", magazine="baa"
    solution_target: true; the B and both A clippings are consumed
  visible_motion: Buffer presses the final A clipping into a three-letter paper note.
  sensory_tells:
    - A tiny glue dot tacks the final A to rough paper.
    - The scissors make a dry snip beside the empty clipping tray.
  event_effects: []
  subordinate_texture_details:
    - Torn paper fibers
    - Scissor nick on clipping edge
    - Brass tack head
    - Frayed felt desk mat
    - Cedar grain
    - Pinhead glue spot
  trap: "Destiny peeks from a separate hatch marked note=AAA, magazine=BA → false. Its second unavailable A trips the stock-zero return, apart from the valid AAB from BAA sample."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
