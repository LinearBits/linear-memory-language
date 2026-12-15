# Strings Differ by One Character — a physical invariant in a Tile Weaver Gallery post office desk with aligned word passports and a paper masking sleeve

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-strings-differ-by-one-character
  id: strings-differ-one-character-depth-v3-2026-10-27
  source_room_id: prep-strings-strings-differ-by-one-character
  source_problem_id: prep-strings-strings-differ-by-one-character
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-differ-one-character-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n·L²) for n words of length L and copied wildcard signatures
    space: O(n·L) for one position's signatures
    friction_model: Buffer masks one aligned column across three equally wide
      passports and compares their remaining silhouettes.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery post office desk with aligned word passports
    and a paper masking sleeve
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Do any cards in ABCD, ACBD, AACD differ in exactly one position?
    domain_question: Which column can be hidden to make two distinct cards identical?
    physical_evidence: Two distinct passports become identical when just one aligned
      column is hidden.
    reveal: Strings Differ by One Character — One-position wildcard signature set
  depth_layout:
    foreground: Three distinct cards read A B C D, A C B D, and A A C D.
    midground: Masking column 1 makes the first and third cards both read A ? C D.
    background: A B C D and A A C D differ only in the second letter; the other two
      columns match.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: seen := map[string]bool{}
        visible_proof: Three distinct cards read A B C D, A C B D, and A A C D.
        handoff: 'Full verified input: dict=["abcd","acbd","aacd"]. The target answer is
          true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: key := word[:i] + "*" + word[i+1:]
        visible_proof: Masking column 1 makes the first and third cards both read A ? C D.
        handoff: The cards are distinct, so an identical wildcard signature at the same
          position means exactly one differing character.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if seen[key] { return true }; seen[key] = true
        visible_proof: A B C D and A A C D differ only in the second letter; the other
          two columns match.
        handoff: For dict=["abcd","acbd","aacd"], repeated key "a*cd" returns true;
          ["ab","cd","yz"] returns false.
  causal_inference:
    visual_paradox: Two distinct passports become identical when just one aligned
      column is hidden.
    constraint_question: Why does the repeated A?CD silhouette prove only one
      original character differs?
    invariant_rule: A repeated one-position wildcard signature proves all other
      positions match, so exactly one differs.
    code_mapping: key := word[:i] + "*" + word[i+1:]
    counterfactual:
      scenario: What if Buffer masked a different column on each card before comparing
        them?
      consequence: A false match could hide differences at multiple positions.
  anchor:
    technique: One-position wildcard signature set
    performer: buffer
    action: Buffer masks the second aligned character column of the passport cards.
    apparatus: a Tile Weaver Gallery post office desk with aligned word passports
      and a paper masking sleeve
    expression: Two distinct passports become identical when just one aligned column
      is hidden.
  witness: null
  data:
    representation: a Tile Weaver Gallery post office desk with aligned word
      passports and a paper masking sleeve
    input_sample: dict=["abcd","acbd","aacd"]
    solution_target: true; ABCD and AACD differ only at index 1
  visible_motion: Buffer lowers the same second-column sleeve onto two passports
    and sees A ? C D twice.
  sensory_tells:
    - The paper masking sleeve whispers across the card faces.
    - A brass binder clip ticks against the desk.
  event_effects: []
  subordinate_texture_details:
    - Passport paper fibers
    - Postmark edge wear
    - Brass binder clip
    - Worn stamp pad
    - Desk grain
    - Wax crumbs
  trap:
    wrong_approach: 'Keep searching after ABCD and AACD produce the same A*CD wildcard key.'
    manifestation: 'Destiny peeks from the right hatch beside a duplicate A*CD stamp and STOP plaque; the repeated signature returns true.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
