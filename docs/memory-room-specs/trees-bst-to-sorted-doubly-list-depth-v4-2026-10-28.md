# Convert BST to Sorted Doubly Linked List — a physical invariant in the Trees wing

The learner sees leo act in jewelry workshop with five original numbered beads, infers the problem and method, then reveals the verified Go implementation. The scene has one active motion and the full input and target remain in the interactive cues.

```yaml
room:
  problem: "prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list"
  id: "trees-bst-to-sorted-doubly-list-depth-v4-2026-10-28"
  source_room_id: "prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-bst-to-sorted-doubly-list-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "One in-order pass touches each original bead and one final clasp closes the circle."
  setting: "jewelry workshop with five original numbered beads"
  setting_line: "jewelry workshop with five original numbered beads"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How can the five tree beads become a sorted circular bracelet?"
    domain_question: "Why is in-order the safe order to reconnect the original nodes?"
    physical_evidence: "The five original tree beads become a sorted two-way ring without replacement beads."
    reveal: "Convert BST to Sorted Doubly Linked List — In-order relinking"
  depth_layout:
    foreground: "The original tree’s empty five-hook support is behind the jeweler’s bench."
    midground: "The same five beads now form a near-complete clockwise 1,2,3,4,5 circle."
    background: "Leo fastens the two-way final clasp between 5 and1, returning bead1 as head."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "var first, last *TreeNode; inorder(root)"
      visible_proof: "The input is BST [4,2,5,1,3] and the same beads must be reused."
      handoff: "In-order yields1,2,3,4,5."
    -
      zone: "midground"
      code_mapping: "if last != nil { last.Right = node; node.Left = last } else { first = node }; last = node"
      visible_proof: "Adjacent visits are connected in both directions."
      handoff: "Carry last forward after each link."
    -
      zone: "background"
      code_mapping: "first.Left = last; last.Right = first; return first"
      visible_proof: "Leo closes the 5-to-1 clasp on the sorted ring."
      handoff: "Return original node1."
  causal_inference:
    visual_paradox: "The five original tree beads become a sorted two-way ring without replacement beads."
    constraint_question: "Why does linking consecutive in-order visits produce sorted neighbors?"
    invariant_rule: "BST in-order visits values ascending; connect each original node to its predecessor both ways, then join last to first."
    code_mapping: "last.Right = node; node.Left = last; first.Left = last; last.Right = first"
    counterfactual:
      scenario: "What if the decisive ordering rule were ignored?"
      consequence: "If Leo linked root4 first, the chain would begin 4 before 1 and fail sorted order."
  anchor:
    technique: "In-order relinking"
    performer: "leo"
    action: "Leo closes a two-way clasp between beads 5 and1 to finish the sorted ring."
    apparatus: "jewelry workshop with five original numbered beads"
    expression: "The five original tree beads become a sorted two-way ring without replacement beads."
  witness: null
  data:
    representation: "jewelry workshop with five original numbered beads"
    input_sample: "BST [4,2,5,1,3]"
    worked_trace: "In-order visits1,2,3,4,5; each visit links last.Right=node and node.Left=last; close first.Left=last and last.Right=first."
    solution_target: "return node1; circular 1⇄2⇄3⇄4⇄5⇄1"
  visible_motion: "Leo closes a two-way clasp between beads 5 and1 to finish the sorted ring."
  sensory_tells:
    - "Metal filings catch the afternoon light."
    - "The final brass clasp gives a precise click."
  texture_details:
    - "bead wood grain"
    - "scuffed jeweler pliers"
    - "stitched felt work mat"
    - "tiny loose brass eyelets"
    - "frayed thread spool edge"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
