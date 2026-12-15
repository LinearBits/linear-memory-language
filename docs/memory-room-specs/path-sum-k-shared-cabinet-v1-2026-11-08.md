# Path Sum to K — stairwell with a shared cabinet alcove

This published room hosts the tree in the Grand Spiral Stairwells. The familiar Two Sum brass key cabinet and magnifying lens sit in a side alcove, where keys mean **ancestor prefix sums on the current root-to-node path**. Badger visits the tree; Quest quietly witnesses. Only the two colored lower ribbons are answers: `5→3` and `-3→11`.

```yaml
room:
  problem: prep-trees-path-sum-to-k
  id: path-sum-k-shared-cabinet-v1-2026-11-08
  source_room_id: prep-trees-path-sum-to-k
  source_problem_id: prep-trees-path-sum-to-k
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/path-sum-k-shared-cabinet-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: One depth-first visit per node; each branch adds a prefix pouch and takes it down when returning to its parent.
  palace_wing: The Grand Spiral Stairwells
  setting: spiral-stairwell-with-shared-key-cabinet-alcove
  setting_line: A mahogany spiral stairwell holds the tree; an arched side alcove borrows Two Sum's brass cabinet, warm light, and magnifying lens.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do exactly two colored lower ribbons count while the root links remain bare wood?
    domain_question: Which earlier ancestor prefix does Badger need at the current node, and which old branch pouch must be removed?
    physical_evidence: Target 8 has two beads; ribbons cover only 5→3 and -3→11. Active hooks hold 0,10,7 while Badger holds current prefix 18; a removed 15 pouch hangs from his belt instead of the cabinet.
    reveal: Path Sum to K — count ancestor prefix matches during DFS and undo each branch's prefix on backtrack.
  depth_layout:
    foreground: The cabinet alcove holds active ancestor-prefix pouches 0, 10, and 7; its target-8 tally has exactly two beads, and Quest watches through a magnifier.
    midground: Badger holds current prefix 18 at node 11, with the removed prefix-15 pouch clipped to his belt.
    background: The stairwell tree reads root 10, children 5 and -3, children 3 and 2 under 5, and child 11 under -3; orange connects only 5→3 and teal only -3→11.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'pathSumToK(root, 8): prefixCounts.put(0, 1); visit(root, 0)'
        visible_proof: The empty-prefix 0 pouch is already on its hook; the target medallion reads 8.
        handoff: Seed the virtual ancestor before entering the tree.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'visit(node, parentSum): sum = parentSum + node.val; answer += prefixCounts.getOrDefault(sum - 8, 0); prefixCounts.merge(sum, 1, Integer::sum)'
        visible_proof: At node 11, current prefix 18 seeks ancestor prefix 10; the earlier left visit at node 3 used the same 18 and 10 relation.
        handoff: Count matching ancestors before filing the current prefix for children.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'visit(left); visit(right); then decrement prefixCounts.get(sum) or merge(sum, -1) on return'
        visible_proof: Prefix 15 from the completed left branch is off the cabinet and on Badger's belt; active right-branch prefixes are 0,10,7.
        handoff: Remove branch-only ancestors before visiting a sibling; return two valid downward paths.
  causal_inference:
    visual_paradox: Both answer ribbons start below the root, and the current prefix 18 matches hook 10 even though a prior left-branch prefix 15 has been removed.
    constraint_question: Why can the same ancestor-prefix 10 reveal two downward paths, but a left-branch prefix must not remain for the right branch?
    invariant_rule: The cabinet contains prefix frequencies only for ancestors on the current root-to-node path. A match at currentSum-k identifies a downward subpath ending here; decrement the current branch prefix when DFS returns.
    code_mapping: 'put(0,1); visit(node); getOrDefault(current-k,0); merge(current,1); visit(children); get/merge(current,-1) when backtracking'
    counterfactual:
      scenario: What if Badger left the prefix-15 pouch on a hook while exploring the right branch?
      consequence: A later node could pair with an ancestor from the wrong branch and count a path that is not downward and connected.
  anchor:
    technique: DFS with an ancestor-prefix frequency map
    performer: badger
    action: Badger holds current prefix 18 toward the active 10 hook after taking the old 15 pouch off the cabinet.
    apparatus: spiral-stairwell tree, shared brass ancestor-prefix cabinet, removable branch pouches, and two-bead target tally
    expression: delighted recognition that the right branch yields the second valid path
  witness:
    performer: prof-quest
    reaction: Quest looks up through his magnifier as the second tally bead clicks into place.
    target_of_gaze: the active prefix-10 hook and two-bead tally
  data:
    representation: six-node downward tree, active ancestor-prefix pouches, two colored path ribbons, and target tally; tiny attached plates identify the tree and prefix map
    input_sample: 'root=[10,5,-3,3,2,null,11], k=8'
    solution_target: '2 paths: 5→3 and -3→11'
  visible_motion: One taut cord runs from the active prefix-10 pouch to Badger's held prefix-18 pouch.
  sensory_tells:
    - The removed 15 pouch swings lightly from Badger's belt, away from the active hooks.
    - The second brass tally bead has just settled below the target 8.
  event_effects:
    - event: At right node 11, current prefix 18 checks ancestor prefix 10 after the left-branch 15 was removed.
      evidence: '18-8=10; active hooks are 0,10,7; the 15 pouch is on the belt.'
      effect: The -3→11 ribbon completes the second valid path without a cross-branch false count.
  difficulty_rug: Two dark border stripes mark Medium.
  trap: null
```

The supplied code analysis reports hash lookup, O(n) space, recursive `TreeNode.pathSumToK()` / `TreeNode.visit()`, `.put()`, `visit()`, `.getOrDefault()`, `.merge()`, `.get()`, and a hash map. The screenshot does not give a measured time bound; the O(n) time above is the intended one-visit DFS behavior. This room is published in the learner gallery.
