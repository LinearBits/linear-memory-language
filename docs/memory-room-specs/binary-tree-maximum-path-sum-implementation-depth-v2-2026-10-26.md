# Binary Tree Maximum Path Sum — score both, return one

Three graduated echoes of canonical Badger work through the published
five-node sample on successive landings of the Grand Spiral Stairwells.
The golden 15–20–7 path scores 42; a distinct blue gain of 35 travels
from node 20 toward its parent because recursion can return one side.

```yaml
room:
  problem: prep-trees-binary-tree-maximum-path-sum
  id: binary-tree-maximum-path-sum-implementation-depth-v2
  source_room_id: prep-trees-binary-tree-maximum-path-sum
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/binary-tree-maximum-path-sum-everyday-v4-rug-2026-10-29.png'
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(h)
  setting: grand-spiral-stairwells
  setting_line: >
    A family's branching stairwell has five rooms joined by narrow handrails.
    Each room holds a weighted parcel; an icy parcel at the upper root costs
    effort while the warm parcels below are gains. A gold route can join two
    child corridors through one landing, but the route sent to a parent must
    follow only one corridor.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest Badger tends two child-gain spools beneath the published
      five-room tree. The root parcel is cold and costly; the two parcels
      below the stronger child are warm. Spools are bookkeeping props, not
      extra tree rooms; exact weights remain in the trace.
    midground: >
      A taller Badger has set an unprofitable child cord aside at a hinged
      brass gate: a parent may ignore negative gain. The gate states a general
      rule and does not falsely discard either profitable branch under the
      central landing.
    background: >
      Full-size Badger grips the gold route where both profitable lower
      corridors meet. It marks the best complete walk through that landing. A
      separate blue one-branch cord leads toward the cold parent, visibly
      narrower than the two-branch gold path; a small answer weight rests
      beside the route without a word plaque.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          res := -1 << 31; if node == nil { return 0 };
          left := dfs(node.Left); right := dfs(node.Right)
        visible_proof: >
          The actual five parcels retain the published tree shape while the
          gain spools wait for the child returns.
        handoff: >
          Walk bottom-up, use zero for nil, and initialize the
          answer low enough for an all-negative tree.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if left < 0 { left = 0 };
          if right < 0 { right = 0 }
        visible_proof: >
          A hinged gate pushes aside only an unprofitable child gain; both
          profitable arms remain available at the central landing.
        handoff: >
          Discard negative child contributions before forming
          a candidate path or returning an extendable gain.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          res = max(res,node.Val+left+right);
          return node.Val+max(left,right)
        visible_proof: >
          Gold joins both lower arms for the complete best path, while blue
          permits only one arm to continue toward the parent.
        handoff: >
          Update the global answer with a two-sided path at
          every node; return only one side to the caller.
  causal_inference:
    visual_paradox: >
      The gold path can turn through a landing and include both child
      corridors, yet the cord going to its parent uses only one. The branching
      house forces the difference between the best complete path and the
      extendable gain.
    constraint_question: >
      Why can Badger count both child branches for the best path
      but send only one branch upward to the parent?
    invariant_rule: >
      A path may bend once through a node to score
      node.val + max(0,left) + max(0,right). A parent can
      extend only a nonbranching path, so the DFS return is
      node.val + max(max(0,left),max(0,right)).
    code_mapping: >
      left := dfs(node.Left); right := dfs(node.Right);
      if left < 0 { left = 0 }; if right < 0 { right = 0 };
      res = max(res,node.Val+left+right);
      return node.Val+max(left,right)
    counterfactual:
      scenario: What if node 20 returned both child gains to -10?
      consequence: >
        The parent would treat a branched 15–20–7 path as one
        extendable arm, allowing a path to fork twice; the
        recursive gain would no longer represent one simple path.
  anchor:
    technique: postorder DFS with a global two-sided score and one-sided return
    performer: badger
    action: >
      grip the gold two-branch path at the central landing
    apparatus: >
      five-room branching stairwell, weighted parcels, gain spools, brass
      floor gate
    expression: focused realization that scoring and returning differ
  witness: null
  data:
    representation: >
      five weighted rooms on one branching stairwell; exact values remain in
      the trace
    input_sample: '[-10,9,20,null,null,15,7]'
    solution_target: 'max path sum 42 via 15–20–7'
  visible_motion: >
    full-size Badger draws only the joined gold cord taut; the blue return
    cord and earlier echoes remain still
  sensory_tells:
    - >
        Frayed fibers and a frozen vibration line show strain at the joined gold
        cord.
    - >
        Frost rime on the costly root parcel contrasts with warm condensation at
        the profitable landing.
  event_effects:
    - event: postorder reaches node 20 after leaves 15 and 7
      evidence: both children contribute positive gains in the published tree
      effect: the two-sided candidate there becomes 15 + 20 + 7 = 42
    - event: node 20 returns to its parent
      evidence: its larger child gain is 15 rather than 7
      effect: the one-sided return is 20 + 15 = 35
  trap: null
```

Gold encodes a complete candidate path. Blue encodes a recursive
return gain; its rope is not part of the 42 path.
