# Find All Subset Words — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-find-all-subset-words
  id: strings-find-all-subset-words-depth-v3-2026-10-27
  source_room_id: prep-strings-find-all-subset-words
  source_problem_id: prep-strings-find-all-subset-words
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-find-all-subset-words-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(length of text + total candidate letters)
    space: O(1) auxiliary for ASCII counts
    friction_model: Buffer counts the source once, then checks each candidate letter once against a fixed-size tally.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a five-tile source tray and felt candidate cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which candidate words fit within the available letter pile?
    domain_question: Which frequency comparison notices a shortage of repeated letters?
    physical_evidence: Two A tiles can satisfy AAB, but cannot fill all three A slots of AAA.
    reveal: Find All Subset Words — Independent multiset comparison
  depth_layout:
    foreground: The fixed tray contains A, A, B, B, C and no third A.
    midground: The red AAA card has an empty third slot despite two A tiles fitting.
    background: The green ABC and AAB cards fit; the source tray is reset for each independent check.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: var supply [256]int; for i := 0; i < len(text); i++ { supply[text[i]]++ }
        visible_proof: The fixed tray contains A, A, B, B, C and no third A.
        handoff: 'Concrete trace: text="aabbc", candidate words=["abc","aab","aaa"]. Each candidate checks against the full source independently.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: need[word[i]]++; if need[word[i]] > supply[word[i]] { ok = false; break }
        visible_proof: The red AAA card has an empty third slot despite two A tiles fitting.
        handoff: Track a fresh need count for each word; reject as soon as a letter count exceeds its supply.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if ok { result = append(result, word) }; return result
        visible_proof: The green ABC and AAB cards fit; the source tray is reset for each independent check.
        handoff: The concrete trace returns ["abc","aab"]. The source brief also expects these two words for its aabbc example.
  causal_inference:
    visual_paradox: Two A tiles can satisfy AAB, but cannot fill all three A slots of AAA.
    constraint_question: Why does a third A fail even though an A tile exists in the source?
    invariant_rule: A candidate is a multiset subset only if each letter’s required count is at most the count in text.
    code_mapping: need[word[i]]++; if need[word[i]] > supply[word[i]] { ok = false; break }
    counterfactual:
      scenario: What if Buffer reused the same depleted supply tray across candidates?
      consequence: A later valid word would fail even though the contract checks every candidate independently against all of text.
  anchor:
    technique: Independent multiset comparison
    performer: buffer
    action: Buffer holds a blank placeholder over the impossible third A slot.
    apparatus: the tile weaver’s gallery with a five-tile source tray and felt candidate cards
    expression: Two A tiles can satisfy AAB, but cannot fill all three A slots of AAA.
  witness: null
  data:
    representation: the tile weaver’s gallery with a five-tile source tray and felt candidate cards
    input_sample: 'concrete trace: text="aabbc", words=["abc","aab","aaa"]'
    solution_target: '["abc","aab"]; the AAA card needs a third A'
  visible_motion: Buffer tries to fill a third A slot, but the source tray offers only two A tiles.
  sensory_tells:
    - A blank placeholder taps the empty third A slot.
    - Felt card fibers shift as Buffer leans forward.
  event_effects: []
  subordinate_texture_details:
    - Brass tray screws
    - Felt card fibers
    - Cedar grain
    - Pencil shaving
    - Dust in a sunbeam
    - Miniature fabric seam
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
