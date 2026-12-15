# Minimum Add to Make Parentheses Valid — a physical invariant in the brass clockwork foundry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-minimum-add-to-make-parentheses-valid
  id: strings-minimum-add-parentheses-depth-v3-2026-10-27
  source_room_id: prep-strings-minimum-add-to-make-parentheses-valid
  source_problem_id: prep-strings-minimum-add-to-make-parentheses-valid
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-minimum-add-parentheses-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Buffer walks each bracket once and keeps only two small counters.
  setting: brass-clockwork-foundry
  setting_line: a brass clockwork foundry alcove with a hinged bracket rail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many brackets must Buffer insert to repair ( ) )?
    domain_question: Which running balance identifies orphan closers and leftover openers?
    physical_evidence: A visible earlier opener exists, yet the final closer still requires a new opener.
    reveal: Minimum Add to Make Parentheses Valid — Running open balance plus insertion count
  depth_layout:
    foreground: The original three-bracket input is ( ) ); its first pair is already latched.
    midground: The final ) cannot use the earlier ( because that opener has already been consumed.
    background: The new copper-rimmed ( mates with the orphan ); no open bracket remains.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: open, additions := 0, 0
        visible_proof: The original three-bracket input is ( ) ); its first pair is already latched.
        handoff: 'Full verified input: s="())". An insertion may go anywhere; the target minimum count is 1.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if ch == '(' { open++ } else if open > 0 { open-- } else { additions++ }
        visible_proof: The final ) cannot use the earlier ( because that opener has already been consumed.
        handoff: "Scan left to right: an opener adds one to balance; a closer spends one open or needs a new opener."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return additions + open
        visible_proof: The new copper-rimmed ( mates with the orphan ); no open bracket remains.
        handoff: For ()), one orphan close and zero leftover opens give 1 insertion. For (((, three leftover opens give 3.
  causal_inference:
    visual_paradox: A visible earlier opener exists, yet the final closer still requires a new opener.
    constraint_question: Why can the final closer not reuse the already latched first opener?
    invariant_rule: Earlier matched opens are spent; each orphan close adds one insertion, and each leftover open needs one closer.
    code_mapping: if ch == '(' { open++ } else if open > 0 { open-- } else { additions++ }
    counterfactual:
      scenario: What if Buffer reused an opener already paired with a previous closer?
      consequence: The final closer would falsely seem matched, leaving invalid nesting.
  anchor:
    technique: Running open balance plus insertion count
    performer: buffer
    action: Buffer inserts exactly one new opening bracket into the foundry rail.
    apparatus: a brass clockwork foundry alcove with a hinged bracket rail
    expression: A visible earlier opener exists, yet the final closer still requires a new opener.
  witness: null
  data:
    representation: a brass clockwork foundry alcove with a hinged bracket rail
    input_sample: s="())"
    solution_target: 1 insertion; the new opener makes ( ) ( )
  visible_motion: Buffer slides one copper-rimmed opening bracket before the orphan closing bracket.
  sensory_tells:
    - The copper-rimmed new opener clicks into its brass slot.
    - The latch gives a short spring rattle.
  event_effects: []
  subordinate_texture_details:
    - Brass hinge screws
    - Cedar grain
    - Soft felt gasket
    - Foundry dust
    - Woven rug
    - Tiny tungsten lamp
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
