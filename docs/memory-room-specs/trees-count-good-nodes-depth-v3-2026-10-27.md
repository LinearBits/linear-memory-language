# Count Good Nodes in Binary Tree — a physical invariant in the Trees wing

The learner sees ness act in branching mountain checkpoint trail with numbered height posts, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-count-good-nodes-in-binary-tree"
  id: "trees-count-good-nodes-depth-v3-2026-10-27"
  source_room_id: "prep-trees-count-good-nodes-in-binary-tree"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-count-good-nodes-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "One carried maximum is updated along each root-to-node trail."
  setting: "branching mountain checkpoint trail with numbered height posts"
  setting_line: "branching mountain checkpoint trail with numbered height posts"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which checkpoints are at least as tall as everything already seen on their path?"
    domain_question: "How does one carried path maximum decide each ribbon?"
    physical_evidence: "A lower-left3 earns a ribbon after a1, but a right-side1 does not."
    reveal: "Count Good Nodes in Binary Tree — Path-maximum depth-first search"
  depth_layout:
    foreground: "Seven height posts form the exact 3→(1,4), 1→3, 4→(1,5) tree."
    midground: "The root3, equal lower-left3, and right4 already have green ribbons; both1 posts do not."
    background: "Ness ties the fourth ribbon to far-right5; four green tally pegs confirm the count."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "return dfs(root, root.Val)"
      visible_proof: "Root3 starts the carried maximum."
      handoff: "The root itself is good."
    -
      zone: "midground"
      code_mapping: "if node.Val >= maxVal { cnt = 1; maxVal = node.Val }"
      visible_proof: "The lower-left3 qualifies by equality; both1 posts fail."
      handoff: "Update max only when this node qualifies."
    -
      zone: "background"
      code_mapping: "return cnt + dfs(node.Left, maxVal) + dfs(node.Right, maxVal)"
      visible_proof: "The right-side5 receives the fourth ribbon."
      handoff: "Sum own0-or1 and both subtrees to4."
  causal_inference:
    visual_paradox: "A lower-left3 earns a ribbon after a1, but a right-side1 does not."
    constraint_question: "Why does the lower-left3 count even though it is not bigger than root3?"
    invariant_rule: "A node is good when its value is at least the maximum inherited from root-to-parent; equal values qualify, and the maximum passes down each branch."
    code_mapping: "if node.Val >= maxVal { cnt = 1; maxVal = node.Val }; return cnt + dfs(node.Left, maxVal) + dfs(node.Right, maxVal)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If equality were rejected, the lower-left3 would be omitted and the answer would incorrectly be3."
  anchor:
    technique: "Path-maximum depth-first search"
    performer: "ness"
    action: "Ness ties the fourth green ribbon to checkpoint5."
    apparatus: "branching mountain checkpoint trail with numbered height posts"
    expression: "A lower-left3 earns a ribbon after a1, but a right-side1 does not."
  witness:
    performer: "badger"
    reaction: "Badger follows the root-to-node rope while carrying the maximum seen so far."
    target_of_gaze: "the fourth green ribbon at checkpoint 5"
  data:
    representation: "branching mountain checkpoint trail with numbered height posts"
    input_sample: "tree [3,1,4,3,null,1,5]"
    worked_trace: "Path max3: root3 good, left1 bad, its left3 good; right4 good with max4, its left1 bad, right5 good."
    solution_target: "4 good nodes: root3, lower-left3, right4, far-right5"
  visible_motion: "Ness ties the fourth green ribbon to checkpoint5."
  sensory_tells:
    - "Wind bends small grass tufts along the trail."
    - "A tiny checkpoint bell vibrates as the ribbon is tied."
  texture_details:
    - "frayed green ribbon edges"
    - "weathered post grain"
    - "small stone path chips"
    - "stitched detective coat cuff"
    - "moss in platform joints"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
