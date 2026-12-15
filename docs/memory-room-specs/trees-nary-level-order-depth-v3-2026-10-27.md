# N-ary Tree Level Order — a physical invariant in the Trees wing

The learner watches dex act in bakery with a six-pastry branching copper shelf, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-level-order
  id: trees-nary-level-order-depth-v3-2026-10-27
  source_room_id: prep-trees-nary-tree-level-order
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-nary-level-order-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(w) levels
    friction_model: Read the current level left to right into one row and collect every child into a separate next level.
  setting: bakery with a six-pastry branching copper shelf
  setting_line: bakery with a six-pastry branching copper shelf
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How do children from one row stay out of that same row's collection?
    domain_question: How do children from one row stay out of that same row's collection?
    physical_evidence: The root pastry has three children, but all three belong in one output row while their children wait for the next.
    reveal: N-ary Tree Level Order — Current-level to next-level transfer
  depth_layout:
    foreground: Root1 has children3,2,4 in order; only3 has children5,6.
    midground: Dex slides a wooden divider beside the middle shelf before collecting its three pastries.
    background: The root pastry has three children, but all three belong in one output row while their children wait for the next.
  code_stages:
    - zone: foreground
      code_mapping: level := []*Node{root}; res := [][]int{}
      visible_proof: n-ary tree [1,null,3,2,4,null,5,6] → [[1],[3,2,4],[5,6]]. Root1 has children3,2,4 in order; only3 has children5,6.
      handoff: Current [1] yields next [3,2,4]; that row yields next [5,6]; the third row yields no children.
    - zone: midground
      code_mapping: row := []int{}; next := []*Node{}; for _, node := range level { row = append(row, node.Val); next = append(next, node.Children...) }
      visible_proof: Dex brackets3,2,4 as one row; their children5,6 wait below.
      handoff: Read the current level left to right into one row and collect every child into a separate next level.
    - zone: background
      code_mapping: res = append(res, row); level = next
      visible_proof: The ordered rows are [1], [3,2,4], [5,6].
      handoff: Current [1] yields next [3,2,4]; that row yields next [5,6]; the third row yields no children.
  causal_inference:
    visual_paradox: The root pastry has three children, but all three belong in one output row while their children wait for the next.
    constraint_question: How do children from one row stay out of that same row's collection?
    invariant_rule: Read the current level left to right into one row and collect every child into a separate next level.
    code_mapping: row := []int{}; next := []*Node{}; for _, node := range level { row = append(row, node.Val); next = append(next, node.Children...) }; res = append(res, row); level = next
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Appending children directly to the current slice collapses generations into one row.
  anchor:
    technique: Current-level to next-level transfer
    performer: dex
    action: Dex slides a wooden divider beside the middle shelf before collecting its three pastries.
    apparatus: bakery with a six-pastry branching copper shelf
    expression: The root pastry has three children, but all three belong in one output row while their children wait for the next.
  witness:
    performer: gigabyte
    reaction: Gigabyte raises a physical ring in the flour dust beside the current pastry level.
    target_of_gaze: Dex collects all three sibling pastries before the next level.
  data:
    representation: bakery with a six-pastry branching copper shelf
    input_sample: n-ary tree [1,null,3,2,4,null,5,6]
    worked_trace: Current [1] yields next [3,2,4]; that row yields next [5,6]; the third row yields no children.
    solution_target: "[[1],[3,2,4],[5,6]]"
  visible_motion: Dex slides a wooden divider beside the middle shelf before collecting its three pastries.
  sensory_tells:
    - The wooden divider slides with a short scrape.
    - Pastry paper crinkles under the grouped row.
  texture_details:
    - flour dust
    - linen fibers
    - worn copper rails
    - chipped ceramic tray
    - crinkled bakery paper
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
