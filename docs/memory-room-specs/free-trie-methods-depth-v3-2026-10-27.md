# Implement trie methods — a physical invariant in the grand atrium conservatory

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for prep-tries-implement-trie-methods.

```yaml
room:
  problem: trie-methods-core
  id: free-trie-methods-depth-v3-2026-10-27
  source_room_id: trie-methods-core
  source_problem_id: prep-tries-implement-trie-methods
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/free-trie-methods-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(L) per operation
    space: O(total inserted characters)
    friction_model: Each call opens at most one drawer per character along its word or prefix.
  setting: grand-atrium-conservatory
  setting_line: the grand atrium conservatory with branching cedar letter drawers and rooster knockers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why can AP be walked through but not accepted as an inserted word?
    domain_question: Which mark distinguishes a complete word from a prefix path?
    physical_evidence: The AP path exists but cannot claim to be a complete word, while APP can.
    reveal: Implement trie methods — Trie path with terminal markers
  depth_layout:
    foreground: The A-P-P drawers are shared by app and apple.
    midground: A rooster knocker marks APP and another marks APPLE; AP has no knocker.
    background: The path through A-P-P exists whether or not the walk stops at a knocker.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "for i := 0; i < len(word); i++ { idx := word[i] - 'a'; if node.children[idx] == nil { node.children[idx] = &TrieNode{} }; node = node.children[idx] }; node.isEnd = true"
        visible_proof: The A-P-P drawers are shared by app and apple.
        handoff: Insert creates missing child nodes, one character at a time.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: return node != nil && node.isEnd
        visible_proof: A rooster knocker marks APP and another marks APPLE; AP has no knocker.
        handoff: Search(app) is true, but search(ap) is false despite the AP path existing.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return node != nil
        visible_proof: The path through A-P-P exists whether or not the walk stops at a knocker.
        handoff: startsWith(app) is true; a prefix query does not require a terminal flag.
  causal_inference:
    visual_paradox: The AP path exists but cannot claim to be a complete word, while APP can.
    constraint_question: Which physical mark separates a walkable prefix from an inserted word?
    invariant_rule: Trie paths encode prefixes; a separate terminal flag distinguishes complete inserted words.
    code_mapping: return node != nil && node.isEnd
    counterfactual:
      scenario: What if every walkable drawer were treated as a complete word?
      consequence: search("ap") would incorrectly return true after inserting app and apple.
  anchor:
    technique: Trie path with terminal markers
    performer: buffer
    action: Buffer opens the L drawer while the APP rooster marker remains latched behind him.
    apparatus: the grand atrium conservatory with branching cedar letter drawers and rooster knockers
    expression: The AP path exists but cannot claim to be a complete word, while APP can.
  witness:
    performer: human
    reaction: The full-height witness watches Buffer open the L drawer.
    target_of_gaze: the shared APP path and its terminal marker
  data:
    representation: the grand atrium conservatory with branching cedar letter drawers and rooster knockers
    input_sample: insert("app"), insert("apple"), search("app"), search("ap"), startsWith("app")
    solution_target: "[true,false,true]"
  visible_motion: Buffer follows the shared A-P-P drawers, then opens L and E without removing the word marker at APP.
  sensory_tells:
    - The APP rooster knocker gives one crisp metallic crow.
    - Fine dust drifts from the opened L drawer.
  event_effects: []
  subordinate_texture_details:
    - Cedar drawer grain
    - Brass letter plates
    - Carved rooster knockers
    - Blue woven floor runner
    - Warm glass lanterns
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
