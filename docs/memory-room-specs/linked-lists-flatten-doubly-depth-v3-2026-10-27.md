# Flatten Doubly Linked List — a physical invariant in the Family Chain Workshop hoist with a main rail, child chain, and flat foreground strip

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-flatten-doubly-linked-list
  id: linked-lists-flatten-doubly-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-flatten-doubly-linked-list
  source_problem_id: prep-linked-lists-flatten-doubly-linked-list
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-flatten-doubly-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n) stack worst case
    friction_model: Tya saves each original next, hoists a child first, and repairs
      both directions on every splice.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop hoist with a main rail, child chain, and
    flat foreground strip
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where does the child chain 7→8→9 land inside 1→2→3→4?
    domain_question: What order does a depth-first child-before-next traversal produce?
    physical_evidence: The lower child chain lands inside the upper chain before the
      parent’s original successor.
    reveal: Flatten Doubly Linked List — Child-first stack splice with bidirectional
      repairs
  depth_layout:
    foreground: Main chain 1↔2↔3↔4 has a child at 2 descending through 7↔8↔9.
    midground: The child fob 7 is hoisted after 2; fob 3 waits until after 9.
    background: The foreground strip reads 1↔2↔7↔8↔9↔3↔4 with no child hook left.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if head == nil { return nil }; stack := []*MultilevelNode{head}; var prev *MultilevelNode
        visible_proof: Main chain 1↔2↔3↔4 has a child at 2 descending through 7↔8↔9.
        handoff: "Full verified input: main=[1,2,3,4], child(2)=[7,8,9]. The target flat
          order is [1,2,7,8,9,3,4]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for len(stack) > 0 { node := stack[len(stack)-1]; stack = stack[:len(stack)-1]; if node.Next != nil
          { stack = append(stack, node.Next) }; if node.Child != nil { stack = append(stack, node.Child);
          node.Child = nil }
        visible_proof: The child fob 7 is hoisted after 2; fob 3 waits until after 9.
        handoff: Push original Next before Child on a LIFO stack so the child list comes
          out first.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          if prev != nil { prev.Next = node; node.Prev = prev } else { node.Prev = nil }; prev = node };
          return head
        visible_proof: The foreground strip reads 1↔2↔7↔8↔9↔3↔4 with no child hook left.
        handoff: Return head after reconnecting both Next and Prev for every popped node
          and clearing every Child pointer.
  causal_inference:
    visual_paradox: The lower child chain lands inside the upper chain before the
      parent’s original successor.
    constraint_question: Why must fob 3 wait until after child tail 9?
    invariant_rule: Save original next, traverse child first, splice bidirectional
      links, and remove child pointers.
    code_mapping: if node.Next != nil { stack = append(stack, node.Next) }; if
      node.Child != nil { stack = append(stack, node.Child); node.Child = nil }
    counterfactual:
      scenario: What if Tya visited the parent’s original Next before its Child?
      consequence: The flattened order would place 3 and 4 before the required child chain.
  anchor:
    technique: Child-first stack splice with bidirectional repairs
    performer: tya
    action: Tya clips the child chain into the main chain before the saved next fob.
    apparatus: the Family Chain Workshop hoist with a main rail, child chain, and
      flat foreground strip
    expression: The lower child chain lands inside the upper chain before the
      parent’s original successor.
  witness: null
  data:
    representation: the Family Chain Workshop hoist with a main rail, child chain,
      and flat foreground strip
    input_sample: main=[1,2,3,4], child(2)=[7,8,9]
    solution_target: "[1,2,7,8,9,3,4], all child pointers null"
  visible_motion: Tya hoists the 7 child fob directly after parent 2 while
    preserving a return path to 3.
  sensory_tells:
    - A brass hoist hook clicks through fob 7.
    - The newly flattened chain slides across a felt strip.
  event_effects: []
  subordinate_texture_details:
    - Leather stitch knots
    - Brass hoist pulley
    - Gold-ring wear
    - Cedar grain
    - Felt lining
    - Frayed twine
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
