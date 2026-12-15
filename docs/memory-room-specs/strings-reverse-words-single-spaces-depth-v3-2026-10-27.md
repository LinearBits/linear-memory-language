# Reverse Words in a String — a physical invariant in a Tile Weaver Gallery bakery packing counter with word biscuits and removable blank spacers

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-reverse-words-in-a-string
  id: strings-reverse-words-single-spaces-depth-v3-2026-10-27
  source_room_id: prep-strings-reverse-words-in-a-string
  source_problem_id: prep-strings-reverse-words-in-a-string
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-reverse-words-single-spaces-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Buffer extracts whole biscuit words, reverses two tokens, and
      lays one fresh spacer.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery bakery packing counter with word biscuits
    and removable blank spacers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How does Buffer turn spaced HELLO WORLD into WORLD HELLO with only one gap?
    domain_question: Which source spaces are discarded before the words move?
    physical_evidence: The word order reverses while every uneven source gap disappears.
    reveal: Reverse Words in a String — Fields, reverse, join
  depth_layout:
    foreground: The source has two edge gaps and three gaps between HELLO and WORLD.
    midground: WORLD is set ahead of HELLO while each stamped word stays intact.
    background: The output tray reads WORLD, one spacer, HELLO and has no edge gaps.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: words := strings.Fields(s)
        visible_proof: The source has two edge gaps and three gaps between HELLO and WORLD.
        handoff: 'Full verified input: s="  hello   world  ". The target is "world
          hello" with exactly one interior space.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: slices.Reverse(words)
        visible_proof: WORLD is set ahead of HELLO while each stamped word stays intact.
        handoff: Only the two word tokens move. Their source gap widths do not belong to
          either token.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return strings.Join(words, " ")
        visible_proof: The output tray reads WORLD, one spacer, HELLO and has no edge gaps.
        handoff: For s="  hello   world  ", the exact result is "world hello".
  causal_inference:
    visual_paradox: The word order reverses while every uneven source gap disappears.
    constraint_question: Why does the clean output tray use one spacer even though
      the source had several?
    invariant_rule: Treat words as tokens; Fields removes blank runs, and Join
      creates exactly one separator.
    code_mapping: slices.Reverse(words)
    counterfactual:
      scenario: What if Buffer moved the surplus spacer biscuits with their
        neighboring word?
      consequence: Leading, trailing, or repeated spaces would remain in the answer.
  anchor:
    technique: Fields, reverse, join
    performer: buffer
    action: Buffer drops the final extra spacer into the scrap dish.
    apparatus: a Tile Weaver Gallery bakery packing counter with word biscuits and
      removable blank spacers
    expression: The word order reverses while every uneven source gap disappears.
  witness: null
  data:
    representation: a Tile Weaver Gallery bakery packing counter with word biscuits
      and removable blank spacers
    input_sample: s="  hello   world  "
    solution_target: '"world hello"; no edge spaces and one interior space'
  visible_motion: Buffer discards surplus blank biscuit spacers and puts one
    between WORLD and HELLO.
  sensory_tells:
    - A floury spacer biscuit taps the scrap dish.
    - The clean output tray gives a light brass ring.
  event_effects: []
  subordinate_texture_details:
    - Biscuit crumbs
    - Flour dust
    - Linen cloth weave
    - Brass tray rivets
    - Cedar grain
    - Paper label fibers
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
