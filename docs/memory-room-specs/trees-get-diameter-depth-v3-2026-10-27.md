# Get Tree Diameter — a physical invariant in the Trees wing

The learner sees badger act in forest rope-measuring bench with six numbered branch plaques, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-get-diameter"
  id: "trees-get-diameter-depth-v3-2026-10-27"
  source_room_id: "prep-trees-get-diameter"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-get-diameter-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Each node combines two child heights once and keeps one best edge count."
  setting: "forest rope-measuring bench with six numbered branch plaques"
  setting_line: "forest rope-measuring bench with six numbered branch plaques"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "What is the greatest number of branch edges between any two plaques?"
    domain_question: "Why can the longest path miss the root?"
    physical_evidence: "The longest string between tree ends avoids the topmost plaque1."
    reveal: "Get Tree Diameter — Post-order longest path"
  depth_layout:
    foreground: "The six-plaque tree hangs root1 over only child2, then branches to3 and4, ending at5 and6."
    midground: "Badger tensions a pink cord through node2 where left and right heights are both2."
    background: "The cord runs5→3→2→4→6 across four edges and never touches root1."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "best := 0; height(root)"
      visible_proof: "Tree [1,2,null,3,4,5,null,null,6] asks for diameter4 edges."
      handoff: "Root1 has only left child2; the deepest endpoints are5 and6."
    -
      zone: "midground"
      code_mapping: "l := height(node.Left); r := height(node.Right)"
      visible_proof: "Nodes3 and4 each report height2 to node2."
      handoff: "Post-order computes both child heights before measuring a bend."
    -
      zone: "background"
      code_mapping: "if l+r > best { best = l + r }"
      visible_proof: "At node2, l+r=2+2=4; the pink cord runs5-3-2-4-6."
      handoff: "Update best at every node; root1 contributes only3."
  causal_inference:
    visual_paradox: "The longest string between tree ends avoids the topmost plaque1."
    constraint_question: "Why is bending the string at node2 longer than bending it at root1?"
    invariant_rule: "At each node, candidate diameter is left height plus right height in edges; keep the maximum across all nodes."
    code_mapping: "l := height(node.Left); r := height(node.Right); if l+r > best { best = l+r }"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Badger measured only paths through root1, he would report3 instead of the true diameter4."
  anchor:
    technique: "Post-order longest path"
    performer: "badger"
    action: "Badger pulls the four-edge string taut at central bend node2."
    apparatus: "forest rope-measuring bench with six numbered branch plaques"
    expression: "The longest string between tree ends avoids the topmost plaque1."
  witness: null
  data:
    representation: "forest rope-measuring bench with six numbered branch plaques"
    input_sample: "tree [1,2,null,3,4,5,null,null,6]"
    worked_trace: "Height5=1,3=2,6=1,4=2; node2 combines l2+r2=4, larger than the root1 bend3."
    solution_target: "diameter4 edges along5→3→2→4→6"
  visible_motion: "Badger pulls the four-edge string taut at central bend node2."
  sensory_tells:
    - "The pink measuring string vibrates under tension."
    - "Bark dust hangs over the bench."
  texture_details:
    - "felt badger fur"
    - "scuffed miner helmet"
    - "rough bark rings"
    - "pink string fibers"
    - "tiny brass counter notches"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
