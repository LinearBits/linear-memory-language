# Lowest Common Ancestor of a Binary Tree — return cords

This main room keeps the nine-disk tree in the Grand Spiral Stairwells. Bruno is a Black man with deep brown skin, a bald head, beard, broad frame, and black UNO tee. The brass plaque names the return cords; the lower-right brief reads “recursive return.”

```yaml
room:
  problem: prep-trees-lowest-common-ancestor-of-a-binary-tree
  id: binary-lca-two-reports-meet
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: web/public/assets/scene-book/binary-lca-two-reports-meet.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(h)
    friction_model: Each disk reports upward once; only the active branch fills the call stack.
  palace_wing: The Grand Spiral Stairwells
  setting: mahogany-nine-disk-tree-hall
  setting_line: The branching mahogany stair hall holds a nine-disk tree on one cedar stand.
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: Bruno pinches the blue and rose cords at disk 5.
    midground: Disk 6 sends blue through the left child of 5; disk 4 sends rose through disk 2 on the right.
    background: Root 3 and the remaining disks show why 5 is lower than any other shared ancestor.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'if root == nil || root == p || root == q { return root }'
        visible_proof: Targets 6 and 4 each send their own identity upward.
        handoff: A child returns nil or a target report.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'left := lowestCommonAncestor(root.Left, p, q); right := lowestCommonAncestor(root.Right, p, q)'
        visible_proof: Blue and rose cords reach opposite child branches of disk 5.
        handoff: Compare the two child reports at their parent.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if left != nil && right != nil { return root }; if left != nil { return left }; return right'
        visible_proof: The two reports meet at 5; root 3 receives only the completed report 5.
        handoff: Return the lowest two-sided meeting disk.
  causal_inference:
    visual_paradox: Root 3 covers both targets, yet the two reports stop together at the lower disk 5.
    constraint_question: Which disk first receives one target report from each child branch?
    invariant_rule: A node receiving two non-nil child results is the lowest common ancestor; a single result passes upward unchanged.
    code_mapping: 'if left != nil && right != nil { return root }; if left != nil { return left }; return right'
    counterfactual:
      scenario: Choose root 3 merely because it also covers both targets.
      consequence: The lower valid meeting at 5 is missed.
  anchor:
    technique: two-sided recursive return
    performer: bruno
    action: Bruno pinches the two report cords together at disk 5.
    apparatus: nine-disk tree stand and two return cords
  witness: null
  data:
    representation: Nine numbered wooden disks and two colored return cords; attached return-cords plaque and lower-right method brief.
    input_sample: 'tree=[3,5,1,6,2,0,8,null,null,7,4], p=6, q=4'
    solution_target: 'lowest common ancestor 5'
  visible_motion: Bruno makes one pinching motion where both taut cords reach disk 5.
  sensory_tells:
    - The blue and rose wool cords bow under tension at the fork.
    - Fine warm dust glows in the brass stair lantern light.
  event_effects: []
  trap: null
```

The other two primary plates, `binary-lca-target-reports.webp` and `binary-lca-ancestor-target.webp`, show the target base case and the ancestor-as-target boundary. They share the same labeled apparatus and method brief in the room display.
