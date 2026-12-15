# Integer to English Words — a physical invariant in the Math wing

The learner watches ness act in charity cheque-writing desk, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-integer-to-english-words
  id: math-integer-to-english-words-depth-v3-2026-10-27
  source_room_id: prep-math-integer-to-english-words
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-integer-to-english-words-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Process three-digit groups; spell nonzero groups with their
      scale and skip zero groups entirely.
  setting: charity cheque-writing desk
  setting_line: charity cheque-writing desk; small Buffer holds a word tile beside Ness's cheque
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which three-digit groups deserve words and which are silent?
    domain_question: Which three-digit groups deserve words and which are silent?
    physical_evidence: The cheque has a zero-thousand group, but saying Thousand
      would add a nonexistent amount.
    reveal: Integer to English Words — Three-digit chunk naming
  depth_layout:
    foreground: num=12000345 → "Twelve Million Three Hundred Forty Five"
    midground: Ness leaves the thousand ribbon blank and hand-sets Twelve Million
      before Three Hundred Forty Five.
    background: The cheque has a zero-thousand group, but saying Thousand would add
      a nonexistent amount.
  code_stages:
    - zone: foreground
      code_mapping: >-
        if num == 0 { return "Zero" }; thousands := []string{"", "Thousand",
        "Million", "Billion"}; var parts []string; idx := 0
      visible_proof: num=12000345 → "Twelve Million Three Hundred Forty Five". The
        complete sample remains visible.
      handoff: The cheque has a zero-thousand group, but saying Thousand would add a
        nonexistent amount.
    - zone: midground
      code_mapping: >-
        for num > 0 { if num%1000 != 0 { s := helper(num%1000);
        if thousands[idx] != "" { s += " " + thousands[idx] };
        parts = append([]string{s}, parts...) }; num /= 1000; idx++ }
      visible_proof: Split into 12 million, 000 thousand, and 345; skip the zero
        chunk, spell 12 and 345, then join with the Million scale.
      handoff: Process three-digit groups; spell nonzero groups with their scale and
        skip zero groups entirely.
    - zone: background
      code_mapping: return strings.Join(parts, " ")
      visible_proof: The cheque reads Twelve Million Three Hundred Forty Five.
      handoff: Split into 12 million, 000 thousand, and 345; skip the zero chunk,
        spell 12 and 345, then join with the Million scale.
  causal_inference:
    visual_paradox: The cheque has a zero-thousand group, but saying Thousand would
      add a nonexistent amount.
    constraint_question: Which three-digit groups deserve words and which are silent?
    invariant_rule: Process three-digit groups; spell nonzero groups with their
      scale and skip zero groups entirely.
    code_mapping: >-
      for num > 0 { if num%1000 != 0 { s := helper(num%1000);
      if thousands[idx] != "" { s += " " + thousands[idx] };
      parts = append([]string{s}, parts...) }; num /= 1000; idx++ };
      return strings.Join(parts, " ")
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Writing a Thousand word for the zero chunk would misstate the cheque.
  anchor:
    technique: Three-digit chunk naming
    performer: ness
    action: Ness leaves the thousand ribbon blank and hand-sets Twelve Million
      before Three Hundred Forty Five.
    apparatus: charity cheque-writing desk
    expression: The cheque has a zero-thousand group, but saying Thousand would add
      a nonexistent amount.
  witness: null
  data:
    representation: charity cheque-writing desk
    input_sample: num=12000345
    worked_trace: Split into 12 million, 000 thousand, and 345; skip the zero chunk,
      spell 12 and 345, then join with the Million scale.
    solution_target: '"Twelve Million Three Hundred Forty Five"'
  visible_motion: Ness leaves the thousand ribbon blank and hand-sets Twelve
    Million before Three Hundred Forty Five.
  sensory_tells:
    - The pen nib scratches the long cheque.
    - Silk ribbon slides past the blank thousand group.
  texture_details:
    - deckled cheque edge
    - ink nib scratch
    - wax seal crumb
    - ribbon fray
    - desk wood grain
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
