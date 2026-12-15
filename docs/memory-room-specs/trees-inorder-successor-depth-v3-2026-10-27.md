# Inorder Successor in BST — a physical invariant in the Trees wing

The learner sees ness act in library search-tree shelf with a brass next-higher bookmark, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-inorder-successor-in-bst"
  id: "trees-inorder-successor-depth-v3-2026-10-27"
  source_room_id: "prep-trees-inorder-successor-in-bst"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-inorder-successor-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(h)"
    space: "O(1)"
    friction_model: "One root-to-leaf search keeps only a single better candidate."
  setting: "library search-tree shelf with a brass next-higher bookmark"
  setting_line: "library search-tree shelf with a brass next-higher bookmark"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which book comes immediately after ticket3 in sorted order?"
    domain_question: "How can a newer smaller valid candidate replace an earlier ancestor?"
    physical_evidence: "The first valid larger book5 is rejected even though it is an ancestor of the target."
    reveal: "Inorder Successor in BST — Closest greater candidate"
  depth_layout:
    foreground: "A blue p=3 ticket rests beside book3 in the six-book search-tree shelf."
    midground: "Ness moves the brass candidate bookmark from ancestor5 down to book4."
    background: "Book4 remains the closest value greater than3; book6 is too high."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "var res *TreeNode; cur := root"
      visible_proof: "BST [5,3,6,2,4,null,null,1], p=3; target successor4."
      handoff: "Start at root5 with no saved result."
    -
      zone: "midground"
      code_mapping: "if p.Val < cur.Val { res = cur; cur = cur.Left } else { cur = cur.Right }"
      visible_proof: "5 first qualifies but the search left/right reaches closer book4."
      handoff: "A greater value is a candidate; its left subtree may contain a smaller greater value."
    -
      zone: "background"
      code_mapping: "return res"
      visible_proof: "The candidate is4 when the walk reaches nil."
      handoff: "If none is found, res stays nil."
  causal_inference:
    visual_paradox: "The first valid larger book5 is rejected even though it is an ancestor of the target."
    constraint_question: "Why does finding book4 permit replacing candidate5?"
    invariant_rule: "When current value exceeds p, save it and search left for a closer greater value; otherwise search right."
    code_mapping: "if p.Val < cur.Val { res = cur; cur = cur.Left } else { cur = cur.Right }"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Ness returned the first greater book5, she would miss the closer successor4."
  anchor:
    technique: "Closest greater candidate"
    performer: "ness"
    action: "Ness slides the next-higher bookmark from book5 onto book4."
    apparatus: "library search-tree shelf with a brass next-higher bookmark"
    expression: "The first valid larger book5 is rejected even though it is an ancestor of the target."
  witness: null
  data:
    representation: "library search-tree shelf with a brass next-higher bookmark"
    input_sample: "BST [5,3,6,2,4,null,null,1], p=3"
    worked_trace: "At5: candidate5, left to3; at3: right to4; at4: candidate4, left to nil; return4."
    solution_target: "successor node4"
  visible_motion: "Ness slides the next-higher bookmark from book5 onto book4."
  sensory_tells:
    - "The brass bookmark gives one precise click."
    - "Fine paper dust floats in sunlight."
  texture_details:
    - "worn leather book spines"
    - "scuffed brass bookmark"
    - "blue ticket fibers"
    - "dark green shelf felt"
    - "tiny carved shelf joints"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
