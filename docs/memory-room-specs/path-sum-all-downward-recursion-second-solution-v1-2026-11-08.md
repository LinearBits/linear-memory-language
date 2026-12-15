# Path Sum to K — second solution: start at every node

This published second-solution room keeps the same compact tree and Badger, but removes the ancestor-prefix cabinet. Badger starts a fresh downward countdown at every node; recursive calls follow only child links.

```yaml
room:
  problem: prep-trees-path-sum-to-k
  id: path-sum-all-downward-recursion-second-solution-v1-2026-11-08
  source_room_id: path-sum-k-shared-cabinet-v1-2026-11-08
  source_problem_id: prep-trees-path-sum-to-k
  source_solution_approach_id: all-downward-path-recursion
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/path-sum-all-downward-recursion-second-solution-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(nh) worst O(n²)
    space: O(h) recursion stack
    friction_model: For each of n possible starting nodes, descend its subtree while carrying one remaining-target value; a path can be revisited from several starts.
  palace_wing: The Grand Spiral Stairwells
  setting: spiral-stairwell-downward-start-lanterns
  setting_line: The mahogany tree stairwell remains, but independent start lanterns and countdown ropes replace ancestor-prefix cabinet hooks.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do the two colored lower paths count while neither includes the root 10?
    domain_question: Why must a fresh target countdown begin at each possible start node?
    physical_evidence: The compact tree has root 10; children 5,-3; grandchildren 3,2,11. Lit start lanterns at 5 and -3 carry target 8, and zero tokens hang at endpoints 3 and 11; the root start is unlit.
    reveal: Path Sum to K — recursively count downward paths starting at every node.
  depth_layout:
    foreground: Badger points a rope toward the start-8 lantern at node 5; the target-8 tally has two beads.
    midground: Orange ribbon connects only 5→3 and ends at zero; teal connects only -3→11 and ends at zero; node 2 remains plain.
    background: The plain root 10 links to 5 and -3 without answer ribbons; Quest watches from the spiral stair landing.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'pathSumToK(root,k) = countStartingAt(root,k) + pathSumToK(root.Left,k) + pathSumToK(root.Right,k)'
        visible_proof: A start lantern can be considered at every tree node; the root lantern is unlit while the 5 and -3 starts succeed.
        handoff: Count paths with this starting node, then restart at its children.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'countStartingAt(node,remaining): if node.Val==remaining { count=1 }; next=remaining-node.Val'
        visible_proof: Starting at 5 with remaining 8 leaves 3; child 3 reduces it to zero. Starting at -3 leaves 11; child 11 reduces it to zero.
        handoff: A zero countdown marks one valid downward path ending here.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'count + countStartingAt(node.Left,next) + countStartingAt(node.Right,next)'
        visible_proof: The two colored ribbons follow parent-child links only, and the tally holds exactly two beads.
        handoff: Sum branch results and return two; no cross-branch pair is a path.
  causal_inference:
    visual_paradox: Neither successful path begins at the tree root, yet a recursive walk from the root finds both by restarting at descendants.
    constraint_question: Why is one root-to-leaf countdown insufficient to count every downward path?
    invariant_rule: pathSumToK(node,k) counts paths beginning at node plus all paths beginning in its left and right subtrees. countStartingAt follows only child edges and records an endpoint whenever its remaining target equals the current node value.
    code_mapping: 'countStartingAt(root,k) + pathSumToK(left,k) + pathSumToK(right,k)'
    counterfactual:
      scenario: Run countStartingAt only from root 10.
      consequence: The valid paths 5→3 and -3→11 would both be missed.
  anchor:
    technique: recursive start-at-every-node downward path enumeration
    performer: badger
    action: Badger launches a target-8 countdown from node 5 down its child edge to 3.
    apparatus: six-node stairwell tree, start lanterns, downward ropes, zero endpoint tokens, and two-bead tally
    expression: determined recognition that a path may begin below the root
  witness:
    performer: prof-quest
    reaction: Quest looks from the unlit root lantern to both lit lower starts.
    target_of_gaze: the separate start lanterns at 5 and -3
  data:
    representation: six wooden tree disks, independent start lanterns, two downward ribbons, and a two-bead target tally; tiny attached plates identify the tree and recursion apparatus
    input_sample: 'root=[10,5,-3,3,2,null,11], k=8'
    solution_target: '2 paths: 5→3 and -3→11'
  worked_trace:
    input: 'root=[10,5,-3,3,2,null,11], k=8'
    three_stages:
      - 'Starting at root 10 gives remaining -2 and no matching downward endpoint.'
      - 'Restarting at node 5 gives remaining 3; child 3 reduces it to zero and adds one path.'
      - 'Restarting at node -3 gives remaining 11; child 11 reduces it to zero and adds the second path.'
    expected_result: 'count 2, paths 5→3 and -3→11'
  visible_motion: Only Badger's rope tightens along a parent-to-child edge; no cabinet pouch moves.
  sensory_tells:
    - The two valid start lanterns glow while the root lantern stays dark.
    - Zero endpoint tokens click below nodes 3 and 11.
  event_effects:
    - event: A fresh countdown starts at node -3 and descends to its child 11.
      evidence: '8-(-3)=11 and 11-11=0; the teal ribbon stays on one downward branch.'
      effect: The second tally bead lands without using an ancestor-prefix map.
  trap: null
```

The actual second code solution is `all-downward-path-recursion` in `alternativeApproaches.dp3.ts`. It uses the input tree and recursive call stack without the first solution's ancestor-prefix hash map.
