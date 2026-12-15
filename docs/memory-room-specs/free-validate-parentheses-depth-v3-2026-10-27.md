# Validate parentheses — a physical invariant in the brass clockwork foundry

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for prep-stacks-queues-validate-parentheses.

```yaml
room:
  problem: validate-parentheses-core
  id: free-validate-parentheses-depth-v3-2026-10-27
  source_room_id: validate-parentheses-core
  source_problem_id: prep-stacks-queues-validate-parentheses
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/free-validate-parentheses-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Each bracket is pushed or popped at most once; the press can hold up to n openers.
  setting: brass-clockwork-foundry
  setting_line: the brass clockwork foundry with a spring-loaded bracket press
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does the arriving round closer jam when a round opener is visible below?
    domain_question: Which stack rule determines the only legal closer?
    physical_evidence: A visible round opener exists in the machine, yet the arriving round closer is rejected.
    reveal: Validate parentheses — LIFO stack matching
  depth_layout:
    foreground: The earlier round opener sits below the newer square opener.
    midground: The round closer cannot reach the buried round opener past the square top.
    background: The jam proves ([)] is false; tiny Destiny opens the exit hatch beside the mismatched press.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if isOpen(ch) { stack = append(stack, ch); continue }
        visible_proof: The earlier round opener sits below the newer square opener.
        handoff: For ([)], scanning the first two symbols leaves [ on top of (.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if len(stack) == 0 || stack[len(stack)-1] != matchingOpen(ch) { return false }
        visible_proof: The round closer cannot reach the buried round opener past the square top.
        handoff: A closing delimiter must match the most recent unmatched opening delimiter.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: stack = stack[:len(stack)-1]
        visible_proof: The jam proves ([)] is false; a fully matched sequence empties the press.
        handoff: After each correct match, pop once; at the end no opener may remain.
  causal_inference:
    visual_paradox: A visible round opener exists in the machine, yet the arriving round closer is rejected.
    constraint_question: Why can the closer not reach past the square opener on top?
    invariant_rule: Only the top unmatched opener may meet a closer; nesting enforces last-in-first-out order.
    code_mapping: if len(stack) == 0 || stack[len(stack)-1] != matchingOpen(ch) { return false }
    counterfactual:
      scenario: What if Buffer searched below the top for any matching round opener?
      consequence: The crossed sequence ([)] would pass even though its nesting is invalid.
  anchor:
    technique: LIFO stack matching
    performer: buffer
    action: Buffer presses one round closer against the top square opener.
    apparatus: the brass clockwork foundry with a spring-loaded bracket press
    expression: A visible round opener exists in the machine, yet the arriving round closer is rejected.
  witness: null
  data:
    representation: the brass clockwork foundry with a spring-loaded bracket press
    input_sample: s="([)]"
    solution_target: false; the round closer meets square on top
  visible_motion: Buffer brings a round closer to the square opener at the top of the stack; the mismatch jams the press.
  sensory_tells:
    - The one pressed spring rattles against the wrong shape.
    - Fresh sawdust puffs at the jamming bracket.
  event_effects: []
  subordinate_texture_details:
    - Turned wooden brackets
    - Coiled brass spring
    - Iron press base
    - Felt work mat
    - Tungsten foundry lantern
  trap: 'Destiny opens the small hatch when the arriving round closer meets a square opener at the top of the stack; return false immediately.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
