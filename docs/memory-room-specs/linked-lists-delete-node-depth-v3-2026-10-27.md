# Delete Node — a physical invariant in the Family Chain Workshop rubbing-and-relinking bench with one handed middle leather fob

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-delete-node
  id: linked-lists-delete-node-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-delete-node
  source_problem_id: prep-linked-lists-delete-node
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-delete-node-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Tya changes the one handed non-tail fob and rehooks its next
      link without searching for the head.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop rubbing-and-relinking bench with one
    handed middle leather fob
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Tya remove the 5 value when she is handed only its middle fob?
    domain_question: What following node can stand in for the one that must disappear?
    physical_evidence: The node value 5 disappears without the worker ever reaching
      the head or unlinking the held node itself.
    reveal: Delete Node — Copy next value and bypass next
  depth_layout:
    foreground: The reference chain reads 4→5→1→9; Tya holds the fob at index 1, labeled 5.
    midground: The same held fob now carries 1 with a faint rubbed 5 imprint; no
      head access was needed.
    background: The old 1 fob rests in the tray; the in-place chain reads 4→1→9.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: node := givenNode; next := node.Next
        visible_proof: The reference chain reads 4→5→1→9; Tya holds the fob at index 1,
          labeled 5.
        handoff: "Full verified input: values=[4,5,1,9], target index=1. The target list
          after deletion is [4,1,9]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: node.Val = next.Val
        visible_proof: The same held fob now carries 1 with a faint rubbed 5 imprint; no
          head access was needed.
        handoff: The handed node is guaranteed not to be the tail, so its Next value
          exists.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: node.Next = next.Next
        visible_proof: The old 1 fob rests in the tray; the in-place chain reads 4→1→9.
        handoff: For values=[4,5,1,9] deleting index 1, set node.Next=next.Next and
          return the resulting [4,1,9] list.
  causal_inference:
    visual_paradox: The node value 5 disappears without the worker ever reaching the
      head or unlinking the held node itself.
    constraint_question: Why is the target fob guaranteed to have a next value to borrow?
    invariant_rule: Copy the following node’s value into the given node, then bypass
      that following node.
    code_mapping: node.Val = next.Val
    counterfactual:
      scenario: What if Tya tried to unlink the handed fob without access to its
        predecessor?
      consequence: She could not redirect the predecessor’s Next, so the list would
        still reach the old value.
  anchor:
    technique: Copy next value and bypass next
    performer: tya
    action: Tya relabels only the handed middle fob and reconnects it to 9.
    apparatus: the Family Chain Workshop rubbing-and-relinking bench with one handed
      middle leather fob
    expression: The node value 5 disappears without the worker ever reaching the
      head or unlinking the held node itself.
  witness: null
  data:
    representation: the Family Chain Workshop rubbing-and-relinking bench with one
      handed middle leather fob
    input_sample: values=[4,5,1,9], target index=1
    solution_target: "[4,1,9] on the original chain"
  visible_motion: Tya rubs a 5 label into 1 on the held fob and bypasses the old next fob.
  sensory_tells:
    - The old 5 ink rubs into a faint stain under the new 1.
    - A gold connector snaps onto the 9 fob ring.
  event_effects: []
  subordinate_texture_details:
    - Rubbed leather label
    - Pinhead stitch holes
    - Gold-ring scratches
    - Cedar workbench grain
    - Felt fibers
    - Tiny brass tool
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
