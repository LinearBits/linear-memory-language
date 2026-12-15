# Valid palindrome — a physical invariant in the tile weavers gallery

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for prep-strings-is-palindrome.

```yaml
room:
  problem: valid-palindrome-core
  id: free-valid-palindrome-depth-v3-2026-10-27
  source_room_id: valid-palindrome-core
  source_problem_id: prep-strings-is-palindrome
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/free-valid-palindrome-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: The two readers retire each rail position at most once.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a cedar character rail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can the outer meaningful tiles read the same in either direction?
    domain_question: Which two-pointer rule ignores decoration without ignoring a character?
    physical_evidence: The right reader ignores a visible exclamation tile and still judges the whole string.
    reveal: Valid palindrome — Inward two pointers
  depth_layout:
    foreground: The punctuation tile stays on the rail while the right reader steps inward.
    midground: The outer A and a tiles match once case is folded.
    background: Both readers advance only after a matching pair; tiny Destiny holds a separate A ≠ x → false mismatch card in the bench hatch.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: for l < r && !isAlnum(s[l]) { l++ }; for l < r && !isAlnum(s[r]) { r-- }
        visible_proof: The punctuation tile stays on the rail while the right reader steps inward.
        handoff: Only alphanumeric characters participate; empty cleaned input is a palindrome.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if toLower(s[l]) != toLower(s[r]) { return false }
        visible_proof: The outer A and a tiles match once case is folded.
        handoff: The two pointers compare only retained symbols, and any mismatch returns false.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: l++; r--
        visible_proof: Both readers advance only after a matching pair.
        handoff: Ab_a! folds to aba; advance both readers after each match and return true when the loop ends.
  causal_inference:
    visual_paradox: The right reader ignores a visible exclamation tile and still judges the whole string.
    constraint_question: Why is the exclamation allowed to stay outside the comparison?
    invariant_rule: Only alphanumeric characters count; after case folding, every inward pair must match.
    code_mapping: if toLower(s[l]) != toLower(s[r]) { return false }
    counterfactual:
      scenario: What if Buffer compared the exclamation to A?
      consequence: A valid normalized palindrome would be rejected merely for punctuation.
  anchor:
    technique: Inward two pointers
    performer: buffer
    action: The left Buffer lifts A while the right Buffer holds a at the opposing end of the rail.
    apparatus: the tile weaver’s gallery with a cedar character rail
    expression: The right reader ignores a visible exclamation tile and still judges the whole string.
  witness:
    performer: bruno
    reaction: Bruno watches the two retained outer letters meet.
    target_of_gaze: the A and a comparison after punctuation is skipped
  data:
    representation: the tile weaver’s gallery with a cedar character rail
    input_sample: s="Ab_a!"
    solution_target: true; normalized sequence is aba
  visible_motion: The left Buffer lifts A after the right reader has skipped the exclamation tile.
  sensory_tells:
    - A small brass rail click marks the one advancing pointer.
    - Fine tile dust hangs in the warm gallery beam.
  event_effects: []
  subordinate_texture_details:
    - Cedar end grain
    - Brass rail bolts
    - Woven blue rug
    - Matte ceramic tile edges
    - Tungsten lamp glow
  trap: A separate tiny Destiny hatch shows A ≠ x → false if any normalized pair mismatches, without changing the Ab_a! → true worked sample.
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
