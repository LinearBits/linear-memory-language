# N-ary Tree Monarchy Succession — a physical invariant in the Trees wing

The learner watches bruno act in royal records room with a branching family tapestry, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-monarchy-succession
  id: trees-monarchy-succession-depth-v3-2026-10-27
  source_room_id: prep-trees-nary-tree-monarchy-succession
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/trees-monarchy-succession-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n) stack and output
    friction_model: Preorder visits a person before their children in birth order; a LIFO stack pushes children in reverse to pop the eldest first.
  setting: royal records room with a branching family tapestry
  setting_line: royal records room with a branching family tapestry
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why must one heir's descendants be listed before moving to the next sibling?
    domain_question: Why must one heir's descendants be listed before moving to the next sibling?
    physical_evidence: Bob is the king's second child, yet Andy's children Matt and Alex enter succession before Bob.
    reveal: N-ary Tree Monarchy Succession — Preorder succession with reverse stack push
  depth_layout:
    foreground: King has Andy,Bob,Cara; their named children hang beneath.
    midground: Bruno fixes Matt's plate immediately after Andy on the succession ribbon.
    background: Bob is the king's second child, yet Andy's children Matt and Alex enter succession before Bob.
  code_stages:
    - zone: foreground
      code_mapping: stack := []string{king}; order := []string{}
      visible_proof: lines ["King Andy Bob Cara","Andy Matt Alex","Bob Asha","Cara Gwen"] → [King,Andy,Matt,Alex,Bob,Asha,Cara,Gwen]. King has Andy,Bob,Cara; their named children hang beneath.
      handoff: Stack pops King, Andy, Matt, Alex, Bob, Asha, Cara, Gwen; children are pushed in reverse.
    - zone: midground
      code_mapping: for i := len(children[name])-1; i >= 0; i-- { stack = append(stack, children[name][i]) }
      visible_proof: After King, push Cara,Bob,Andy so Andy is popped next.
      handoff: Preorder visits a person before their children in birth order; a LIFO stack pushes children in reverse to pop the eldest first.
    - zone: background
      code_mapping: name := stack[len(stack)-1]; stack = stack[:len(stack)-1]; order = append(order, name)
      visible_proof: Matt and Alex follow Andy before Bob and Asha, then Cara and Gwen.
      handoff: Stack pops King, Andy, Matt, Alex, Bob, Asha, Cara, Gwen; children are pushed in reverse.
  causal_inference:
    visual_paradox: Bob is the king's second child, yet Andy's children Matt and Alex enter succession before Bob.
    constraint_question: Why must one heir's descendants be listed before moving to the next sibling?
    invariant_rule: Preorder visits a person before their children in birth order; a LIFO stack pushes children in reverse to pop the eldest first.
    code_mapping: for i := len(children[name])-1; i >= 0; i-- { stack = append(stack, children[name][i]) }; name := stack[len(stack)-1]; stack = stack[:len(stack)-1]; order = append(order, name)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Pushing heirs in birth order onto a stack pops Cara first and reverses succession.
  anchor:
    technique: Preorder succession with reverse stack push
    performer: bruno
    action: Bruno fixes Matt's plate immediately after Andy on the succession ribbon.
    apparatus: royal records room with a branching family tapestry
    expression: Bob is the king's second child, yet Andy's children Matt and Alex enter succession before Bob.
  witness: null
  data:
    representation: royal records room with a branching family tapestry
    input_sample: lines ["King Andy Bob Cara","Andy Matt Alex","Bob Asha","Cara Gwen"]
    worked_trace: Stack pops King, Andy, Matt, Alex, Bob, Asha, Cara, Gwen; children are pushed in reverse.
    solution_target: "[King,Andy,Matt,Alex,Bob,Asha,Cara,Gwen]"
  visible_motion: Bruno fixes Matt's plate immediately after Andy on the succession ribbon.
  sensory_tells:
    - A brass pin clicks through Matt's plate.
    - The velvet succession ribbon pulls taut.
  texture_details:
    - worn velvet nap
    - red sealing wax
    - brass eyelet patina
    - embroidered tapestry hem
    - rag paper fibers
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
