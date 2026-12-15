# Binary Search Tree Iterator — a physical invariant in the Trees wing

The learner sees leo act in orchard ticket office with a search tree and spring stack, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-binary-search-tree-iterator"
  id: "trees-bst-iterator-depth-v4-2026-10-28"
  source_room_id: "prep-trees-binary-search-tree-iterator"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-bst-iterator-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(h) per Next worst case; O(1) amortized"
    space: "O(h)"
    friction_model: "The ticket stack holds only one left spine, not every tree value."
  setting: "orchard ticket office with a search tree and spring stack"
  setting_line: "orchard ticket office with a search tree and spring stack"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How does the machine hand out the next smallest tree tag one at a time?"
    domain_question: "How can the iterator remember just the unfinished left path?"
    physical_evidence: "The machine can serve the smallest tag without sorting all five tags in advance."
    reveal: "Binary Search Tree Iterator — Lazy in-order traversal"
  depth_layout:
    foreground: "An empty output tray waits beside the spring-loaded stack."
    midground: "Leo lifts top ticket 3 from the stack holding 7 below 3."
    background: "The five-box tree has 7 at root, 3 left, 15 right, and 9 and 20 beneath 15."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "it := BSTIterator{}; it.pushLeft(root)"
      visible_proof: "The five-node tree is present but the output tray is empty."
      handoff: "Constructor seeds the left spine."
    -
      zone: "midground"
      code_mapping: "for node != nil { it.stack = append(it.stack, node); node = node.Left }"
      visible_proof: "The stack contains bottom 7, top 3."
      handoff: "Only ancestors awaiting a right branch remain."
    -
      zone: "background"
      code_mapping: "top := it.stack[len(it.stack)-1]; it.stack = it.stack[:len(it.stack)-1]; it.pushLeft(top.Right); return top.Val"
      visible_proof: "Leo takes 3 as the first output ticket."
      handoff: "Later presses produce 7,9,15,20."
  causal_inference:
    visual_paradox: "The machine can serve the smallest tag without sorting all five tags in advance."
    constraint_question: "Why is the top left-spine ticket always the next smallest?"
    invariant_rule: "Store unvisited ancestors on a stack; after popping one, push only the left spine of its right subtree."
    code_mapping: "top := it.stack[len(it.stack)-1]; it.stack = it.stack[:len(it.stack)-1]; it.pushLeft(top.Right); return top.Val"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If the iterator did not push the popped node’s right subtree, it would skip 9 after returning 7."
  anchor:
    technique: "Lazy in-order traversal"
    performer: "leo"
    action: "Leo lifts only ticket 3 from the top of the 7,3 stack."
    apparatus: "orchard ticket office with a search tree and spring stack"
    expression: "The machine can serve the smallest tag without sorting all five tags in advance."
  witness: null
  data:
    representation: "orchard ticket office with a search tree and spring stack"
    input_sample: "BST [7,3,15,null,null,9,20]; next while hasNext"
    worked_trace: "Constructor stacks [7,3] bottom-to-top; pop3, pop7 and pushLeft(15) to [15,9]; pop9,15,20; stack empty."
    solution_target: "3,7,9,15,20; then HasNext=false"
  visible_motion: "Leo lifts only ticket 3 from the top of the 7,3 stack."
  sensory_tells:
    - "The stack spring gives a brief brass vibration."
    - "Paper ticket dust floats in the orchard light."
  texture_details:
    - "stitched ticket pouch seam"
    - "scuffed stack spring"
    - "rough fruit-box grain"
    - "tiny orchard moss tufts"
    - "worn paper ticket corners"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
