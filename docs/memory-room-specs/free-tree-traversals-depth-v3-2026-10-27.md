# Tree traversals — a physical invariant in the grand spiral stairwell

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for tree-traversals.

```yaml
room:
  problem: tree-traversals
  id: free-tree-traversals-depth-v3-2026-10-27
  source_room_id: tree-traversals
  source_problem_id: tree-traversals
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/free-tree-traversals-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(h)
    friction_model: Badger visits all n landings once; the return route holds at most tree height h.
  setting: grand-spiral-stairwell
  setting_line: the grand spiral stairwell with seven numbered tree landings and a visit-ticket rail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which visit order makes the root ticket appear before both branches?
    domain_question: When must a node be recorded relative to its children?
    physical_evidence: The visit tickets show the root before its descendants even though the stairwell has no straight corridor.
    reveal: Tree traversals — Recursive preorder traversal
  depth_layout:
    foreground: The highest landing branches to two smaller landings; an empty stairwell yields no tickets.
    midground: Badger descends the left branch and returns before taking the right branch.
    background: The ticket rail records 4,2,1,3,6,5,7.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if node == nil { return }; result = append(result, node.Val)
        visible_proof: The highest landing branches to two smaller landings; an empty stairwell yields no tickets.
        handoff: The sample tree is [4,2,6,1,3,5,7].
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: walk(node.Left); walk(node.Right)
        visible_proof: Badger descends the left branch and returns before taking the right branch.
        handoff: Preorder visits node, left subtree, then right subtree.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return result
        visible_proof: The ticket rail records 4,2,1,3,6,5,7.
        handoff: Inorder moves the append between calls; postorder moves it after both calls; level order uses a queue.
  causal_inference:
    visual_paradox: The visit tickets show the root before its descendants even though the stairwell has no straight corridor.
    constraint_question: When does Badger ring the landing bell relative to descending left and right?
    invariant_rule: Preorder emits a node on arrival, then recursively finishes the left subtree before the right.
    code_mapping: result = append(result, node.Val); walk(node.Left); walk(node.Right)
    counterfactual:
      scenario: What if Badger rang the root bell only after exploring the left branch?
      consequence: The tickets would become inorder, beginning at the leftmost leaf rather than the root.
  anchor:
    technique: Recursive preorder traversal
    performer: badger
    action: Badger steps from the root landing toward the left branch.
    apparatus: the grand spiral stairwell with seven numbered tree landings and a visit-ticket rail
    expression: The visit tickets show the root before its descendants even though the stairwell has no straight corridor.
  witness:
    performer: human
    reaction: The full-height witness watches Badger descend the left branch.
    target_of_gaze: Badger leaving the root after recording its ticket
  data:
    representation: the grand spiral stairwell with seven numbered tree landings and a visit-ticket rail
    input_sample: tree=[4,2,6,1,3,5,7], order="preorder"
    solution_target: "[4,2,1,3,6,5,7]"
  visible_motion: Badger rings the root bell before descending left, recording preorder tickets as he goes.
  sensory_tells:
    - One brass root bell rings as Badger leaves the landing.
    - Dust shifts on the first left stair tread.
  event_effects: []
  subordinate_texture_details:
    - Carved stone steps
    - Brass balustrade
    - Paper visit tickets
    - Tiny potted greenery
    - Warm wall lanterns
  trap:
    wrong_approach: 'Record a visit ticket for a nil child.'
    manifestation: 'Destiny peeks from a cobwebbed right trap door behind a blank branch; the nil-node guard returns before any nonexistent ticket is recorded.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
