# N-ary Tree Distance of Two Nodes — a physical invariant in the Trees wing

The learner watches bruno act in toy railway map room with eight numbered stations, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-distance-of-two-nodes
  id: trees-nary-distance-depth-v3-2026-10-27
  source_room_id: prep-trees-nary-tree-distance-of-two-nodes
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/trees-nary-distance-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n) queue and recursion
    friction_model: Find the lowest common ancestor, then add its level distances to the two target nodes.
  setting: toy railway map room with eight numbered stations
  setting_line: toy railway map room with eight numbered stations
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where do the two target routes join, and how many links lie on each side?
    domain_question: Where do the two target routes join, and how many links lie on each side?
    physical_evidence: Stations6 and8 lie on separate branches, so their only route rises to1 before descending.
    reveal: N-ary Tree Distance of Two Nodes — LCA plus two downward distances
  depth_layout:
    foreground: Off-route stations3 and5 remain visible.
    midground: Bruno presses a red route string along the rail from6 toward8.
    background: Stations6 and8 lie on separate branches, so their only route rises to1 before descending.
  code_stages:
    - zone: foreground
      code_mapping: lca := findLowestCommonAncestor(root, a, b)
      visible_proof: tree 1→(2,3,4); 2→(5,6); 4→7; 7→8, a6, b8 → 5 edges. Off-route stations3 and5 remain visible.
      handoff: LCA is1; levelDistance(1,6)=2 and levelDistance(1,8)=3, totaling5.
    - zone: midground
      code_mapping: if hits >= 2 { return node }
      visible_proof: Routes from6 and8 first meet at station1.
      handoff: Find the lowest common ancestor, then add its level distances to the two target nodes.
    - zone: background
      code_mapping: return levelDistance(lca, a) + levelDistance(lca, b)
      visible_proof: From1 to6 is2 links; from1 to8 is3; total5.
      handoff: LCA is1; levelDistance(1,6)=2 and levelDistance(1,8)=3, totaling5.
  causal_inference:
    visual_paradox: Stations6 and8 lie on separate branches, so their only route rises to1 before descending.
    constraint_question: Where do the two target routes join, and how many links lie on each side?
    invariant_rule: Find the lowest common ancestor, then add its level distances to the two target nodes.
    code_mapping: if hits >= 2 { return node }; return levelDistance(lca, a) + levelDistance(lca, b)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting only downward from the root to one target omits the other branch.
  anchor:
    technique: LCA plus two downward distances
    performer: bruno
    action: Bruno presses a red route string along the rail from6 toward8.
    apparatus: toy railway map room with eight numbered stations
    expression: Stations6 and8 lie on separate branches, so their only route rises to1 before descending.
  witness: null
  data:
    representation: toy railway map room with eight numbered stations
    input_sample: tree 1→(2,3,4); 2→(5,6); 4→7; 7→8, a6, b8
    worked_trace: LCA is1; levelDistance(1,6)=2 and levelDistance(1,8)=3, totaling5.
    solution_target: 5 edges
  visible_motion: Bruno presses a red route string along the rail from6 toward8.
  sensory_tells:
    - The route thread drags across brass rail ties.
    - A station tile knocks softly at fork1.
  texture_details:
    - miniature gravel
    - brass rail joints
    - creased paper map
    - frayed red thread
    - scuffed station tiles
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
