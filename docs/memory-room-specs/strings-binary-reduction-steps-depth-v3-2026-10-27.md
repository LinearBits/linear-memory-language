# Number of Steps to Reduce a Number in Binary Representation to One — a physical invariant in the obsidian mirror crypt

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation
  id: strings-binary-reduction-steps-depth-v3-2026-10-27
  source_room_id: prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation
  source_problem_id: prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-binary-reduction-steps-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Buffer handles each shutter once and carries only one marble and one step counter.
  setting: obsidian-mirror-crypt
  setting_line: an obsidian household odometer repair bench with four bit shutters and a carry marble
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many +1 or /2 operations turn binary 1101 into one?
    domain_question: Why can a right-to-left parity scan count steps without converting the entire number?
    physical_evidence: One flipped low bit forces a brass marble to travel left without parsing the whole binary number.
    reveal: Number of Steps to Reduce a Number in Binary Representation to One — Right-to-left binary scan with carry
  depth_layout:
    foreground: The mechanical rail reads 1-1-0-1, with the least significant 1 nearest Buffer.
    midground: The rightmost 1 triggers a +1 gear and a /2 gear, with a carry marble traveling left.
    background: The six-notch counter shows 000006 after the carry reaches the leading bit.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: carry, steps := 0, 0; for i := len(s)-1; i > 0; i-- { bit := int(s[i]-'0') + carry
        visible_proof: The mechanical rail reads 1-1-0-1, with the least significant 1 nearest Buffer.
        handoff: 'Full verified input: s="1101" (decimal 13). The target reduction count is 6 operations until only 1 remains.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if bit%2 == 1 { steps += 2; carry = 1 } else { steps++ }
        visible_proof: The rightmost 1 triggers a +1 gear and a /2 gear, with a carry marble traveling left.
        handoff: An odd effective bit needs one increment and one halving; an even effective bit needs one halving.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return steps + carry
        visible_proof: The six-notch counter shows 000006 after the carry reaches the leading bit.
        handoff: The verified answer is 6. A final carry makes leading 1 become binary 10, requiring one more halving.
  causal_inference:
    visual_paradox: One flipped low bit forces a brass marble to travel left without parsing the whole binary number.
    constraint_question: Why does an odd effective bit cost both an increment and a later halving?
    invariant_rule: Scan bits right to left with carry; odd effective bits cost two operations and pass a carry, while even bits cost one division.
    code_mapping: if bit%2 == 1 { steps += 2; carry = 1 } else { steps++ }
    counterfactual:
      scenario: What if Buffer dropped the carry after the first odd bit?
      consequence: The next bit would be read with the wrong parity and the total step count would be too small.
  anchor:
    technique: Right-to-left binary scan with carry
    performer: buffer
    action: Buffer turns the final 1 shutter on the four-bit household odometer.
    apparatus: an obsidian household odometer repair bench with four bit shutters and a carry marble
    expression: One flipped low bit forces a brass marble to travel left without parsing the whole binary number.
  witness: null
  data:
    representation: an obsidian household odometer repair bench with four bit shutters and a carry marble
    input_sample: s="1101"
    solution_target: 6 steps to reach binary 1
  visible_motion: Buffer flips the rightmost odd bit of 1101 and sends one brass carry marble left.
  sensory_tells:
    - The flipped shutter bangs once against a felt stop.
    - The carry marble rings on the brass rail.
  event_effects: []
  subordinate_texture_details:
    - Basalt scratches
    - Brass gear teeth
    - Cedar base grain
    - Felt pad
    - Dust motes
    - Miniature oil cup
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
