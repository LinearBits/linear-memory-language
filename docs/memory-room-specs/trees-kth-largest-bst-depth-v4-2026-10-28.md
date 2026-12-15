# Find Kth Largest in BST — a physical invariant in the Trees wing

The learner sees leo act in orchard auction with six numbered prize baskets, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-find-kth-largest-in-bst"
  id: "trees-kth-largest-bst-depth-v4-2026-10-28"
  source_room_id: "prep-trees-find-kth-largest-in-bst"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-kth-largest-bst-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(h+k) average; O(n) worst case"
    space: "O(h) recursion"
    friction_model: "The search visits only as many large-side baskets as needed to spend k."
  setting: "orchard auction with six numbered prize baskets"
  setting_line: "orchard auction with six numbered prize baskets"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which basket is third-largest among the six?"
    domain_question: "Why can Leo stop before opening the three smaller baskets?"
    physical_evidence: "Leo names the third-largest basket without opening smaller baskets3,2,1."
    reveal: "Find Kth Largest in BST — Reverse in-order traversal"
  depth_layout:
    foreground: "The BST hangs root5, left3, right6, with2 and4 under3 and1 below2."
    midground: "First and second prize medals already mark6 and5."
    background: "Leo pins third medal to4; the tally reads6,5,4."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "ans := 0; dfs(root)"
      visible_proof: "Six BST baskets and k=3 set the target."
      handoff: "Start at root5."
    -
      zone: "midground"
      code_mapping: "dfs(node.Right); k--"
      visible_proof: "The right-first walk counts6 then5."
      handoff: "Larger values consume k first."
    -
      zone: "background"
      code_mapping: "if k == 0 { ans = node.Val; return }; dfs(node.Left)"
      visible_proof: "The third count reaches4 and stops."
      handoff: "Return4 without counting3,2,1."
  causal_inference:
    visual_paradox: "Leo names the third-largest basket without opening smaller baskets3,2,1."
    constraint_question: "Why does the next right-first in-order basket after6 and5 have to be4?"
    invariant_rule: "BST reverse in-order visits values descending; decrement k on each visited node and stop as soon as k reaches zero."
    code_mapping: "dfs(node.Right); k--; if k == 0 { ans = node.Val; return }; dfs(node.Left)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If Leo explored the smaller left branch before the right, his third medal could land on the wrong basket."
  anchor:
    technique: "Reverse in-order traversal"
    performer: "leo"
    action: "Leo pins the third prize medallion to basket4 and leaves the smaller branches untouched."
    apparatus: "orchard auction with six numbered prize baskets"
    expression: "Leo names the third-largest basket without opening smaller baskets3,2,1."
  witness:
    performer: "badger"
    reaction: "Badger traces the descending 6, 5, 4 visit order with his pickaxe."
    target_of_gaze: "Leo pinning third place on basket 4"
  data:
    representation: "orchard auction with six numbered prize baskets"
    input_sample: "BST [5,3,6,2,4,null,null,1], k=3"
    worked_trace: "Reverse in-order visits6 first (k2),5 second (k1),4 third (k0); stop before3,2,1."
    solution_target: "4"
  visible_motion: "Leo pins the third prize medallion to basket4 and leaves the smaller branches untouched."
  sensory_tells:
    - "The third brass medal gives a single click."
    - "Dry orchard leaf dust catches the sunset."
  texture_details:
    - "wicker basket weave"
    - "scuffed medal rims"
    - "stitched olive jacket cuff"
    - "tiny frost specks on fruit"
    - "worn auction tally slots"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
