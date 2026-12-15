# Text Justification — a physical invariant in a Tile Weaver Gallery bookbinder bench with two rigid ten-slot typesetting rails

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-text-justification
  id: strings-text-justification-depth-v3-2026-10-27
  source_room_id: prep-strings-text-justification
  source_problem_id: prep-strings-text-justification
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-text-justification-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(total characters + words)
    space: O(output size)
    friction_model: Buffer packs the first two words into a ten-slot line, fills its
      gap, then pads the last line.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery bookbinder bench with two rigid ten-slot
    typesetting rails
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can WHAT MUST and BE DONE each fill a ten-slot line?
    domain_question: Where must the leftover blank slugs go on ordinary and final lines?
    physical_evidence: WHAT and MUST need an unusually wide gap while the last line
      keeps ordinary word spacing and pads at the right.
    reveal: Text Justification — Greedy packing with left-biased gap distribution
  depth_layout:
    foreground: The source tray orders WHAT, MUST, BE, DONE; Buffer smiles at the fuller WHAT··MUST line instead of the WHAT-only sample inside a ten-slot compositor.
    midground: WHAT and MUST use eight letters; their one gap receives both
      remaining space slugs.
    background: The rows read WHAT··MUST and BE·DONE···, each exactly ten cells.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: for end < len(words) && letters+len(words[end])+(end-start) <=
          maxWidth { letters += len(words[end]); end++ }
        visible_proof: The source tray orders WHAT, MUST, BE, DONE; Buffer smiles at the fuller WHAT··MUST line instead of the WHAT-only sample inside a ten-slot compositor.
        handoff: 'Full verified input: words=["What","must","be","done"], maxWidth=10.
          The target is ["What  must","be done   "].'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: spaces, gaps := maxWidth-letters, end-start-1; base, extra :=
          spaces/gaps, spaces%gaps
        visible_proof: WHAT and MUST use eight letters; their one gap receives both
          remaining space slugs.
        handoff: A nonfinal line spreads maxWidth minus letter count over its gaps; any
          extra slugs go to the leftmost gaps.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: last := strings.Join(words[start:end], " "); last +=
          strings.Repeat(" ", maxWidth-len(last))
        visible_proof: The rows read WHAT··MUST and BE·DONE···, each exactly ten cells.
        handoff: For the full input, return ["What  must","be done   "]; the final line
          uses one interior space plus three trailing spaces.
  causal_inference:
    visual_paradox: WHAT and MUST need an unusually wide gap while the last line
      keeps ordinary word spacing and pads at the right.
    constraint_question: Why does the first line widen its internal gap while the
      final line gets right padding?
    invariant_rule: Greedily pack words; distribute nonfinal slack across gaps
      left-first, but left-align and right-pad the last line.
    code_mapping: spaces, gaps := maxWidth-letters, end-start-1; base, extra :=
      spaces/gaps, spaces%gaps
    counterfactual:
      scenario: What if Buffer put the first line’s extra blank slug after MUST?
      consequence: The nonfinal line would fail full justification despite the same width.
  anchor:
    technique: Greedy packing with left-biased gap distribution
    performer: buffer
    action: Buffer chooses the fuller valid two-word line and slides its second space slug into the first gap.
    apparatus: a Tile Weaver Gallery bookbinder bench with two rigid ten-slot
      typesetting rails
    expression: WHAT and MUST need an unusually wide gap while the last line keeps
      ordinary word spacing and pads at the right.
  witness: null
  data:
    representation: a Tile Weaver Gallery bookbinder bench with two rigid ten-slot
      typesetting rails
    input_sample: words=["What","must","be","done"], maxWidth=10
    solution_target: '["What  must","be done   "]'
  visible_motion: Buffer smiles at the fuller WHAT··MUST line and adds its second narrow space slug while Destiny's WHAT MUST BE strip jams at the side door.
  sensory_tells:
    - A lead space slug clicks into the rigid compositor.
    - The brass ruler edge rasps under Buffer’s tweezers.
  event_effects: []
  subordinate_texture_details:
    - Ink stain
    - Paper fibers
    - Brass scratches
    - Lead type wear
    - Cedar grain
    - Linen apron thread
  trap: A tiny left-wall door holds Destiny with the overfull WHAT MUST BE strip; its 12 minimum cells cannot enter the ten-slot frame, so the packing loop stops this line before BE.
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
