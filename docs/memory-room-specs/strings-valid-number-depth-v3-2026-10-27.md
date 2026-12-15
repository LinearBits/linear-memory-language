# Valid Number — a physical invariant in a Tile Weaver Gallery calibration alcove with a numeric-token train and exponent gate

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-valid-number
  id: strings-valid-number-depth-v3-2026-10-27
  source_room_id: prep-strings-valid-number
  source_problem_id: prep-strings-valid-number
  grammar: v3.1
  asset_version: "v4"
  reviewed_preview_asset: /assets/memory-scene-previews/strings-valid-number-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Buffer checks every numeric token once and resets the digit
      requirement after e.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery calibration alcove with a numeric-token
    train and exponent gate
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why is 2e-3 a valid numeric token train?
    domain_question: Which signs, points, and exponents are legal at each position?
    physical_evidence: A minus sign appears in the middle of a valid number, but
      only after the exponent marker.
    reveal: Valid Number — One-pass digit, point, exponent, and sign flags
  depth_layout:
    foreground: The token train reads 2, e, minus, 3 from left to right.
    midground: The e gate follows the 2; the minus sign is legal immediately after e.
    background: The final 3 satisfies the fresh digit requirement and the accepted
      lamp glows.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: seenDigit, seenDot, seenExp := false, false, false
        visible_proof: The token train reads 2, e, minus, 3 from left to right.
        handoff: 'Full verified input: s="2e-3". The target answer is true.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          if c == '+' || c == '-' { if i > 0 && s[i-1] != 'e' && s[i-1] != 'E'
          { return false } } else if c == 'e' || c == 'E' {
          if seenExp || !seenDigit { return false };
          seenExp, seenDigit = true, false }
        visible_proof: The e gate follows the 2; the minus sign is legal immediately after e.
        handoff: An exponent requires a digit before it and a new digit after it; a sign
          is legal only at index 0 or just after e/E.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          if c >= '0' && c <= '9' { seenDigit = true } else if c == '.' {
          if seenDot || seenExp { return false }; seenDot = true };
          return seenDigit
        visible_proof: The final 3 satisfies the fresh digit requirement and the
          accepted lamp glows.
        handoff: For s="2e-3", return true because both mantissa and exponent have
          digits; s="1a" returns false.
  causal_inference:
    visual_paradox: A minus sign appears in the middle of a valid number, but only
      after the exponent marker.
    constraint_question: Why is the middle minus accepted only after e and before a digit?
    invariant_rule: Signs are legal only initially or after e/E; decimal and
      exponent flags constrain placement, and each exponent needs digits on both
      sides.
    code_mapping: >-
      if c == 'e' || c == 'E' { if seenExp || !seenDigit { return false };
      seenExp, seenDigit = true, false }
    counterfactual:
      scenario: What if Buffer kept the earlier 2 as proof of a digit after e?
      consequence: A string ending with e or e- would incorrectly pass without
        exponent digits.
  anchor:
    technique: One-pass digit, point, exponent, and sign flags
    performer: buffer
    action: Buffer admits a minus car only immediately after the exponent car.
    apparatus: a Tile Weaver Gallery calibration alcove with a numeric-token train
      and exponent gate
    expression: A minus sign appears in the middle of a valid number, but only after
      the exponent marker.
  witness: null
  data:
    representation: a Tile Weaver Gallery calibration alcove with a numeric-token
      train and exponent gate
    input_sample: s="2e-3"
    solution_target: true; exponent has a signed integer
  visible_motion: Buffer lowers the exponent gate so a minus token can follow e
    before the final 3 digit.
  sensory_tells:
    - The glass exponent gate clicks down behind e.
    - A green validation lamp hums after the final digit 3.
  event_effects: []
  subordinate_texture_details:
    - Polished brass screws
    - Soot on rail
    - Frosted glass edge
    - Porcelain chips
    - Cedar bench grain
    - Coiled wire
  trap: "Destiny feeds e before any digit or repeats the exponent gate; return false at that invalid exponent, and require a final exponent digit."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
