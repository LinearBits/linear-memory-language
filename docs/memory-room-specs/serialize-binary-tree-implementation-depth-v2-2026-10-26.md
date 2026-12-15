# Serialize and Deserialize Binary Tree — one shared reader

Three growing echoes of canonical Badger carry the published
five-node tree across a ribbon of eleven preorder tokens. The six
explicit nulls preserve the shape, and one reader index rebuilds
both subtrees without rewinding.

```yaml
room:
  problem: prep-trees-serialize-and-deserialize-binary-tree
  id: serialize-binary-tree-implementation-depth-v2
  source_room_id: prep-trees-serialize-and-deserialize-binary-tree
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/serialize-binary-tree-everyday-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n)
  setting: grand-spiral-stairwells
  setting_line: >
    A family-tree restoration workshop fills the Grand Spiral Stairwells.
    An old branching genealogy stands on one landing, a blank matching
    board on another, and a narrow conveyor carries carved ancestor
    tokens and solid cork plugs for missing children between them.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Badger traces the original family tree
      from ancestor to left branch to right branch. Carved value tokens
      and cork plugs for every absent child leave on one flat ribbon;
      the exact reference order stays in the implementation trace.
    midground: >
      A taller, wider Badger holds one reader cursor over the ribbon
      just after the left branch has ended in two cork plugs. The
      plugs make that branch's boundary tactile, so the next token
      must begin the right branch rather than another child at left.
    background: >
      Full-size Badger fits the last newly carved branch onto the
      rebuilt family tree. Every fork and empty child socket mirrors
      the original tree, but none of its pieces were borrowed from it.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          if node == nil { sb.WriteString("null,"); return };
          sb.WriteString(strconv.Itoa(node.Val)+",");
          dfs(node.Left); dfs(node.Right)
        visible_proof: >
          Five numbered tokens and six null caps appear in the
          exact preorder that the original tree requires.
        handoff: >
          Write the current node first, and record every missing
          child before visiting the next sibling.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          tokens := strings.Split(data,","); idx := 0;
          if tokens[idx] == "null" { idx++; return nil }
        visible_proof: >
          One brass arrow sits above the next unread tile and
          never returns to an earlier tile after a subtree finishes.
        handoff: >
          Keep idx shared by all recursive calls; consuming a
          null advances it just as consuming a value does.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          val,_ := strconv.Atoi(tokens[idx]); idx++;
          return &TreeNode{Val:val,Left:dfs(),Right:dfs()}
        visible_proof: >
          The right board has newly carved nodes 1,2,3,4,5
          in exactly the left board's topology.
        handoff: >
          Allocate the current node, then decode left and right
          in order using the same advancing cursor.
  causal_inference:
    visual_paradox: >
      A flat procession of carved ancestors and blank cork plugs
      reconstructs an entire branching family tree in another room.
    constraint_question: >
      How can Badger know where each subtree ends, and why must
      all decoder calls share one reader position?
    invariant_rule: >
      Each preorder token starts exactly one subtree: a value
      begins a node followed by left and right subtrees, while
      null ends that branch. The shared index always points at
      the first unread token after a subtree returns.
    code_mapping: >
      if node == nil { sb.WriteString("null,"); return };
      write(node.Val); dfs(node.Left); dfs(node.Right);
      if tokens[idx] == "null" { idx++; return nil };
      val := tokens[idx]; idx++;
      return &TreeNode{Val:val,Left:dfs(),Right:dfs()}
    counterfactual:
      scenario: What if Badger passed the decoder index by value?
      consequence: >
        The right-child call would reread tokens consumed by the
        left subtree; for 1,2,null,null,3,null,null, the root
        could return two children labeled 2 instead of 2 and 3.
  anchor:
    technique: preorder DFS with explicit nulls and one shared decoder cursor
    performer: badger
    action: fit the last newly carved branch into the rebuilt family tree
    apparatus: two distinct five-node tree boards, eleven tiles, reader cursor
    expression: relieved recognition that the second tree kept every branch
  witness: null
  data:
    representation: two separate five-node wooden trees and an eleven-tile ribbon
    input_sample: '[1,2,3,null,null,4,5]'
    solution_target: '1,2,null,null,3,4,null,null,5,null,null → 5 / 5 nodes restored'
  visible_motion: full-size Badger seats only the last carved branch in the rebuilt tree
  sensory_tells:
    - cork plugs leave shallow compression marks in empty child sockets
    - fine cedar shavings cling to the newly fitted branch
  event_effects:
    - event: serializer encounters the missing children of node 2
      evidence: node 2 is a leaf in the published example
      effect: two consecutive null tokens close that subtree before token 3
    - event: decoder finishes all eleven tokens
      evidence: preorder provides five values and six null markers
      effect: the reconstructed tree has the same five nodes and shape
  trap: null
```

The two boards show separate objects. The ribbon carries structure
because null is a real token, not an omitted space.
