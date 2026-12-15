# Find Leaves of Binary Tree — a physical invariant in the Trees wing

The learner sees dex act in orchard with three wicker removal-round baskets, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-find-leaves-of-binary-tree"
  id: "trees-find-leaves-depth-v3-2026-10-27"
  source_room_id: "prep-trees-find-leaves-of-binary-tree"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-find-leaves-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion plus output"
    friction_model: "Each node is visited once; its bottom-up height chooses a single basket."
  setting: "orchard with three wicker removal-round baskets"
  setting_line: "orchard with three wicker removal-round baskets"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which numbered fruit falls in each leaf-plucking round?"
    domain_question: "Why can bottom-up height name the removal round without repeatedly cutting the tree?"
    physical_evidence: "Three fruit tags fall in the same first round even though one hangs directly from the root."
    reveal: "Find Leaves of Binary Tree — Post-order removal rounds"
  depth_layout:
    foreground: "Fruit tags4 and5 have left empty hooks beneath parent2 and are already in the first basket."
    midground: "Dex plucks tag3 into that same first basket while 2 and1 remain."
    background: "Two empty baskets wait for second-round2 and third-round1."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "res := [][]int{}; dfs(root)"
      visible_proof: "Tree [1,2,3,4,5] must produce rounds [[4,5,3],[2],[1]]."
      handoff: "Root1 has children2,3; node2 has children4,5."
    -
      zone: "midground"
      code_mapping: "if node == nil { return -1 }; h := dfs(node.Left); if r := dfs(node.Right); r > h { h = r }; h++"
      visible_proof: "Empty hooks below4 and5 mean their height is0; node2 waits at height1."
      handoff: "Post-order returns -1 for empty children, making each leaf height0."
    -
      zone: "background"
      code_mapping: "if h == len(res) { res = append(res, []int{}) }; res[h] = append(res[h], node.Val)"
      visible_proof: "Dex adds3 beside4 and5; later baskets take2 then1."
      handoff: "Append to res[h], creating a new basket when h equals the current basket count."
  causal_inference:
    visual_paradox: "Three fruit tags fall in the same first round even though one hangs directly from the root."
    constraint_question: "Why do4,5,3 share one basket while2 must wait?"
    invariant_rule: "A leaf has bottom-up height0; every parent is one above its tallest child, so height equals removal round."
    code_mapping: "h := dfs(node.Left); if r := dfs(node.Right); r > h { h = r }; h++; res[h] = append(res[h], node.Val)"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Dex grouped nodes by distance from the root, tag3 would be put with2 rather than with leaves4 and5."
  anchor:
    technique: "Post-order removal rounds"
    performer: "dex"
    action: "Dex plucks tag3 into the first basket after4 and5."
    apparatus: "orchard with three wicker removal-round baskets"
    expression: "Three fruit tags fall in the same first round even though one hangs directly from the root."
  witness:
    performer: "badger"
    reaction: "Badger holds the post-order thread after leaf tags 4 and 5 enter the first basket."
    target_of_gaze: "Dex lifting parent tag 3"
  data:
    representation: "orchard with three wicker removal-round baskets"
    input_sample: "tree [1,2,3,4,5]"
    worked_trace: "Empty child height -1; leaves4,5,3 get h0, parent2 h1, root1 h2."
    solution_target: "[[4,5,3],[2],[1]]"
  visible_motion: "Dex plucks tag3 into the first basket after4 and5."
  sensory_tells:
    - "Dry orchard leaves lift as tag3 is unclipped."
    - "The empty brass hook rings once."
  texture_details:
    - "woven basket fibers"
    - "purple coat stitch seams"
    - "rough bark grain"
    - "scuffed brass hooks"
    - "tiny fallen leaf veins"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
