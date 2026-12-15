# Vertical Order Traversal of a Binary Tree — a physical invariant in the Trees wing

The learner watches ness act in lantern-sorting atelier with five column buckets, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-vertical-order-traversal-of-a-binary-tree
  id: trees-vertical-tie-sort-depth-v3-2026-10-27
  source_room_id: prep-trees-vertical-order-traversal-of-a-binary-tree
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-vertical-tie-sort-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n log n)
    space: O(n) buckets
    friction_model: Assign each node a row and column; read columns left to right, sort within each by row then numeric value.
  setting: lantern-sorting atelier with five column buckets
  setting_line: lantern-sorting atelier with five column buckets
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What breaks a tie when two lanterns land in the same column and row?
    domain_question: What breaks a tie when two lanterns land in the same column and row?
    physical_evidence: At the same row and column, BFS encounters6 before5, but the required output orders5 before6 by value.
    reveal: Vertical Order Traversal of a Binary Tree — Column-row-value sorting
  depth_layout:
    foreground: Root1→(2,3); 2→(4,6); 3→(5,7).
    midground: Ness puts token5 before6 in the shared center-column bucket.
    background: At the same row and column, BFS encounters6 before5, but the required output orders5 before6 by value.
  code_stages:
    - zone: foreground
      code_mapping: walk(root, 0, 0)
      visible_proof: tree [1,2,3,4,6,5,7] → [[4],[2],[1,5,6],[3],[7]]. Root1→(2,3); 2→(4,6); 3→(5,7).
      handoff: Node6 is at (row2,col0) from2.right; node5 is also (row2,col0) from3.left, so center bucket becomes1,5,6.
    - zone: midground
      code_mapping: walk(node.Left, row+1, col-1); walk(node.Right, row+1, col+1); cols[col] = append(cols[col], Pair{row, node.Val})
      visible_proof: Left child shifts column-1, right child shifts+1; 6 and5 both reach row2,col0.
      handoff: Assign each node a row and column; read columns left to right, sort within each by row then numeric value.
    - zone: background
      code_mapping: sort.Slice(cols[c], func(i,j int) bool { if cols[c][i].Row != cols[c][j].Row { return cols[c][i].Row < cols[c][j].Row }; return cols[c][i].Val < cols[c][j].Val })
      visible_proof: Five buckets read[4],[2],[1,5,6],[3],[7]; center sorts5 before6.
      handoff: Node6 is at (row2,col0) from2.right; node5 is also (row2,col0) from3.left, so center bucket becomes1,5,6.
  causal_inference:
    visual_paradox: At the same row and column, BFS encounters6 before5, but the required output orders5 before6 by value.
    constraint_question: What breaks a tie when two lanterns land in the same column and row?
    invariant_rule: Assign each node a row and column; read columns left to right, sort within each by row then numeric value.
    code_mapping: walk(node.Left, row+1, col-1); walk(node.Right, row+1, col+1); cols[col] = append(cols[col], Pair{row, node.Val}); sort.Slice(cols[c], func(i,j int) bool { if cols[c][i].Row != cols[c][j].Row { return cols[c][i].Row < cols[c][j].Row }; return cols[c][i].Val < cols[c][j].Val })
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Keeping BFS arrival order would put6 before5 and violate the same-position value tie.
  anchor:
    technique: Column-row-value sorting
    performer: ness
    action: Ness puts token5 before6 in the shared center-column bucket.
    apparatus: lantern-sorting atelier with five column buckets
    expression: At the same row and column, BFS encounters6 before5, but the required output orders5 before6 by value.
  witness: null
  data:
    representation: lantern-sorting atelier with five column buckets
    input_sample: tree [1,2,3,4,6,5,7]
    worked_trace: Node6 is at (row2,col0) from2.right; node5 is also (row2,col0) from3.left, so center bucket becomes1,5,6.
    solution_target: "[[4],[2],[1,5,6],[3],[7]]"
  visible_motion: Ness puts token5 before6 in the shared center-column bucket.
  sensory_tells:
    - Two wooden tokens click as Ness changes their order.
    - The center lantern glass rings softly above the bucket.
  texture_details:
    - brass hook patina
    - glass glow specks
    - paper tag fibers
    - wool coat seam
    - scuffed bucket wood
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
