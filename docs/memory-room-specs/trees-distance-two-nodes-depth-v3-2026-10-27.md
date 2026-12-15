# Find Distance of Two Nodes — a physical invariant in the Trees wing

The learner sees bruno act in stormy treehouse with nine cabins and rescue ladders, infers the problem and method, then reveals the verified Go implementation. One active motion drives the scene, while the full input and target remain in the three interactive cues.

```yaml
room:
  problem: "prep-trees-find-distance-of-two-nodes"
  id: "trees-distance-two-nodes-depth-v3-2026-10-27"
  source_room_id: "prep-trees-find-distance-of-two-nodes"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-distance-two-nodes-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Find one shared fork, then count only two downward paths."
  setting: "stormy treehouse with nine cabins and rescue ladders"
  setting_line: "stormy treehouse with nine cabins and rescue ladders"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How many ladders separate friend P in cabin5 and Q in cabin0?"
    domain_question: "Which shared fork lies on their only tree path?"
    physical_evidence: "To travel between two lower cabins, the route must first climb upward to cabin3."
    reveal: "Find Distance of Two Nodes — Lowest common ancestor"
  depth_layout:
    foreground: "The exact nine-cabin tree separates P at5 from Q at0."
    midground: "Bruno stands at fork cabin3; lit ladder5→3 meets lit ladder3→1."
    background: "A third lit ladder1→0 completes the rescue route; no direct3→0 connection exists."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "lca := findLCA(root, p, q)"
      visible_proof: "P and Q occupy different branches of the nine-cabin tree."
      handoff: "Find the shared fork."
    -
      zone: "midground"
      code_mapping: "if l != nil && r != nil { return root }"
      visible_proof: "Left returns5 and right returns0 at cabin3."
      handoff: "Both targets found below means cabin3 is LCA."
    -
      zone: "background"
      code_mapping: "return depth(lca, p) + depth(lca, q)"
      visible_proof: "One ladder to5 plus two ladders through1 to0."
      handoff: "Return3."
  causal_inference:
    visual_paradox: "To travel between two lower cabins, the route must first climb upward to cabin3."
    constraint_question: "Why is the fork cabin3 unavoidable on the path from5 to0?"
    invariant_rule: "A tree has one path between nodes; their lowest common ancestor is its turn, so total edges equal depths from that ancestor to p and q."
    code_mapping: "lca := findLCA(root, p, q); return depth(lca, p) + depth(lca, q)"
    counterfactual:
      scenario: "What if the decisive ordering or path constraint were ignored?"
      consequence: "If Bruno counted a direct3→0 rope, he would report2 even though the actual tree requires passing through cabin1."
  anchor:
    technique: "Lowest common ancestor"
    performer: "bruno"
    action: "Bruno holds the fork at cabin3 while the only lit route goes 5→3→1→0."
    apparatus: "stormy treehouse with nine cabins and rescue ladders"
    expression: "To travel between two lower cabins, the route must first climb upward to cabin3."
  witness: null
  data:
    representation: "stormy treehouse with nine cabins and rescue ladders"
    input_sample: "tree [3,5,1,6,2,0,8,null,null,7,4]; p=5; q=0"
    worked_trace: "LCA is root3 because p5 and q0 are in opposite branches; depth(3,5)=1 and depth(3,0)=2; sum3."
    solution_target: "distance 3 edges along 5→3→1→0"
  visible_motion: "Bruno holds the fork at cabin3 while the only lit route goes 5→3→1→0."
  sensory_tells:
    - "Rain beads hang from rope ladders."
    - "The taut rescue railing creaks in the storm."
  texture_details:
    - "wet rope fibers"
    - "weathered cabin shingles"
    - "tiny brass ladder rivets"
    - "stitched UNO shirt seam"
    - "water-darkened wood grain"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample state, one active motion, and the causal rule. It remains a local test preview.
