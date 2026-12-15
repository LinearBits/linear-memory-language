# Level Order — a physical invariant in the Trees wing

The learner watches leo act in miniature photo studio with a three-floor tree display, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-level-order
  id: trees-level-order-depth-v4-2026-10-28
  source_room_id: prep-trees-level-order
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/trees-level-order-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(w) queue
    friction_model: Freeze the queue length at each round's start; serve exactly that many nodes into one output row.
  setting: miniature photo studio with a three-floor tree display
  setting_line: miniature photo studio with a three-floor tree display
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can the queue know where one floor ends before new children join?
    domain_question: How can the queue know where one floor ends before new children join?
    physical_evidence: One waiting line visits3,9,20,15,7, but three separate photographs preserve the floor boundaries.
    reveal: Level Order — Fixed-size queue rounds
  depth_layout:
    foreground: Root3; children9,20; only20 has children15,7.
    midground: Leo releases the camera shutter for the current floor.
    background: One waiting line visits3,9,20,15,7, but three separate photographs preserve the floor boundaries.
  code_stages:
    - zone: foreground
      code_mapping: q := []*TreeNode{root}; res := [][]int{}
      visible_proof: tree [3,9,20,null,null,15,7] → [[3],[9,20],[15,7]]. Root3; children9,20; only20 has children15,7.
      handoff: Queue rounds [3]→[9,20]→[15,7] produce three photos in left-to-right order.
    - zone: midground
      code_mapping: size := len(q); row := make([]int, 0, size)
      visible_proof: The second round starts with exactly9 and20; children15,7 wait for the next photo.
      handoff: Freeze the queue length at each round's start; serve exactly that many nodes into one output row.
    - zone: background
      code_mapping: for i := 0; i < size; i++ { node := q[0]; q = q[1:]; row = append(row, node.Val) }; res = append(res, row)
      visible_proof: Trays hold [3], [9,20], and [15,7] in order.
      handoff: Queue rounds [3]→[9,20]→[15,7] produce three photos in left-to-right order.
  causal_inference:
    visual_paradox: One waiting line visits3,9,20,15,7, but three separate photographs preserve the floor boundaries.
    constraint_question: How can the queue know where one floor ends before new children join?
    invariant_rule: Freeze the queue length at each round's start; serve exactly that many nodes into one output row.
    code_mapping: size := len(q); row := make([]int, 0, size); for i := 0; i < size; i++ { node := q[0]; q = q[1:]; row = append(row, node.Val) }; res = append(res, row)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Appending all visits to one list loses the required floor breaks.
  anchor:
    technique: Fixed-size queue rounds
    performer: leo
    action: Leo releases the camera shutter for the current floor.
    apparatus: miniature photo studio with a three-floor tree display
    expression: One waiting line visits3,9,20,15,7, but three separate photographs preserve the floor boundaries.
  witness:
    performer: gigabyte
    reaction: Gigabyte raises one physical frontier ring at the photo trays for each complete tree level.
    target_of_gaze: Leo photographs the current floor before the next queue round.
  data:
    representation: miniature photo studio with a three-floor tree display
    input_sample: tree [3,9,20,null,null,15,7]
    worked_trace: Queue rounds [3]→[9,20]→[15,7] produce three photos in left-to-right order.
    solution_target: "[[3],[9,20],[15,7]]"
  visible_motion: Leo releases the camera shutter for the current floor.
  sensory_tells:
    - A mechanical shutter snaps once.
    - Warm bulbs hum while the photo trays slide.
  texture_details:
    - camera leather grain
    - scratched tripod brass
    - dusty shelf edges
    - linen curtain weave
    - scuffed tray wood
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
