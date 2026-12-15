# Different Ways to Add Parentheses — a physical invariant

Different Ways to Add Parentheses uses Badger as the scene owner. the same ordered 2−1−1 strip yields both zero and two when the grouping hoops move.

```yaml
room:
  problem: "imp-39-different-ways-to-add-parentheses"
  id: "backtracking-different-ways-add-parentheses-depth-v3-2026-10-27"
  source_room_id: "imp-39-different-ways-to-add-parentheses"
  grammar: "v3.1"
  asset_version: "v8"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-different-ways-add-parentheses-buffer-v8-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "Catalan growth; memoized subexpressions"
    space: "O(number of memoized result values)"
    friction_model: "Split at each operator, recursively enumerate left and right values, combine every left/right pair, and retain duplicate values from different groupings."
  setting: "catacomb-maze-arithmetic-split-arch"
  setting_line: "a catacomb arithmetic arch with the 2−1−1 tile strip, two movable grouping hoops, a split operator hinge, and two result stones"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "chalk marks around the split hinge"
    - "bronze dust under operator tiles"
    - "stone pores in the arch"
    - "frayed felt backing on grouping hoops"
    - "scratches on two result stones"
  learner_inference:
    problem_name_question: "How can Badger calculate every full grouping without changing the number or operator order?"
    domain_question: "How can Badger calculate every full grouping without changing the number or operator order?"
    physical_evidence: "a catacomb arithmetic arch with the 2−1−1 tile strip, two movable grouping hoops, a split operator hinge, and two result stones"
    reveal: "Different Ways to Add Parentheses — Divide and Conquer"
  depth_layout:
    foreground: "Badger lays down the ordered 2−1−1 strip; Buffer holds a minus tile beside it without moving the digits."
    midground: "He splits at each operator and combines left/right result sets."
    background: "Two grouping hoops reveal result stones 0 and 2."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "memo:=make(map[string][]int); return btWays(expr,memo)"
        visible_proof: "Badger lays the 2−1−1 tiles on a fixed-order rail."
        handoff: "The source expression 2-1-1 has two operator positions."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if cached,ok:=memo[expr];ok { return cached }; for i:=0;i<len(expr);i++ { op:=expr[i]; if op!='+'&&op!='-'&&op!='*' { continue }; left:=btWays(expr[:i],memo); right:=btWays(expr[i+1:],memo); for _,a:=range left { for _,b:=range right { res=append(res,btApply(a,op,b)) } } }"
        visible_proof: "Badger places grouping hoops on two different split paths without reordering tiles."
        handoff: "(2−1)−1 yields 0; 2−(1−1) yields 2."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if len(res)==0 { value,_:=strconv.Atoi(expr); res=append(res,value) }; memo[expr]=res; return res"
        visible_proof: "Two distinct grouping paths finish with result stones 0 and 2."
        handoff: "For 2-1-1, return [0,2] in any order."
  causal_inference:
    visual_paradox: "the same ordered 2−1−1 strip yields both zero and two when the grouping hoops move"
    constraint_question: "How can Badger calculate every full grouping without changing the number or operator order?"
    invariant_rule: "Split at each operator, recursively enumerate left and right values, combine every left/right pair, and retain duplicate values from different groupings."
    code_mapping: "if cached,ok:=memo[expr];ok { return cached }; for i:=0;i<len(expr);i++ { op:=expr[i]; if op!='+'&&op!='-'&&op!='*' { continue }; left:=btWays(expr[:i],memo); right:=btWays(expr[i+1:],memo); for _,a:=range left { for _,b:=range right { res=append(res,btApply(a,op,b)) } } }"
    counterfactual:
      scenario: "What if Badger kept only one result for each subexpression?"
      consequence: "He could lose distinct parenthesizations, including repeated numeric results from separate grouping trees."
  anchor:
    technique: "memoized divide-and-conquer expression parenthesization"
    performer: "badger"
    action: "One top-down Badger with a three-to-one enlarged head hinges the strip at an operator while touching the cached 1−1 jar."
    apparatus: "a catacomb arithmetic arch with the 2−1−1 tile strip, two movable grouping hoops, a split operator hinge, and two result stones"
    expression: "the same ordered 2−1−1 strip yields both zero and two when the grouping hoops move"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding one minus tile beside the unchanged 2−1−1 input."
      face: "Eyes on the split operator hinge."
  witness: null
  data:
    representation: "Digit and operator tiles preserve order; grouping hoops change only evaluation order, and each grouping places a result stone."
    input_sample: "expression=\"2-1-1\""
    solution_target: "[0,2] (any order)"
  visible_motion: "One top-down Badger hinges a single grouping hoop while the full source strip and two resulting groupings remain frozen."
  sensory_tells:
    - "A grouping hoop scrapes softly over the 2−1−1 strip."
    - "Two different result stones land with separate clicks in the tray."
  event_effects:
    - event: "Return every grouping value"
      evidence: "Two distinct grouping paths finish with result stones 0 and 2."
      effect: "Each full grouping contributes one result, even when values repeat."
  trap: "Destiny peers through a small background memo drawer as a cached result stone exits before another recursive split."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
