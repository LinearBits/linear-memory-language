# Binary Tree Right Side View — a physical invariant in the Trees wing

The learner sees ness act in four-floor lantern hotel seen through a right-side sight tube, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-binary-tree-right-side-view"
  id: "trees-binary-tree-right-side-view-depth-v3-2026-10-27"
  source_room_id: "prep-trees-binary-tree-right-side-view"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-binary-tree-right-side-view-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "One branch is followed to each depth before its left rival can claim that floor."
  setting: "four-floor lantern hotel seen through a right-side sight tube"
  setting_line: "four-floor lantern hotel seen through a right-side sight tube"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which lantern is visible from the far right on every floor?"
    domain_question: "Why can a left-branch lantern still appear in the right-side view?"
    physical_evidence: "The lowest visible lantern 7 hangs on a leftward branch."
    reveal: "Binary Tree Right Side View — Right-first depth-first search"
  depth_layout:
    foreground: "The hotel tree rises in four floors: root 1, then 2 and 3, then 5 and 4, then 7."
    midground: "Ness aims one brass sight tube from the far right."
    background: "Four result slots show 1,3,4,7 from top to bottom."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "res := []int{}; dfs(root, 0)"
      visible_proof: "The tree has six lanterns across four floors."
      handoff: "Start at the top floor."
    -
      zone: "midground"
      code_mapping: "dfs(node.Right, depth+1); dfs(node.Left, depth+1)"
      visible_proof: "The right-hand lantern wins on floors with two candidates."
      handoff: "Explore right before left."
    -
      zone: "background"
      code_mapping: "if depth == len(res) { res = append(res, node.Val) }"
      visible_proof: "The fourth slot receives lone lantern 7."
      handoff: "The answer is [1,3,4,7]."
  causal_inference:
    visual_paradox: "The lowest visible lantern 7 hangs on a leftward branch."
    constraint_question: "Why can 7 enter the right-side view after right branches were visited first?"
    invariant_rule: "Visit right before left, and append only the first node encountered at each depth."
    code_mapping: "if depth == len(res) { res = append(res, node.Val) }; dfs(node.Right, depth+1); dfs(node.Left, depth+1)"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If the left subtree were visited first, depth1 would record 2 instead of visible rightmost 3."
  anchor:
    technique: "Right-first depth-first search"
    performer: "ness"
    action: "Ness lowers one sight tube to the fourth floor where lone lantern 7 is visible."
    apparatus: "four-floor lantern hotel seen through a right-side sight tube"
    expression: "The lowest visible lantern 7 hangs on a leftward branch."
  witness:
    performer: "badger"
    reaction: "Badger follows the right branch with a yarn guide and notices the lone lower left lantern 7."
    target_of_gaze: "the right-side stack 1, 3, 4, 7"
  data:
    representation: "four-floor lantern hotel seen through a right-side sight tube"
    input_sample: "tree [1,2,3,null,5,null,4,7]"
    worked_trace: "Right-first DFS first visits depth0 1, depth1 3, depth2 4; later left branch reaches new depth3 7."
    solution_target: "[1,3,4,7]"
  visible_motion: "Ness lowers one sight tube to the fourth floor where lone lantern 7 is visible."
  sensory_tells:
    - "Lamp heat shimmers at the hotel windows."
    - "The brass sight tube gives a faint resonant tap."
  texture_details:
    - "lantern paper fibers"
    - "weathered balcony rail"
    - "tiny window herb pots"
    - "scuffed brass eyepiece"
    - "worn roof shingles"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
