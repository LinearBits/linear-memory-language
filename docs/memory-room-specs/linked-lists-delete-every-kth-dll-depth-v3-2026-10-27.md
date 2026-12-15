# Delete Every Kth Node in DLL — a physical invariant in the Family Chain Workshop two-rail fob display with a red tray for removed nodes

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-delete-every-kth-node-in-dll
  id: linked-lists-delete-every-kth-dll-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-delete-every-kth-node-in-dll
  source_problem_id: prep-linked-lists-delete-every-kth-node-in-dll
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-delete-every-kth-dll-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya walks six original fobs once, removes each second one, and
      repairs neighboring links in both directions.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop two-rail fob display with a red tray for
    removed nodes
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How does the six-fob double chain retain 1,3,5 when k=2?
    domain_question: Which original positions are removed, and what happens to prev and next?
    physical_evidence: Removing every even original fob leaves a chain that still
      travels correctly both forward and backward.
    reveal: Delete Every Kth Node in DLL — Original-position count with two-way splice
  depth_layout:
    foreground: The original six-fob double chain is 1↔2↔3↔4↔5↔6.
    midground: Every second original fob goes into the red tray; the count does not
      restart on survivors.
    background: The lower survivor chain reads 1↔3↔5 with direct two-way links.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if head == nil || k <= 0 { return head }; position := 1; for node := head; node != nil; position++ {
          next := node.Next
        visible_proof: The original six-fob double chain is 1↔2↔3↔4↔5↔6.
        handoff: "Full verified input: values=[1,2,3,4,5,6], k=2. The target survivor
          list is [1,3,5]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          if position%k == 0 { prev, after := node.Prev, node.Next; if prev != nil { prev.Next = after } else
          { head = after }; if after != nil { after.Prev = prev } }
        visible_proof: Every second original fob goes into the red tray; the count does
          not restart on survivors.
        handoff: For each selected node, link its prior survivor forward and its next
          survivor backward.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          node = next }; return head
        visible_proof: The lower survivor chain reads 1↔3↔5 with direct two-way links.
        handoff: Return [1,3,5] for k=2; k<=0 or k greater than the list length leaves
          the chain unchanged.
  causal_inference:
    visual_paradox: Removing every even original fob leaves a chain that still
      travels correctly both forward and backward.
    constraint_question: Why do 3 and 5 need both link directions repaired after 4 leaves?
    invariant_rule: Count positions in the original traversal, then update both
      neighboring pointers when deleting a selected node.
    code_mapping: >-
      if position%k == 0 { prev, after := node.Prev, node.Next; if prev != nil { prev.Next = after } else
      { head = after }; if after != nil { after.Prev = prev } }
    counterfactual:
      scenario: What if Tya repaired Next but left the surviving node’s Prev aimed at
        a removed fob?
      consequence: Backward traversal would reach a deleted node even though forward
        traversal looked correct.
  anchor:
    technique: Original-position count with two-way splice
    performer: tya
    action: Tya reconnects two surviving neighbors after removing the fourth
      original fob.
    apparatus: the Family Chain Workshop two-rail fob display with a red tray for
      removed nodes
    expression: Removing every even original fob leaves a chain that still travels
      correctly both forward and backward.
  witness: null
  data:
    representation: the Family Chain Workshop two-rail fob display with a red tray
      for removed nodes
    input_sample: values=[1,2,3,4,5,6], k=2
    solution_target: "[1,3,5] with consistent prev/next links"
  visible_motion: Tya closes both directions of the gold link between surviving fobs 3 and 5.
  sensory_tells:
    - Brass pliers click around the repaired link.
    - Removed fobs land softly in the red felt tray.
  event_effects: []
  subordinate_texture_details:
    - Frayed leather edges
    - Brass plier scratches
    - Gold chain wear
    - Tiny stitch knots
    - Cedar grain
    - Felt fuzz
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
