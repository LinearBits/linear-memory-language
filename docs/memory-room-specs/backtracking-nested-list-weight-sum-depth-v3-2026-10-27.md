# Nested List Weight Sum — a physical invariant

Nested List Weight Sum uses Badger as the scene owner. a small six-stone in the deepest box pulls the balance with triple force while the outer one-stone counts only once.

```yaml
room:
  problem: "imp-38-nested-list-weight-sum"
  id: "backtracking-nested-list-weight-sum-depth-v3-2026-10-27"
  source_room_id: "imp-38-nested-list-weight-sum"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-nested-list-weight-sum-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(N)"
    space: "O(D) recursion"
    friction_model: "An integer contributes its value times current depth; entering a nested list increments depth by one."
  setting: "catacomb-maze-tiered-integer-stone-boxes"
  setting_line: "a catacomb archive with nested stone boxes at depths one, two, and three, weight hooks, and a twenty-seven unit balance"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "stone box chisel lines"
    - "dust in the deepest shelf"
    - "brass hook patina"
    - "rough number-stone edges"
    - "frayed balance cord"
  learner_inference:
    problem_name_question: "How does Badger carry depth into every nested list so each integer gets the right weight?"
    domain_question: "How does Badger carry depth into every nested list so each integer gets the right weight?"
    physical_evidence: "a catacomb archive with nested stone boxes at depths one, two, and three, weight hooks, and a twenty-seven unit balance"
    reveal: "Nested List Weight Sum — Recursive DFS"
  depth_layout:
    foreground: "Badger opens the outer list box at depth one."
    midground: "He descends one box layer for 4 and another for 6."
    background: "The weighted balance settles at twenty-seven."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "func depthSum(list []*NestedInteger) int { return btDepthSum(list,1) }"
        visible_proof: "Badger places the outer 1 stone on its depth-one hook."
        handoff: "For [1,[4,[6]]], the outer 1 contributes 1."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "func btDepthSum(list []*NestedInteger,depth int) int { sum:=0; for _,item:=range list { if item.Integer { sum+=item.Val*depth } else { sum+=btDepthSum(item.List,depth+1) } }; return sum }"
        visible_proof: "Badger lowers the 6 stone to the depth-three hook."
        handoff: "The 4 contributes 8 at depth two, and 6 contributes 18 at depth three."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return btDepthSum(list,1)"
        visible_proof: "The final scale settles at twenty-seven weighted units."
        handoff: "The sample total is 1+8+18=27."
  causal_inference:
    visual_paradox: "a small six-stone in the deepest box pulls the balance with triple force while the outer one-stone counts only once"
    constraint_question: "How does Badger carry depth into every nested list so each integer gets the right weight?"
    invariant_rule: "An integer contributes its value times current depth; entering a nested list increments depth by one."
    code_mapping: "func btDepthSum(list []*NestedInteger,depth int) int { sum:=0; for _,item:=range list { if item.Integer { sum+=item.Val*depth } else { sum+=btDepthSum(item.List,depth+1) } }; return sum }"
    counterfactual:
      scenario: "What if Badger used the same weight multiplier at every level?"
      consequence: "The inner 6 would contribute 6 instead of 18 and the total would be wrong."
  anchor:
    technique: "recursive nested-list depth accumulation"
    performer: "badger"
    action: "Badger lowers a number stone one shelf deeper and attaches the matching weight hook."
    apparatus: "a catacomb archive with nested stone boxes at depths one, two, and three, weight hooks, and a twenty-seven unit balance"
    expression: "a small six-stone in the deepest box pulls the balance with triple force while the outer one-stone counts only once"
  witness: null
  data:
    representation: "Each nested stone box is one list depth; an integer stone's mass is multiplied by that depth on the hanging balance."
    input_sample: "nestedList=[1,[4,[6]]]"
    solution_target: "27"
  visible_motion: "Only the middle Badger echo performs the active step: Badger lowers a number stone one shelf deeper and attaches the matching weight hook. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The deepest weight hook creaks under the six-stone's triple load."
    - "A small dust fall marks each newly opened box layer."
  event_effects:
    - event: "Read the weighted balance"
      evidence: "The final scale settles at twenty-seven weighted units."
      effect: "Every integer is visited once and added at its depth."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
