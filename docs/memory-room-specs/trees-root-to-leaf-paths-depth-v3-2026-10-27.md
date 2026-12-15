# Print All Root to Leaf Paths — a physical invariant in the Trees wing

The learner watches dex act in hedge maze with three carbon-copy trail cards, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-print-all-root-to-leaf-paths
  id: trees-root-to-leaf-paths-depth-v3-2026-10-27
  source_room_id: prep-trees-print-all-root-to-leaf-paths
  grammar: v3.1
  asset_version: "v5"
  reviewed_preview_asset: /assets/memory-scene-previews/trees-root-to-leaf-paths-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(nh) output copying
    space: O(h) active path plus output
    friction_model: Append a node on entry; at each leaf copy the current path into output; pop the node on return.
  setting: hedge maze with three carbon-copy trail cards
  setting_line: hedge maze with three carbon-copy trail cards
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why must each leaf receive a copy before the walking trail backtracks?
    domain_question: Why must each leaf receive a copy before the walking trail backtracks?
    physical_evidence: The same mutable walking trail serves all three leaves, yet each answer must preserve its own earlier route.
    reveal: Print All Root to Leaf Paths — DFS path copy and backtrack
  depth_layout:
    foreground: Root1 has children2,3; 2 has only right child5; 3 has children6,7.
    midground: Dex stamps the third complete route1→3→7 onto a separate card.
    background: The same mutable walking trail serves all three leaves, yet each answer must preserve its own earlier route.
  code_stages:
    - zone: foreground
      code_mapping: path = append(path, node.Val)
      visible_proof: tree [1,2,3,null,5,6,7] → [[1,2,5],[1,3,6],[1,3,7]]. Root1 has children2,3; 2 has only right child5; 3 has children6,7.
      handoff: DFS saves [1,2,5], backtracks, then saves [1,3,6] and [1,3,7] as separate copies.
    - zone: midground
      code_mapping: if node.Left == nil && node.Right == nil { out = append(out, append([]int(nil), path...)) }
      visible_proof: At leaf7 the live trail is [1,3,7]; earlier cards already preserve [1,2,5] and [1,3,6].
      handoff: Append a node on entry; at each leaf copy the current path into output; pop the node on return.
    - zone: background
      code_mapping: dfs(node.Left); dfs(node.Right); path = path[:len(path)-1]
      visible_proof: Dex removes the last live step after stamping, leaving the copied output unchanged.
      handoff: DFS saves [1,2,5], backtracks, then saves [1,3,6] and [1,3,7] as separate copies.
  causal_inference:
    visual_paradox: The same mutable walking trail serves all three leaves, yet each answer must preserve its own earlier route.
    constraint_question: Why must each leaf receive a copy before the walking trail backtracks?
    invariant_rule: Append a node on entry; at each leaf copy the current path into output; pop the node on return.
    code_mapping: if node.Left == nil && node.Right == nil { out = append(out, append([]int(nil), path...)) }; dfs(node.Left); dfs(node.Right); path = path[:len(path)-1]
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Saving the shared slice without copying can make every stored path become the final route.
  anchor:
    technique: DFS path copy and backtrack
    performer: dex
    action: Dex stamps the third complete route1→3→7 onto a separate card.
    apparatus: hedge maze with three carbon-copy trail cards
    expression: The same mutable walking trail serves all three leaves, yet each answer must preserve its own earlier route.
  witness:
    performer: "badger"
    reaction: "Badger holds the reversible trail yarn while Dex stamps a separate copy of the third route."
    target_of_gaze: "the three distinct 1→2→5, 1→3→6, and 1→3→7 trail cards"
  data:
    representation: hedge maze with three carbon-copy trail cards
    input_sample: tree [1,2,3,null,5,6,7]
    worked_trace: DFS saves [1,2,5], backtracks, then saves [1,3,6] and [1,3,7] as separate copies.
    solution_target: "[[1,2,5],[1,3,6],[1,3,7]]"
  visible_motion: Dex stamps the third complete route1→3→7 onto a separate card.
  sensory_tells:
    - The stamp thuds onto the third card.
    - Twine slips back through a hedge peg.
  texture_details:
    - carbon paper grain
    - purple ink smudge
    - hedge flocking
    - frayed twine
    - scuffed brass stamp
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
