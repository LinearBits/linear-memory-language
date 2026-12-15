# Count Words Obtained After Adding a Letter — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-count-words-obtained-after-adding-a-letter
  id: strings-count-words-added-letter-depth-v3-2026-10-27
  source_room_id: prep-strings-count-words-obtained-after-adding-a-letter
  source_problem_id: prep-strings-count-words-obtained-after-adding-a-letter
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-count-words-added-letter-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(total characters in both word arrays)
    space: O(number of start words)
    friction_model: Buffer visits each letter at most once per word and tests each possible removed target letter.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a cedar start-word rack, target tray, and result tickets
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which target words can be made by adding exactly one new letter to a start word?
    domain_question: Which set representation ignores rearrangement while preserving exact membership?
    physical_evidence: TACK becomes equivalent to ACT when exactly one tile disappears, although its remaining letters sit in another order.
    reveal: Count Words Obtained After Adding a Letter — Bitmask hash-set lookup
  depth_layout:
    foreground: The ACT card owns the same three letter kinds as the target tray after one removal.
    midground: The K tile comes free from TACK; T, A, C remain, matching ACT despite their order.
    background: TACK and ACTI get green tickets; ACT fails because it has no added letter.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: mask := 0; for _, ch := range word { mask |= 1 << (ch - 'a') }; startMasks[mask] = true
        visible_proof: The ACT card owns the same three letter kinds as the target tray after one removal.
        handoff: "Full sample: startWords=[ant,act,tack], targetWords=[tack,act,acti]. One 26-bit mask represents each word because letters do not repeat within a word."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: remainder := targetMask &^ (1 << (ch - 'a')); if startMasks[remainder] { found = true; break }
        visible_proof: The K tile comes free from TACK; T, A, C remain, matching ACT despite their order.
        handoff: For each target mask, clear one of its set bits and look for the remainder among start masks.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if found { answer++ }; return answer
        visible_proof: TACK and ACTI get green tickets; ACT fails because it has no added letter.
        handoff: The verified sample returns 2. Break after the first matching removed letter so a target is counted at most once.
  causal_inference:
    visual_paradox: TACK becomes equivalent to ACT when exactly one tile disappears, although its remaining letters sit in another order.
    constraint_question: Why may Buffer ignore the order of T, A, and C but not the missing K?
    invariant_rule: Letter-set masks ignore order; removing one target bit must leave a start-word mask.
    code_mapping: remainder := targetMask &^ (1 << (ch - 'a')); if startMasks[remainder] { found = true; break }
    counterfactual:
      scenario: What if Buffer accepted TACK only because TACK itself is a start word?
      consequence: The target would be counted without adding a letter; exact one-letter growth requires a smaller start mask.
  anchor:
    technique: Bitmask hash-set lookup
    performer: buffer
    action: Buffer removes one K tile from the target tray.
    apparatus: the tile weaver’s gallery with a cedar start-word rack, target tray, and result tickets
    expression: TACK becomes equivalent to ACT when exactly one tile disappears, although its remaining letters sit in another order.
  witness:
    performer: bruno
    reaction: Bruno watches K leave TACK while ACT remains intact.
    target_of_gaze: the one removed K and the remaining ACT-equivalent set
  data:
    representation: the tile weaver’s gallery with a cedar start-word rack, target tray, and result tickets
    input_sample: startWords=[ant,act,tack], targetWords=[tack,act,acti]
    solution_target: 2; tack and acti qualify, act does not
  visible_motion: Buffer lifts K out of the TACK tray; the remaining T, A, and C can match start word ACT in any order.
  sensory_tells:
    - The single K tile clicks as Buffer lifts it free.
    - Woven rug fibers and paper tickets rustle in the gallery breeze.
  event_effects: []
  subordinate_texture_details:
    - Cedar rack grain
    - Brass tray fasteners
    - Woven rug fibers
    - Dust in a sunbeam
    - Chipped ceramic cup
    - Stamped ticket edges
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
