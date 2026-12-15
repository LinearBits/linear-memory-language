# Binary Tree In-Order Iterator — a physical invariant

Binary Tree In-Order Iterator uses Link as the scene owner. the first door opened is 4 although the entrance is 1, and only a narrow stack of left ancestors is needed

```yaml
room:
  problem: "prep-streams-io-binary-tree-in-order-iterator"
  id: "prep-streams-io-binary-tree-inorder-iterator-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-binary-tree-in-order-iterator"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-binary-tree-inorder-iterator-depth-v5-link-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) amortized next"
    space: "O(h)"
    friction_model: "Push each left spine; next pops its top node, then pushes the left spine of that node's right subtree."
  setting: "grand-spiral-stairwell-binary-tree-inorder-iterator"
  setting_line: "a grand spiral stairwell with a five-door family tree: root 1, left 2 and right 3, children 4 and 5 below 2, plus a short stack of left-branch step cards"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "worn stair treads"
    - "cedar door grain"
    - "brass plumb-bob scratches"
    - "paper ancestor-card curls"
    - "dust on spiral balustrade"
  learner_inference:
    problem_name_question: "How does Link expose the next inorder door without flattening the whole tree?"
    domain_question: "How does Link expose the next inorder door without flattening the whole tree?"
    physical_evidence: "a grand spiral stairwell with a five-door family tree: root 1, left 2 and right 3, children 4 and 5 below 2, plus a short stack of left-branch step cards"
    reveal: "Binary Tree In-Order Iterator — lazy inorder iterator with ancestor stack"
  depth_layout:
    foreground: "Link pushes the left stair from 1 through 2 to 4."
    midground: "Opening 4 leaves [1,2]; opening 2 pushes 5."
    background: "Doors 4,2,5,1,3 are opened, then hasNext is false."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "for node := root; node != nil; node = node.left { it.stack = append(it.stack, node) }"
        visible_proof: "Link descends from 1 to 2 to 4."
        handoff: "Starting at 1, push 1,2,4; top is 4."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "node := it.stack[len(it.stack)-1]; it.stack = it.stack[:len(it.stack)-1]; val := node.val; for node = node.right; node != nil; node = node.left { it.stack = append(it.stack, node) }; return val"
        visible_proof: "Link opens 2 and places 5 on the card stack."
        handoff: "Pop 4; then pop 2 and push 5."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return len(it.stack) > 0"
        visible_proof: "Link closes the empty card holder after 3."
        handoff: "The calls yield 4,2,5,1,3, then hasNext=false."
  causal_inference:
    visual_paradox: "the first door opened is 4 although the entrance is 1, and only a narrow stack of left ancestors is needed"
    constraint_question: "How does Link expose the next inorder door without flattening the whole tree?"
    invariant_rule: "Push each left spine; next pops its top node, then pushes the left spine of that node's right subtree."
    code_mapping: "for node := root; node != nil; node = node.left { it.stack = append(it.stack, node) }; node := it.stack[len(it.stack)-1]; it.stack = it.stack[:len(it.stack)-1]; val := node.val; for node = node.right; node != nil; node = node.left { it.stack = append(it.stack, node) }; return val; return len(it.stack) > 0"
    counterfactual:
      scenario: "What if Link pushed every tree value before the first next call?"
      consequence: "The iterator would use O(n) extra space instead of O(h)."
  anchor:
    technique: "lazy inorder iterator with ancestor stack"
    performer: "link"
    action: "Link follows a left stair spine, opens the top card, then follows a right doorway's left spine."
    apparatus: "a grand spiral stairwell with a five-door family tree: root 1, left 2 and right 3, children 4 and 5 below 2, plus a short stack of left-branch step cards"
    expression: "the first door opened is 4 although the entrance is 1, and only a narrow stack of left ancestors is needed"
  witness: null
  data:
    representation: "a grand spiral stairwell with a five-door family tree: root 1, left 2 and right 3, children 4 and 5 below 2, plus a short stack of left-branch step cards"
    input_sample: "tree=[1,2,3,4,5]; next while hasNext()"
    solution_target: "[4,2,5,1,3]"
  visible_motion: "Only the middle Link echo performs the active step: Link follows a left stair spine, opens the top card, then follows a right doorway's left spine. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A left-step card taps the stack as Link descends."
    - "Each opened door hinges softly before the next left spine is checked."
  event_effects:
    - event: "Stop when stack empties"
      evidence: "Link closes the empty card holder after 3."
      effect: "Push each left spine; next pops its top node, then pushes the left spine of that node's right subtree."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
