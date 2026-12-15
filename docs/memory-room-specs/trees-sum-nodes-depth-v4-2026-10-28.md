# Sum of Nodes — a physical invariant in the Trees wing

The learner watches leo act in apothecary weighing room with a six-jar number tree, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-sum-of-nodes
  id: trees-sum-nodes-depth-v4-2026-10-28
  source_room_id: prep-trees-sum-of-nodes
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-sum-nodes-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: An empty node returns zero; a real node returns its own value plus left and right subtree totals.
  setting: apothecary weighing room with a six-jar number tree
  setting_line: apothecary weighing room with a six-jar number tree
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How does each jar report one total upward without recounting every descendant?
    domain_question: How does each jar report one total upward without recounting every descendant?
    physical_evidence: An empty left child under jar3 contributes zero, yet the right6 still raises that subtree total to9.
    reveal: Sum of Nodes — Bottom-up subtree totals
  depth_layout:
    foreground: Root1→(2,3); 2→(4,5); 3 has empty left and right6.
    midground: Leo pours subtotal jars11 and9 into the brass scale for root1.
    background: An empty left child under jar3 contributes zero, yet the right6 still raises that subtree total to9.
  code_stages:
    - zone: foreground
      code_mapping: if node == nil { return 0 }
      visible_proof: tree [1,2,3,4,5,null,6] → 21. Root1→(2,3); 2→(4,5); 3 has empty left and right6.
      handoff: Jars4,5 return4,5; node2 returns11. Node3 gets0+6 and returns9; root1 returns1+11+9=21.
    - zone: midground
      code_mapping: left := sum(node.Left); right := sum(node.Right)
      visible_proof: Node2 reports11; node3 reports9 because its left empty socket reports0.
      handoff: An empty node returns zero; a real node returns its own value plus left and right subtree totals.
    - zone: background
      code_mapping: return node.Val + left + right
      visible_proof: Root1 weighs1+11+9=21.
      handoff: Jars4,5 return4,5; node2 returns11. Node3 gets0+6 and returns9; root1 returns1+11+9=21.
  causal_inference:
    visual_paradox: An empty left child under jar3 contributes zero, yet the right6 still raises that subtree total to9.
    constraint_question: How does each jar report one total upward without recounting every descendant?
    invariant_rule: An empty node returns zero; a real node returns its own value plus left and right subtree totals.
    code_mapping: left := sum(node.Left); right := sum(node.Right); return node.Val + left + right
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Treating an empty child as missing data instead of zero prevents the correct total.
  anchor:
    technique: Bottom-up subtree totals
    performer: leo
    action: Leo pours subtotal jars11 and9 into the brass scale for root1.
    apparatus: apothecary weighing room with a six-jar number tree
    expression: An empty left child under jar3 contributes zero, yet the right6 still raises that subtree total to9.
  witness: null
  data:
    representation: apothecary weighing room with a six-jar number tree
    input_sample: tree [1,2,3,4,5,null,6]
    worked_trace: Jars4,5 return4,5; node2 returns11. Node3 gets0+6 and returns9; root1 returns1+11+9=21.
    solution_target: "21"
  visible_motion: Leo pours subtotal jars11 and9 into the brass scale for root1.
  sensory_tells:
    - Dried herbs patter into the brass scale.
    - The dial settles on21 with a tick.
  texture_details:
    - dried herb crumbs
    - brass patina
    - paper label fibers
    - scratched glass
    - worn rack woodgrain
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
