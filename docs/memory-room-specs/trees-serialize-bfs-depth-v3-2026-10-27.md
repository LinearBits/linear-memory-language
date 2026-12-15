# Serialize and Deserialize — a physical invariant in the Trees wing

The learner watches dex act in ticket-printer workshop with a five-node tree and paper tape, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-serialize-and-deserialize
  id: trees-serialize-bfs-depth-v3-2026-10-27
  source_room_id: prep-trees-serialize-and-deserialize
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-serialize-bfs-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n) queue and tokens
    friction_model: "BFS writes each dequeued value or #; decoding reads each parent's next two tokens as left and right children."
  setting: ticket-printer workshop with a five-node tree and paper tape
  setting_line: ticket-printer workshop with a five-node tree and paper tape
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why must the paper tape record every missing child slot, and in what order?
    domain_question: Why must the paper tape record every missing child slot, and in what order?
    physical_evidence: Five node values alone cannot restore the shape, but six explicit empty-slot marks let the tape rebuild it exactly.
    reveal: Serialize and Deserialize — Breadth-first codec with explicit nil tokens
  depth_layout:
    foreground: Root1→(2,3); node2 has two empty children; node3→(4,5); nodes4,5 each have two empty children.
    midground: Dex turns the crank to feed the next breadth-first token onto the tape.
    background: Five node values alone cannot restore the shape, but six explicit empty-slot marks let the tape rebuild it exactly.
  code_stages:
    - zone: foreground
      code_mapping: queue := []*TreeNode{root}; tokens := []string{}
      visible_proof: tree [1,2,3,null,null,4,5] → "1,2,3,#,#,4,5,#,#,#,#" and identical rebuilt tree. Root1→(2,3); node2 has two empty children; node3→(4,5); nodes4,5 each have two empty children.
      handoff: Queue writes 1,2,3,#,#,4,5,#,#,#,#; decoder gives1 children2,3, then3 children4,5.
    - zone: midground
      code_mapping: if node == nil { tokens = append(tokens, "#"); continue }; tokens = append(tokens, strconv.Itoa(node.Val)); queue = append(queue, node.Left, node.Right)
      visible_proof: The eleven-token tape reads1,2,3,#,#,4,5,#,#,#,#.
      handoff: "BFS writes each dequeued value or #; decoding reads each parent's next two tokens as left and right children."
    - zone: background
      code_mapping: left := vals[idx]; right := vals[idx+1]; idx += 2; if left != "#" { parent.Left = newNode(left) }; if right != "#" { parent.Right = newNode(right) }
      visible_proof: "Decoder reads2,3 for parent1, #,# for2, 4,5 for3, and final empty slots for4 and5."
      handoff: Queue writes 1,2,3,#,#,4,5,#,#,#,#; decoder gives1 children2,3, then3 children4,5.
  causal_inference:
    visual_paradox: Five node values alone cannot restore the shape, but six explicit empty-slot marks let the tape rebuild it exactly.
    constraint_question: Why must the paper tape record every missing child slot, and in what order?
    invariant_rule: "BFS writes each dequeued value or #; decoding reads each parent's next two tokens as left and right children."
    code_mapping: if node == nil { tokens = append(tokens, "#"); continue }; tokens = append(tokens, strconv.Itoa(node.Val)); queue = append(queue, node.Left, node.Right); left := vals[idx]; right := vals[idx+1]; idx += 2; if left != "#" { parent.Left = newNode(left) }; if right != "#" { parent.Right = newNode(right) }
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: "Omitting # tokens makes the child positions ambiguous and can rebuild a different tree."
  anchor:
    technique: Breadth-first codec with explicit nil tokens
    performer: dex
    action: Dex turns the crank to feed the next breadth-first token onto the tape.
    apparatus: ticket-printer workshop with a five-node tree and paper tape
    expression: Five node values alone cannot restore the shape, but six explicit empty-slot marks let the tape rebuild it exactly.
  witness:
    performer: gigabyte
    reaction: Gigabyte watches the paper tape and raises physical rings for the queue's tree levels.
    target_of_gaze: Dex prints explicit nil tokens to preserve empty child positions.
  data:
    representation: ticket-printer workshop with a five-node tree and paper tape
    input_sample: tree [1,2,3,null,null,4,5]
    worked_trace: Queue writes 1,2,3,#,#,4,5,#,#,#,#; decoder gives1 children2,3, then3 children4,5.
    solution_target: '"1,2,3,#,#,4,5,#,#,#,#" and identical rebuilt tree'
  visible_motion: Dex turns the crank to feed the next breadth-first token onto the tape.
  sensory_tells:
    - "Printer gears chatter at each # token."
    - Paper tape curls beneath the crank.
  texture_details:
    - ticket paper fibers
    - brass patina
    - purple ink smudge
    - wood disk scratches
    - wool coat seam
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
