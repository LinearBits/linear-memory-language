# Design an Expression Tree With Evaluate Function — Expression Trees / postfix stack

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-design-an-expression-tree-with-evaluate-function
  id: design-expression-tree-depth-v3-2026-10-27
  source_room_id: prep-design-design-an-expression-tree-with-evaluate-function
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-expression-tree-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: grand-spiral-stairwell-recipe-carpentry
  setting_line: "Human boy Link with normal ears, goggles, green jacket and belt chains joins two finished ingredient bowls under one division hinge on a household recipe bench."
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Finished leaf ingredient bowls wait on a short builder stack."
    midground: "Link attaches the newer top bowl on the right and the older bowl on the left of one operator hinge."
    background: "The joined branch is ready to become a child of a larger recipe tree."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "The queued postfix pieces, completed subtrees on a stack, and left/right sockets under an operator hinge cue tree construction and evaluation."
    reveal_problem: "Design an Expression Tree With Evaluate Function"
    reveal_domain: "Expression Trees / postfix stack"
  causal_inference:
    visual_paradox: "The same two bowls give a different result if their left and right sockets are swapped."
    constraint_question: "Why must the first stack pop become the right child rather than the left?"
    invariant_rule: "Every stack node is a complete subtree; when an operator arrives, first pop is its right operand and second pop is its left operand."
    code_mapping: "r, l := stack[len(stack)-1], stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, &ExprNode{tok, l, r})"
    counterfactual:
      scenario: "What if Link put the first popped bowl on the left?"
      consequence: "For postfix 10 2 / 3 +, the division would become 2/10 and the full expression would evaluate to 3 rather than 8."
  anchor:
    technique: "Expression Trees / postfix stack"
    performer: link
    action: "lock the two finished bowls in left-before-right operand order under one hinge"
    apparatus: "postfix tile queue, short subtree stack, division hinge, and two child sockets"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "lock the two finished bowls in left-before-right operand order under one hinge"
  sensory_tells:
    - "small brass hinge vibration at the join"
    - "sawdust suspended from the one active fastening point"
  event_effects: []
  data:
    representation: "number as a finished leaf bowl and operator as a two-socket parent hinge"
    input_sample: "postfix [10,2,/,3,+]"
    solution_target: "8"
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "stack = append(stack, &ExprNode{val: tok})"
        visible_proof: "Finished leaf ingredient bowls wait on a short builder stack."
        handoff: "The numeric leaves 10, 2 and 3 are complete subtrees and stop recursive descent."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "r, l := stack[len(stack)-1], stack[len(stack)-2]; stack = stack[:len(stack)-2]; stack = append(stack, &ExprNode{tok, l, r})"
        visible_proof: "Link attaches the newer top bowl on the right and the older bowl on the left of one operator hinge."
        handoff: "Popping right two before left ten makes the division subtree ten divided by two, which equals five."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if n.left == nil { v, _ := strconv.Atoi(n.val); return v }; l, r := n.left.Evaluate(), n.right.Evaluate(); if n.val == \"/\" { return l / r }"
        visible_proof: "The joined branch is ready to become a child of a larger recipe tree."
        handoff: "The plus root combines five and three to return eight."
  trap: "At the numeric leaf 2, evaluation returns two; Destiny tempts a descent into absent child bowls instead of the leaf base case."
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
