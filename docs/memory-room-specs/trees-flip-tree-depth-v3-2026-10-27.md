# Flip Tree — a physical invariant in the Trees wing

The learner sees bruno act in mirror-carpentry workshop with a seven-lantern tree mobile, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-flip-tree"
  id: "trees-flip-tree-depth-v3-2026-10-27"
  source_room_id: "prep-trees-flip-tree"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-flip-tree-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Every node swaps just its two child arms once."
  setting: "mirror-carpentry workshop with a seven-lantern tree mobile"
  setting_line: "mirror-carpentry workshop with a seven-lantern tree mobile"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "What tree appears when every left and right branch trades places?"
    domain_question: "Why must the swap happen at every node rather than only at the root?"
    physical_evidence: "The same numbered lanterns reverse position at every level without changing their values."
    reveal: "Flip Tree — Recursive mirror swap"
  depth_layout:
    foreground: "Seven input tags read4,2,7,1,3,6,9 across the workbench."
    midground: "Bruno turns the central hinge at root4; mirrored lower branches already show9,6 and3,1."
    background: "The completed mobile reads4 over7,2 over9,6,3,1."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "if root == nil { return nil }"
      visible_proof: "Tree [4,2,7,1,3,6,9] must become [4,7,2,9,6,3,1]."
      handoff: "The same seven lanterns are reused."
    -
      zone: "midground"
      code_mapping: "root.Left, root.Right = flipTree(root.Right), flipTree(root.Left)"
      visible_proof: "At root4 the 7-subtree moves left and the 2-subtree right."
      handoff: "Recursive calls flip lower nodes before the parent assignment completes."
    -
      zone: "background"
      code_mapping: "return root"
      visible_proof: "Final positions are root4, children7 and2, then9,6,3,1."
      handoff: "No new tree node is created."
  causal_inference:
    visual_paradox: "The same numbered lanterns reverse position at every level without changing their values."
    constraint_question: "Why does swapping only root4 fail to put9 and6 under7 in the correct mirrored order?"
    invariant_rule: "For each node, recursively mirror both child subtrees and exchange Left and Right pointers; the root identity remains."
    code_mapping: "root.Left, root.Right = flipTree(root.Right), flipTree(root.Left)"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Bruno exchanged only root4’s children, nodes1,3 and6,9 would remain on their original sides inside each subtree."
  anchor:
    technique: "Recursive mirror swap"
    performer: "bruno"
    action: "Bruno twists the root4 hinge to complete the left-right swap."
    apparatus: "mirror-carpentry workshop with a seven-lantern tree mobile"
    expression: "The same numbered lanterns reverse position at every level without changing their values."
  witness: null
  data:
    representation: "mirror-carpentry workshop with a seven-lantern tree mobile"
    input_sample: "tree [4,2,7,1,3,6,9]"
    worked_trace: "Right subtree7 mirrors to children9,6; left subtree2 mirrors to3,1; root4 swaps whole subtrees to left7,right2."
    solution_target: "mirrored tree [4,7,2,9,6,3,1]"
  visible_motion: "Bruno twists the root4 hinge to complete the left-right swap."
  sensory_tells:
    - "The root hinge gives one gear click."
    - "Fine wood dust hangs in the reflected light."
  texture_details:
    - "scuffed brass hinges"
    - "tiny lantern paper creases"
    - "worn mirror frame"
    - "black UNO shirt fibers"
    - "scratched wooden tag edges"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
