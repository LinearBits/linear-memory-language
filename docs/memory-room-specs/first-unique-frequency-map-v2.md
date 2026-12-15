# First Unique Character in a String — frequency-map room

This main room borrows the timber counting hall and brass key cabinet from Build a Frequency Table, then adds Buffer's original-order tile rail. The cabinet plaque reads “frequency map”; the lower-right brief reads “count then scan.”

```yaml
room:
  problem: prep-strings-find-first-unique-character
  id: first-unique-earliest-singleton
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: web/public/assets/scene-book/first-unique-earliest-singleton.webp
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(Σ)
    friction_model: The full rail is counted once, then read left to right until the first one-bead key.
  palace_wing: The Tile Weaver’s Gallery
  setting: timber-counting-hall-with-letter-rail
  setting_line: A cedar letter rail stands before the familiar brass frequency cabinet inside the string gallery.
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: Buffer points to B at zero-based index 2 on the AABC rail.
    midground: The A pouch holds two beads while B and C hold one each.
    background: The cabinet's brass plaque names the frequency map; an empty answer slip waits beside the rail.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'cnt := map[byte]int{}; for i := 0; i < len(s); i++ { cnt[s[i]]++ }'
        visible_proof: AABC yields A→2, B→1, and C→1 across three pouches.
        handoff: Finish every count before choosing a position.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for i := 0; i < len(s); i++ { if cnt[s[i]] == 1 { return i } }'
        visible_proof: The first two rail positions are A and fail; B at index 2 has one bead.
        handoff: Return B's original position, before C's later singleton.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if cnt[s[i]] == 1 { return i }'
        visible_proof: B's index plate reads 2 beneath the chosen rail tile.
        handoff: Return the original position of the first singleton.
  causal_inference:
    visual_paradox: The cabinet has two one-bead keys, yet only B reaches the answer slip.
    constraint_question: What chooses B rather than the equally unique C?
    invariant_rule: After the complete frequency pass, scan the original string order and return the first index with count one.
    code_mapping: 'for i := 0; i < len(s); i++ { if cnt[s[i]] == 1 { return i } }'
    counterfactual:
      scenario: Read singleton keys in cabinet order instead of rail order.
      consequence: The earliest original index is not guaranteed.
  anchor:
    technique: frequency map followed by original-order scan
    performer: buffer
    action: Buffer turns one brass pointer onto B at rail index 2.
    apparatus: shared brass frequency cabinet, tally pouches, and indexed cedar letter rail
  witness: null
  data:
    representation: Four letter tiles AABC, three key pouches with counts 2,1,1, and one original-order pointer; attached frequency-map plaque and lower-right method brief.
    input_sample: 's=AABC'
    solution_target: 'first unique index 2 (B)'
  visible_motion: Only Buffer's pointer moves from the second A to B.
  sensory_tells:
    - The one-bead B pouch pulls its woven mouth into a narrow fold.
    - Fine dust glows above the cedar rail in warm light.
  event_effects: []
  trap: null
```

The `first-unique-count-whole-rail.webp` and `first-unique-no-singleton.webp` plates show the full-count requirement and the AABB → −1 boundary. They share the same labeled cabinet and method brief in the room display.
