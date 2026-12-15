# Word Wrap — a physical invariant in a Tile Weaver Gallery packing alcove with six-notch shelves and square slack sandbag grids

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-word-wrap
  id: strings-word-wrap-depth-v3-2026-10-27
  source_room_id: prep-strings-word-wrap
  source_problem_id: prep-strings-word-wrap
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/strings-word-wrap-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n²)
    space: O(n)
    friction_model: Buffer compares every fitting next shelf and records the cheaper
      suffix cut.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery packing alcove with six-notch shelves and
    square slack sandbag grids
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does AAA / BB CC / DDDDD beat the greedy fuller first line?
    domain_question: How does squared nonfinal slack change the preferred line breaks?
    physical_evidence: Leaving more space on the first shelf can lower the total
      penalty below greedy packing.
    reveal: Word Wrap — Dynamic programming over line breaks with squared slack
  depth_layout:
    foreground: Four word parcels are AAA, BB, CC, DDDDD; every shelf has width six.
    midground: AAA leaves 3 spaces and costs 9; BB CC leaves 1 and costs 1; DDDDD is
      last and costs 0.
    background: The shelves read AAA / BB CC / DDDDD, with total nonfinal penalty 10.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: dp := make([]int, len(words)+1); next := make([]int, len(words))
        visible_proof: Four word parcels are AAA, BB, CC, DDDDD; every shelf has width six.
        handoff: 'Full verified input: words=["aaa","bb","cc","ddddd"], maxWidth=6. The
          target lines are ["aaa","bb cc","ddddd"].'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: cost := slack * slack; if end == len(words)-1 { cost = 0 };
          candidate := cost + dp[end+1]
        visible_proof: AAA leaves 3 spaces and costs 9; BB CC leaves 1 and costs 1;
          DDDDD is last and costs 0.
        handoff: Chosen total is 10. Greedy AAA BB / CC / DDDDD costs 0+16=16, so a
          fuller first shelf is worse.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if candidate < dp[i] { dp[i], next[i] = candidate, end+1 }; return
          reconstruct(words, next)
        visible_proof: The shelves read AAA / BB CC / DDDDD, with total nonfinal penalty 10.
        handoff: For the full input, return ["aaa","bb cc","ddddd"]; no words return [],
          and an overwide word returns null.
  causal_inference:
    visual_paradox: Leaving more space on the first shelf can lower the total
      penalty below greedy packing.
    constraint_question: Why is the last shelf free even though DDDDD leaves one notch unused?
    invariant_rule: Compare all valid next line breaks with squared nonfinal slack;
      the last line has zero penalty.
    code_mapping: cost := slack * slack; if end == len(words)-1 { cost = 0 };
      candidate := cost + dp[end+1]
    counterfactual:
      scenario: What if Buffer charged the last shelf for its empty notch?
      consequence: The chosen global cost would be distorted and a different
        arrangement might appear optimal.
  anchor:
    technique: Dynamic programming over line breaks with squared slack
    performer: buffer
    action: Buffer chooses the BB CC middle line over a greedily fuller first line.
    apparatus: a Tile Weaver Gallery packing alcove with six-notch shelves and
      square slack sandbag grids
    expression: Leaving more space on the first shelf can lower the total penalty
      below greedy packing.
  witness: null
  data:
    representation: a Tile Weaver Gallery packing alcove with six-notch shelves and
      square slack sandbag grids
    input_sample: words=["aaa","bb","cc","ddddd"], maxWidth=6
    solution_target: '["aaa","bb cc","ddddd"] with cost 10'
  visible_motion: Buffer points to BB CC on the middle shelf after comparing the
    two paid slack penalties.
  sensory_tells:
    - Nine tiny sandbags thump beside the first shelf.
    - The BB and CC parcels rasp along their felt pads.
  event_effects: []
  subordinate_texture_details:
    - Burlap fibers
    - Cedar splinters
    - Brass rivets
    - Paper parcel creases
    - Twine knots
    - Sand granules
  trap: 'Destiny peeks through a small separate packing-alcove hatch marked overwide → null. An overwide input word triggers the invalid-word exit before the chosen AAA / BB CC / DDDDD layout is reconstructed.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
