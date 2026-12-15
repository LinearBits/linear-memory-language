# Rotate String — a physical invariant in a Tile Weaver Gallery carousel workshop with a seam-crossing leather letter belt

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-rotate-string
  id: strings-rotate-string-depth-v3-2026-10-27
  source_room_id: prep-strings-rotate-string
  source_problem_id: prep-strings-rotate-string
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-rotate-string-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n²) worst-case naive substring search
    space: O(n)
    friction_model: Buffer tests a length-five target window against a conceptual
      doubled letter belt.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery carousel workshop with a seam-crossing
    leather letter belt
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can the target CDEAB come from rotating ABCDE?
    domain_question: Where can a five-tile window cross the belt seam?
    physical_evidence: A five-tile target begins near the belt end and still
      continues from its beginning.
    reveal: Rotate String — Equal length and doubled-string substring
  depth_layout:
    foreground: The source order is A B C D E and the requested target is C D E A B.
    midground: Continuing the belt past E exposes A B again, so a five-tile span can
      cross the seam.
    background: The brass frame displays C D E A B, exactly matching the target plaque.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if len(s) != len(goal) { return false }
        visible_proof: The source order is A B C D E and the requested target is C D E A B.
        handoff: 'Full verified input: s="abcde", goal="cdeab". The target answer is
          true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: doubled := s + s
        visible_proof: Continuing the belt past E exposes A B again, so a five-tile span
          can cross the seam.
        handoff: The conceptual doubled order is "abcdeabcde"; its length-five span
          starting at index 2 is "cdeab".
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return strings.Contains(doubled, goal)
        visible_proof: The brass frame displays C D E A B, exactly matching the target plaque.
        handoff: For s="abcde" and goal="cdeab", Contains("abcdeabcde", "cdeab") is
          true; goal="abced" is false.
  causal_inference:
    visual_paradox: A five-tile target begins near the belt end and still continues
      from its beginning.
    constraint_question: Why does CDEAB appear in ABCDEABCDE without changing tile order?
    invariant_rule: Any rotation is a length-n window of s+s, provided source and
      goal lengths match.
    code_mapping: doubled := s + s
    counterfactual:
      scenario: What if Buffer accepted a matching shorter window or a target of
        different length?
      consequence: A substring that is not a full rotation could be falsely accepted.
  anchor:
    technique: Equal length and doubled-string substring
    performer: buffer
    action: Buffer cranks the letter belt until the target passes through a
      fixed-length window.
    apparatus: a Tile Weaver Gallery carousel workshop with a seam-crossing leather
      letter belt
    expression: A five-tile target begins near the belt end and still continues from
      its beginning.
  witness: null
  data:
    representation: a Tile Weaver Gallery carousel workshop with a seam-crossing
      leather letter belt
    input_sample: s="abcde", goal="cdeab"
    solution_target: true; CDEAB is a five-character window of ABCDEABCDE
  visible_motion: Buffer slides a five-tile brass window across the leather belt
    seam to reveal C D E A B.
  sensory_tells:
    - The leather belt creaks as it crosses the brass pulley.
    - The matching window clicks under a tiny frame latch.
  event_effects: []
  subordinate_texture_details:
    - Worn brass rivets
    - Leather grain
    - Felt belt lining
    - Cedar splinters
    - Pinhead grease
    - Pulley cord fibers
  trap: "Destiny peeks from a separate hatch marked AB → ABC = false. Unequal lengths trigger the guard before Buffer's valid ABCDE→CDEAB rotation."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
