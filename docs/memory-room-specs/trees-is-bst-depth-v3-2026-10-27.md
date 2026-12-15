# Is Binary Search Tree — a physical invariant in the Trees wing

The learner sees ness act in family archive with inherited greater-than gate, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-is-bst"
  id: "trees-is-bst-depth-v3-2026-10-27"
  source_room_id: "prep-trees-is-bst"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-is-bst-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Each node carries ancestor bounds downward and fails at the first violation."
  setting: "family archive with inherited greater-than gate"
  setting_line: "family archive with inherited greater-than gate"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Does every parcel fit the search-tree rules set by all its ancestors?"
    domain_question: "Why can each parent-child pair look valid while the whole tree is invalid?"
    physical_evidence: "Parcel3 is a valid left child of6 but invalid anywhere in root5’s right subtree."
    reveal: "Is Binary Search Tree — Inherited value bounds"
  depth_layout:
    foreground: "Root5 sends an inherited greater-than5 gate into its right wing."
    midground: "Parcel6 accepts child3 locally because3<6, yet parcel3 cannot pass root5’s lower bound."
    background: "Ness stops parcel3 at the red locked gate; validation returns false before visiting7."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "return valid(root, nil, nil)"
      visible_proof: "Tree [5,4,6,null,null,3,7] must return false."
      handoff: "Root5 begins with no low or high bound."
    -
      zone: "midground"
      code_mapping: "if lo != nil && node.Val <= lo.Val { return false }; if hi != nil && node.Val >= hi.Val { return false }"
      visible_proof: "In the right wing, node3 must be greater than5 and less than6."
      handoff: "Checking only3<6 is insufficient."
    -
      zone: "background"
      code_mapping: "return valid(node.Left, lo, node) && valid(node.Right, node, hi)"
      visible_proof: "The value3 hits the inherited >5 gate and validation stops."
      handoff: "Pass node as upper bound to left subtree and lower bound to right subtree."
  causal_inference:
    visual_paradox: "Parcel3 is a valid left child of6 but invalid anywhere in root5’s right subtree."
    constraint_question: "Why does parcel3 fail even though it is smaller than its direct parent6?"
    invariant_rule: "Every descendant must satisfy all ancestor bounds; right subtree of5 requires values strictly above5."
    code_mapping: "if lo != nil && node.Val <= lo.Val { return false }; return valid(node.Left, lo, node) && valid(node.Right, node, hi)"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Ness checked only each child against its parent, she would accept3<6 and wrongly approve the tree."
  anchor:
    technique: "Inherited value bounds"
    performer: "ness"
    action: "Ness stops parcel3 at the inherited greater-than5 gate."
    apparatus: "family archive with inherited greater-than gate"
    expression: "Parcel3 is a valid left child of6 but invalid anywhere in root5’s right subtree."
  witness: null
  data:
    representation: "family archive with inherited greater-than gate"
    input_sample: "tree [5,4,6,null,null,3,7]"
    worked_trace: "Root5 unbounded; left4 fits below5; right6 fits above5; its left3 must lie strictly between5 and6 but fails lower bound5."
    solution_target: "false"
  visible_motion: "Ness stops parcel3 at the inherited greater-than5 gate."
  sensory_tells:
    - "The red gate lock vibrates under the stopped parcel."
    - "Paper dust hangs in the archive beam."
  texture_details:
    - "parcel canvas fibers"
    - "scuffed brass gate bars"
    - "worn leather badge"
    - "dark wood archive grain"
    - "tiny frayed red carpet edge"
  event_effects: []
  trap: "Destiny peeks from the boarded side door beside a tempting local less-than-6 gate; accepting parcel 3 there would miss the inherited greater-than-5 guard that returns false."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
