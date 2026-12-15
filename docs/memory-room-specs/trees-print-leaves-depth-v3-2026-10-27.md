# Print Leaves — a physical invariant in the Trees wing

The learner watches ness act in greenhouse with a seven-pot branching rack, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-print-leaves
  id: trees-print-leaves-depth-v3-2026-10-27
  source_room_id: prep-trees-print-leaves
  grammar: v3.1
  asset_version: "v6"
  reviewed_preview_asset: /assets/memory-scene-previews/trees-print-leaves-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(h) recursion
    friction_model: A node is a leaf exactly when both left and right child pointers are nil; traverse left before right to preserve output order.
  setting: greenhouse with a seven-pot branching rack
  setting_line: greenhouse with a seven-pot branching rack
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What makes a numbered pot a leaf regardless of how low it hangs?
    domain_question: What makes a numbered pot a leaf regardless of how low it hangs?
    physical_evidence: Pot4 is lower than pots5 and6 but is not a leaf because it still supports pot7.
    reveal: Print Leaves — Left-to-right leaf test
  depth_layout:
    foreground: Root1→(2,3); 2→left4; 4→right7; 3→(5,6).
    midground: Ness picks terminal pot7 while5 and6 wait as other branch tips.
    background: Pot4 is lower than pots5 and6 but is not a leaf because it still supports pot7.
  code_stages:
    - zone: foreground
      code_mapping: if root == nil { return }
      visible_proof: tree [1,2,3,4,null,5,6,null,7] → [7,5,6]. Root1→(2,3); 2→left4; 4→right7; 3→(5,6).
      handoff: DFS visits 1,2,4,7 and emits7; then visits3 and emits5,6.
    - zone: midground
      code_mapping: if node.Left == nil && node.Right == nil { out = append(out, node.Val); return }
      visible_proof: Pot4 still holds7, so only7,5,6 are tips.
      handoff: A node is a leaf exactly when both left and right child pointers are nil; traverse left before right to preserve output order.
    - zone: background
      code_mapping: dfs(node.Left); dfs(node.Right)
      visible_proof: The picking slip records7,5,6 in DFS order.
      handoff: DFS visits 1,2,4,7 and emits7; then visits3 and emits5,6.
  causal_inference:
    visual_paradox: Pot4 is lower than pots5 and6 but is not a leaf because it still supports pot7.
    constraint_question: What makes a numbered pot a leaf regardless of how low it hangs?
    invariant_rule: A node is a leaf exactly when both left and right child pointers are nil; traverse left before right to preserve output order.
    code_mapping: if node.Left == nil && node.Right == nil { out = append(out, node.Val); return }; dfs(node.Left); dfs(node.Right)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Treating the lowest visible row as all leaves would miss5 and6 or wrongly include4.
  anchor:
    technique: Left-to-right leaf test
    performer: ness
    action: Ness picks terminal pot7 while5 and6 wait as other branch tips.
    apparatus: greenhouse with a seven-pot branching rack
    expression: Pot4 is lower than pots5 and6 but is not a leaf because it still supports pot7.
  witness:
    performer: "badger"
    reaction: "Badger follows the right branch to leaf pots 5 and 6 as Ness tends leaf 7."
    target_of_gaze: "the 7, 5, 6 output paper"
  data:
    representation: greenhouse with a seven-pot branching rack
    input_sample: tree [1,2,3,4,null,5,6,null,7]
    worked_trace: DFS visits 1,2,4,7 and emits7; then visits3 and emits5,6.
    solution_target: "[7,5,6]"
  visible_motion: Ness picks terminal pot7 while5 and6 wait as other branch tips.
  sensory_tells:
    - Terracotta taps softly as Ness lifts pot7.
    - Damp leaves rustle at the three tips.
  texture_details:
    - fine clay cracks
    - damp soil crumbs
    - leaf veins
    - weathered rack wood
    - black detective jacket cuff fibers
  event_effects: []
  trap: Destiny peeks from the boarded side door beside a small unused pruner; once terminal pot7 is recorded, the leaf return prevents a pointless descent past its empty child branches.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
