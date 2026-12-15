# Lowest Common Ancestor of a Binary Tree — parent-map second solution

This second-solution room uses a different working structure from the recursive return room: an explicit stack, parent map, and ancestor set. Bruno keeps his Black identity and black UNO tee. The ledger plaque reads “parent map”; the lower-right brief reads “parent map climb.”

```yaml
room:
  problem: prep-trees-lowest-common-ancestor-of-a-binary-tree
  id: binary-lca-parent-ledger-second-solution
  source_room_id: binary-lca-two-reports-meet
  source_solution_approach_id: iterative-parent-map
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: web/public/assets/scene-book/binary-lca-parent-ledger-second-solution.webp
  publication_state: published
  complexity:
    time: O(n)
    space: O(n)
    friction_model: A stack visits nodes, a parent ledger stores links, and an ancestor set holds p's chain.
  palace_wing: The Grand Spiral Stairwells
  setting: mahogany-tree-hall-with-parent-ledger
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: A cedar tray stacks the ancestors 6, 5, and 3 from p upward.
    midground: Bruno lifts q's rose cord from 2 toward the blue-marked disk 5.
    background: The same nine-disk tree and brass parent ledger remain visible.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'parent := map[*TreeNode]*TreeNode{root: nil}; stack := []*TreeNode{root}'
        visible_proof: Every tree disk has a row pointing to its parent in the ledger.
        handoff: Store links for both targets before climbing.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for p != nil { ancestors[p] = true; p = parent[p] }'
        visible_proof: Blue markers on 6, 5, and 3 form p's ancestor chain.
        handoff: Climb q through the stored parent links.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'for !ancestors[q] { q = parent[q] }; return q'
        visible_proof: Rose reaches the first blue-marked disk at 5.
        handoff: Return the first shared ancestor.
  causal_inference:
    visual_paradox: The targets meet at disk 5 without a recursive report rising from either child branch.
    constraint_question: Which stored link lets q climb to p's marked ancestor?
    invariant_rule: Once the parent map is complete, mark every ancestor of p and climb q until it reaches a mark.
    code_mapping: 'ancestors[p] = true; p = parent[p]; for !ancestors[q] { q = parent[q] }; return q'
    counterfactual:
      scenario: Climb q before its parent links are recorded.
      consequence: The climb can stop at an unknown parent before reaching 5.
  anchor:
    technique: iterative parent map and ancestor set
    performer: bruno
    action: Bruno lifts the rose climber from disk 2 to the first blue-marked ancestor at 5.
    apparatus: brass parent ledger, explicit stack tray, and blue ancestor marks
  witness: null
  data:
    representation: Nine-disk tree, eight parent-link rows, a blue ancestor tray, and a rose climber; attached parent-map plaque and lower-right method brief.
    input_sample: 'tree=[3,5,1,6,2,0,8,null,null,7,4], p=6, q=4'
    solution_target: 'lowest common ancestor 5'
  worked_trace:
    input: 'tree=[3,5,1,6,2,0,8,null,null,7,4], p=6, q=4'
    three_stages:
      - The stack discovers all nine disks and records each non-root parent in the ledger.
      - Marking p and its parents colors 6, 5, and 3 blue.
      - Climbing q follows 4 to 2 to 5, where the first blue mark returns 5.
  visible_motion: Only Bruno's hand lifts the rose climber one parent link from 2 toward 5.
  sensory_tells:
    - The rose wool cord draws taut beside the blue ancestor mark.
    - Brass parent tags tilt on their cedar hooks after the ledger is filled.
  event_effects: []
  trap: null
```
