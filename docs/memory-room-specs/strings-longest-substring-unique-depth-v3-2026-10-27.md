# Longest Substring With Unique Characters — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-longest-substring-with-unique
  id: strings-longest-substring-unique-depth-v3-2026-10-27
  source_room_id: prep-strings-longest-substring-with-unique
  source_problem_id: prep-strings-longest-substring-with-unique
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-longest-substring-unique-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1) for ASCII last-seen table
    friction_model: The right edge scans the rail once and the left bumper only advances.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How wide can the active segment remain without repeating a letter?
    domain_question: Why does a duplicate move only the left boundary?
    physical_evidence: The new A arrives at the right, but only the old A is expelled while B and C stay inside.
    reveal: Longest Substring With Unique Characters — Last-seen sliding window
  depth_layout:
    foreground: The single row reads A-B-C-A-B-C-B-B, with the second A at the fixed right marker.
    midground: The second A forces the left bumper past the first A, retaining B-C-A.
    background: The window B-C-A has three distinct letters, even after the duplicate forced a jump.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: last := map[byte]int{}; left, best := 0, 0
        visible_proof: The single row reads A-B-C-A-B-C-B-B, with the second A at the fixed right marker.
        handoff: 'Full verified input: s="abcabcbb"; target maximum unique-window length is 3.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if prev, ok := last[ch]; ok && prev >= left { left = prev + 1 }
        visible_proof: The second A forces the left bumper past the first A, retaining B-C-A.
        handoff: Move left only if the prior A lies inside the current window; never move the left edge backward.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: last[ch] = right; best = max(best, right-left+1); return best
        visible_proof: The window B-C-A has three distinct letters, even after the duplicate forced a jump.
        handoff: Record the current character’s last position and compare the valid span length with best; result is 3.
  causal_inference:
    visual_paradox: The new A arrives at the right, but only the old A is expelled while B and C stay inside.
    constraint_question: Why may Buffer jump left beyond the previous A and retain B-C-A?
    invariant_rule: When a duplicate’s last position lies inside the current window, move left just past it and never backward.
    code_mapping: if prev, ok := last[ch]; ok && prev >= left { left = prev + 1 }
    counterfactual:
      scenario: What if Buffer moved left only one slot regardless of the previous duplicate position?
      consequence: A later duplicate could remain inside the window, falsely inflating the recorded length.
  anchor:
    technique: Last-seen sliding window
    performer: buffer
    action: Buffer slides the left brass bumper one position beyond the retired A.
    apparatus: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
    expression: The new A arrives at the right, but only the old A is expelled while B and C stay inside.
  witness: null
  data:
    representation: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
    input_sample: s="abcabcbb"
    solution_target: 3; BCA is one longest unique window
  visible_motion: Buffer pulls only the left bumper past the first A when the second A enters the right edge.
  sensory_tells:
    - The left brass bumper slides with one rail scrape.
    - Its felt pad taps the retired A position.
  event_effects: []
  subordinate_texture_details:
    - Brass screws
    - Cedar end grain
    - Felt bumper pad
    - Woven rug
    - Dust motes
    - Ceramic thread spool
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
