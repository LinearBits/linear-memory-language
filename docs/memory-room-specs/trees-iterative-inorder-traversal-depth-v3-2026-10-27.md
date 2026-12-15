# Binary Tree Traversal Iteratively — a physical invariant in the Trees wing

The learner sees badger act in hanging-box workshop with return-ticket stack, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-binary-tree-traversal-iteratively"
  id: "trees-iterative-inorder-traversal-depth-v3-2026-10-27"
  source_room_id: "prep-trees-binary-tree-traversal-iteratively"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-iterative-inorder-traversal-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h)"
    friction_model: "A physical stack replaces recursive return travel down the tree."
  setting: "hanging-box workshop with return-ticket stack"
  setting_line: "hanging-box workshop with return-ticket stack"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How can Badger read the tree left-node-right without recursion?"
    domain_question: "What remembers the parents while he dives to the leftmost box?"
    physical_evidence: "Badger reaches the deepest left box yet never loses the route back to 3 and 5."
    reveal: "Binary Tree Traversal Iteratively — Iterative in-order traversal"
  depth_layout:
    foreground: "A six-box tree has 5 over 3 and 8, with 1 and 4 beneath 3 and 7 beneath 8."
    midground: "Badger pops top return ticket 1 from a stack of 5,3,1."
    background: "A blank output scroll is ready for the first value 1."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "out := []int{}; stack := []*TreeNode{}; cur := root"
      visible_proof: "The output scroll is blank and the exact six-box tree is present."
      handoff: "Begin with root 5."
    -
      zone: "midground"
      code_mapping: "for cur != nil { stack = append(stack, cur); cur = cur.Left }"
      visible_proof: "Tickets stack 5,3,1."
      handoff: "Reach the leftmost box while preserving return points."
    -
      zone: "background"
      code_mapping: "cur = stack[len(stack)-1]; stack = stack[:len(stack)-1]; out = append(out, cur.Val); cur = cur.Right"
      visible_proof: "Badger lifts ticket 1 toward the scroll."
      handoff: "Continue to output [1,3,4,5,7,8]."
  causal_inference:
    visual_paradox: "Badger reaches the deepest left box yet never loses the route back to 3 and 5."
    constraint_question: "Why does the top return ticket tell him the next box after the left side ends?"
    invariant_rule: "Push all left ancestors; when the left cursor is nil, pop and output the top, then continue at its right child."
    code_mapping: "cur = stack[len(stack)-1]; stack = stack[:len(stack)-1]; out = append(out, cur.Val); cur = cur.Right"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If Badger wrote each box while pushing left, he would output 5 before 1 and violate in-order traversal."
  anchor:
    technique: "Iterative in-order traversal"
    performer: "badger"
    action: "Badger removes return ticket 1 from the top of the three-ticket stack."
    apparatus: "hanging-box workshop with return-ticket stack"
    expression: "Badger reaches the deepest left box yet never loses the route back to 3 and 5."
  witness: null
  data:
    representation: "hanging-box workshop with return-ticket stack"
    input_sample: "tree [5,3,8,1,4,7]"
    worked_trace: "Push [5,3,1]; pop/write1; pop/write3 then push4; pop4; pop5 then push [8,7]; pop7; pop8."
    solution_target: "[1,3,4,5,7,8]"
  visible_motion: "Badger removes return ticket 1 from the top of the three-ticket stack."
  sensory_tells:
    - "Wood shavings lift from the workbench."
    - "The brass stack latch clicks on the pop."
  texture_details:
    - "felt badger fur"
    - "scuffed yellow helmet"
    - "stitched denim overalls"
    - "splintered box corners"
    - "frayed hanging cords"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
