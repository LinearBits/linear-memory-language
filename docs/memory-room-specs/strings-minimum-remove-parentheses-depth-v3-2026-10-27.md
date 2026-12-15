# Minimum Remove to Make Valid Parentheses — a physical invariant in the tile weavers gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-minimum-remove-to-make-valid-parentheses
  id: strings-minimum-remove-parentheses-depth-v3-2026-10-27
  source_room_id: prep-strings-minimum-remove-to-make-valid-parentheses
  source_problem_id: prep-strings-minimum-remove-to-make-valid-parentheses
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-minimum-remove-parentheses-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Buffer scans the rail once, keeps unmatched positions, then copies surviving tiles once.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a cedar bracket rail and felt recycling chute
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which bracket must leave a)b(c)d to keep a valid string?
    domain_question: How can an index stack mark only parentheses that cannot be matched?
    physical_evidence: The rest of the text stays readable even though a bracket is missing from its middle.
    reveal: Minimum Remove to Make Valid Parentheses — Unmatched-bracket index stack
  depth_layout:
    foreground: The input rail starts a, ), b, (, c, ), d; letters must never be removed.
    midground: The first ) has no prior unmatched opener; the later (c) pair has a proper match.
    background: The orphan ) is in the felt chute, leaving a-b-(c)-d on the rail.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: stack := []int{}; remove := make([]bool, len(s))
        visible_proof: The input rail starts a, ), b, (, c, ), d; letters must never be removed.
        handoff: 'Full verified input: s="a)b(c)d". The target is any valid string after the fewest parenthesis removals; the sample answer is "ab(c)d".'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if s[i] == '(' { stack = append(stack, i) } else if s[i] == ')' { if len(stack) == 0 { remove[i] = true } else { stack = stack[:len(stack)-1] } }
        visible_proof: The first ) has no prior unmatched opener; the later (c) pair has a proper match.
        handoff: Push positions of opens; pop on a matching close; mark a close immediately if the stack is empty.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for _, i := range stack { remove[i] = true }; for i := range s { if !remove[i] { out.WriteByte(s[i]) } }; return out.String()
        visible_proof: The orphan ) is in the felt chute, leaving a-b-(c)-d on the rail.
        handoff: Mark leftover open positions too, then rebuild while skipping marked indices. Verified output is "ab(c)d" with one removal.
  causal_inference:
    visual_paradox: The rest of the text stays readable even though a bracket is missing from its middle.
    constraint_question: Why is the early closer removed while the later (c) pair stays?
    invariant_rule: Remove closes with no available opener and opens left unmatched after the scan; preserve all letters.
    code_mapping: if s[i] == '(' { stack = append(stack, i) } else if s[i] == ')' { if len(stack) == 0 { remove[i] = true } else { stack = stack[:len(stack)-1] } }
    counterfactual:
      scenario: What if Buffer removed every closing bracket after the first orphan?
      consequence: The valid (c) pair would be destroyed and more brackets than necessary would be removed.
  anchor:
    technique: Unmatched-bracket index stack
    performer: buffer
    action: Buffer removes one unmatched closing-bracket tile.
    apparatus: the tile weaver’s gallery with a cedar bracket rail and felt recycling chute
    expression: The rest of the text stays readable even though a bracket is missing from its middle.
  witness: null
  data:
    representation: the tile weaver’s gallery with a cedar bracket rail and felt recycling chute
    input_sample: s="a)b(c)d"
    solution_target: '"ab(c)d"; exactly one parenthesis removed'
  visible_motion: Buffer lifts the orphan ) into the recycling chute while the later (c) pair stays intact.
  sensory_tells:
    - The orphan closer lands with one soft thud in the felt chute.
    - The cedar rail clicks shut across the empty slot.
  event_effects: []
  subordinate_texture_details:
    - Brass rail screws
    - Cedar grain
    - Worn felt chute lining
    - Woven rug
    - Dust motes
    - Chipped ceramic spool
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
