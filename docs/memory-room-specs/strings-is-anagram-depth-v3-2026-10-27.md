# Is Anagram — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-is-anagram
  id: strings-is-anagram-depth-v3-2026-10-27
  source_room_id: prep-strings-is-anagram
  source_problem_id: prep-strings-is-anagram
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-is-anagram-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1) for lowercase alphabet
    friction_model: The two racks are processed once and a fixed 26-slot count board must end at zero.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with two sealed word racks and a cancellation balance
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Do RAT and CAR contain the same letters with the same multiplicities?
    domain_question: Which count condition proves two strings are anagrams?
    physical_evidence: RAT and CAR are the same length and share R and A, yet one tile remains unmatched on each side.
    reveal: Is Anagram — Paired frequency cancellation
  depth_layout:
    foreground: The source rack reads RAT and the target rack reads CAR, each with three tiles.
    midground: The shared R and A pairs cancel; C and T remain as different tile kinds.
    background: The scale holds C on one side and T on the other; cancellation cannot finish.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if len(s) != len(t) { return false }; var counts [26]int
        visible_proof: The source rack reads RAT and the target rack reads CAR, each with three tiles.
        handoff: 'Full verified counterexample: s="rat", t="car"; expected false. Length equality alone cannot prove anagram status.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for i := 0; i < len(s); i++ { counts[s[i]-'a']++; counts[t[i]-'a']-- }
        visible_proof: The shared R and A pairs cancel; C and T remain as different tile kinds.
        handoff: Add source counts and subtract target counts so matching multiplicities reach zero.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for _, count := range counts { if count != 0 { return false } }; return true
        visible_proof: The scale holds C on one side and T on the other; cancellation cannot finish.
        handoff: The verified result is false. By contrast, anagram and nagaram cancel every letter and return true.
  causal_inference:
    visual_paradox: RAT and CAR are the same length and share R and A, yet one tile remains unmatched on each side.
    constraint_question: Why can equal length and two shared letters still fail?
    invariant_rule: Every letter count must cancel to zero; length alone does not establish an anagram.
    code_mapping: for i := 0; i < len(s); i++ { counts[s[i]-'a']++; counts[t[i]-'a']-- }
    counterfactual:
      scenario: What if Buffer compared only sorted word lengths or the number of distinct letters?
      consequence: RAT and CAR would pass despite the unmatched T and C.
  anchor:
    technique: Paired frequency cancellation
    performer: buffer
    action: Buffer places one unmatched C tile on the brass balance.
    apparatus: the tile weaver’s gallery with two sealed word racks and a cancellation balance
    expression: RAT and CAR are the same length and share R and A, yet one tile remains unmatched on each side.
  witness: null
  data:
    representation: the tile weaver’s gallery with two sealed word racks and a cancellation balance
    input_sample: s="rat", t="car"
    solution_target: false; C and T remain unmatched
  visible_motion: Buffer lowers C onto the balance, leaving unmatched C and T after shared R and A cancel.
  sensory_tells:
    - The C tile makes one brass-pan tap.
    - The scale chains tremble at the unequal letter identities.
  event_effects: []
  subordinate_texture_details:
    - Brass weights
    - Cedar rack grain
    - Woven rug
    - Linen apron seam
    - Dust in a sunbeam
    - Warm lamp filament
  trap: "Destiny peeks from a small side hatch marked C ≠ T → false. The unmatched letter counts in RAT versus CAR trigger the early false return."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
