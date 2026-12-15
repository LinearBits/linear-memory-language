# First Unique Character in a String — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-find-first-unique-character
  id: strings-first-unique-character-depth-v3-2026-10-27
  source_room_id: prep-strings-find-first-unique-character
  source_problem_id: prep-strings-find-first-unique-character
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-first-unique-character-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1) for lowercase alphabet
    friction_model: One pass fills the fixed-size cabinet; one pass along the rail stops at the earliest singleton.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a position rail and brass frequency cabinet
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which position is the first letter that occurs exactly once?
    domain_question: Why do we count before scanning original order?
    physical_evidence: One O appears early but cannot be chosen because two matching O tiles appear later.
    reveal: First Unique Character in a String — Frequency count then original-order scan
  depth_layout:
    foreground: The cabinet holds three pegs under O and one under N.
    midground: The wooden NOTEBOOK rail preserves each character’s position.
    background: Buffer’s pointer lands on N with the zero index plate beneath it.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: var count [26]int; for _, ch := range s { count[ch-'a']++ }
        visible_proof: The cabinet holds three pegs under O and one under N.
        handoff: 'Full sample: s="notebook". It contains n once and o three times; all counts are known before choosing a position.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for i := 0; i < len(s); i++ { if count[s[i]-'a'] == 1 { return i } }
        visible_proof: The wooden NOTEBOOK rail preserves each character’s position.
        handoff: The second pass tests the original sequence left to right; a frequency map alone cannot choose the first position.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if count[s[i]-'a'] == 1 { return i }; return -1
        visible_proof: Buffer’s pointer lands on N with the zero index plate beneath it.
        handoff: The verified answer is index 0. For aabb, every character repeats and the answer is -1.
  causal_inference:
    visual_paradox: One O appears early but cannot be chosen because two matching O tiles appear later.
    constraint_question: How can Buffer know an early tile is unique before the entire rail is counted?
    invariant_rule: Count the entire string first, then return the first original index whose total count is one.
    code_mapping: for i := 0; i < len(s); i++ { if count[s[i]-'a'] == 1 { return i } }
    counterfactual:
      scenario: What if Buffer chose the first tile seen only once so far during a single left-to-right pass?
      consequence: A later duplicate could invalidate that choice after it was returned.
  anchor:
    technique: Frequency count then original-order scan
    performer: buffer
    action: Buffer points to the first unique N tile.
    apparatus: the tile weaver’s gallery with a position rail and brass frequency cabinet
    expression: One O appears early but cannot be chosen because two matching O tiles appear later.
  witness: null
  data:
    representation: the tile weaver’s gallery with a position rail and brass frequency cabinet
    input_sample: s="notebook"
    solution_target: index 0; N is the first singleton
  visible_motion: Buffer turns a brass pointer onto the first N tile after checking the frequency cabinet.
  sensory_tells:
    - The selection pointer clicks onto N.
    - One brass peg rattles softly in the frequency cabinet.
  event_effects: []
  subordinate_texture_details:
    - Etched brass pegs
    - Cedar scuffs
    - Woven rug fibers
    - Dust in a sunbeam
    - Ceramic inkwell
    - Warm filament lamp
  trap: "Destiny peeks from a small side hatch marked N unique → return 0. The first singleton N at index zero triggers the immediate return from the NOTEBOOK scan."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
