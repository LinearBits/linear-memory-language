# N-ary Tree Lowest Common Ancestor — a physical invariant in the Trees wing

The learner sees ness act in family coatroom with a nine-hook branching rack, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-nary-tree-lowest-common-ancestor"
  id: "trees-nary-lca-depth-v3-2026-10-27"
  source_room_id: "prep-trees-nary-tree-lowest-common-ancestor"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-nary-lca-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Each child branch reports at most one target hit upward."
  setting: "family coatroom with a nine-hook branching rack"
  setting_line: "family coatroom with a nine-hook branching rack"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Where do the blue ribbon from5 and pink ribbon from9 first meet?"
    domain_question: "How does a node with more than two children detect the nearest common ancestor?"
    physical_evidence: "Two separated family ribbons meet at hook2 even though the topmost hook1 also belongs to both paths."
    reveal: "N-ary Tree Lowest Common Ancestor — Multi-child ancestor search"
  depth_layout:
    foreground: "The coat rack fans from1 into three children2,3,4, with further branches5,6,7,8,9."
    midground: "Blue thread from5 and pink thread from9 through6 converge at hook2."
    background: "Ness ties the two threads at2; nothing needs to rise to root1."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "if root == nil { return nil }; if root == a || root == b { return root }"
      visible_proof: "Tree 1→(2,3,4), 2→(5,6,7), 4→8, 6→9; targets5 and9; answer2."
      handoff: "Three-child branches make this an n-ary tree."
    -
      zone: "midground"
      code_mapping: "for _, child := range root.Children { lca := findLowestCommonAncestor(child, a, b); if lca != nil { count++; found = lca } }"
      visible_proof: "The branch through5 and the branch through6→9 each return a hit to2."
      handoff: "Count hits from distinct children, not total descendants."
    -
      zone: "background"
      code_mapping: "if count >= 2 { return root }; return found"
      visible_proof: "Hook2 has two hits and returns itself upward as the answer."
      handoff: "One hit is merely passed up; two hits establish this node as LCA."
  causal_inference:
    visual_paradox: "Two separated family ribbons meet at hook2 even though the topmost hook1 also belongs to both paths."
    constraint_question: "Why is hook2 the lowest shared point and not hook1?"
    invariant_rule: "Each child reports a target or ancestor; the first node receiving hits from two different child branches is their lowest common ancestor."
    code_mapping: "for _, child := range root.Children { lca := findLowestCommonAncestor(child, a, b); if lca != nil { count++; found = lca } }; if count >= 2 { return root }"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Ness always chose the top hook1, she would miss the nearer common ancestor2."
  anchor:
    technique: "Multi-child ancestor search"
    performer: "ness"
    action: "Ness ties the blue and pink threads at hook2."
    apparatus: "family coatroom with a nine-hook branching rack"
    expression: "Two separated family ribbons meet at hook2 even though the topmost hook1 also belongs to both paths."
  witness: null
  data:
    representation: "family coatroom with a nine-hook branching rack"
    input_sample: "n-ary tree 1→(2,3,4), 2→(5,6,7), 4→8, 6→9; a=5, b=9"
    worked_trace: "Hook5 reports5; hook9 reports9 through6; hook2 receives two child hits and becomes LCA; root1 receives only node2."
    solution_target: "node2"
  visible_motion: "Ness ties the blue and pink threads at hook2."
  sensory_tells:
    - "Felt coat fibers float in warm light."
    - "The hook bell gives a small brass tremor."
  texture_details:
    - "coat felt nap"
    - "scuffed hook edges"
    - "frayed blue thread"
    - "frayed pink thread"
    - "worn wooden rack joints"
  event_effects: []
  trap: "Destiny peeks from the boarded side door beside a blue thread that wrongly continues past target hook5; the target-node base case returns hook5 before search can climb to root1."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
