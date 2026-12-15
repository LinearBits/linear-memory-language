# Print from End — a physical invariant in the Family Chain Workshop rubbing press with an untouched upper chain and separate paper output tray

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-print-from-end
  id: linked-lists-print-from-end-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-print-from-end
  source_problem_id: prep-linked-lists-print-from-end
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-print-from-end-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n) call stack and output
    friction_model: Tya follows the real chain to its tail, then lays paper rubbings
      down during the return walk.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop rubbing press with an untouched upper
    chain and separate paper output tray
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Tya output 4,3,2,1 without turning any real gold link?
    domain_question: When are values recorded relative to the forward traversal?
    physical_evidence: The output reads backward while every original gold Next link
      still points forward.
    reveal: Print from End — Postorder recursion without changing links
  depth_layout:
    foreground: The real upper chain remains 1→2→3→4, with every gold link still connected.
    midground: Tya follows Next to the end and makes a rubbing only when returning
      from the last fob.
    background: The paper output reads 4, 3, 2, 1 while the leather source still
      reads 1→2→3→4.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: out := []int{}
        visible_proof: The real upper chain remains 1→2→3→4, with every gold link still
          connected.
        handoff: "Full verified input: values=[1,2,3,4]. The target returned value array
          is [4,3,2,1], with no list mutation."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: var walk func(*ListNode); walk = func(node *ListNode) { if node ==
          nil { return }; walk(node.Next); out = append(out, node.Val) }
        visible_proof: Tya follows Next to the end and makes a rubbing only when
          returning from the last fob.
        handoff: Recursion holds the earlier fobs while the walk reaches nil; it does
          not reverse any actual link.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: walk(head); return out
        visible_proof: The paper output reads 4, 3, 2, 1 while the leather source still
          reads 1→2→3→4.
        handoff: For [1,2,3,4], return [4,3,2,1] and keep the original nodes and Next
          links unchanged.
  causal_inference:
    visual_paradox: The output reads backward while every original gold Next link
      still points forward.
    constraint_question: Why is the tail rubbing placed before the head rubbing?
    invariant_rule: Traverse to the tail first and record node values on the way
      back, leaving the list unchanged.
    code_mapping: var walk func(*ListNode); walk = func(node *ListNode) { if node ==
      nil { return }; walk(node.Next); out = append(out, node.Val) }
    counterfactual:
      scenario: What if Tya appended each value while walking toward the tail?
      consequence: The returned values would stay in forward order [1,2,3,4].
  anchor:
    technique: Postorder recursion without changing links
    performer: tya
    action: Tya puts the tail rubbing at the beginning of a separate output tray.
    apparatus: the Family Chain Workshop rubbing press with an untouched upper chain
      and separate paper output tray
    expression: The output reads backward while every original gold Next link still
      points forward.
  witness: null
  data:
    representation: the Family Chain Workshop rubbing press with an untouched upper
      chain and separate paper output tray
    input_sample: values=[1,2,3,4]
    solution_target: "[4,3,2,1], original chain unchanged"
  visible_motion: Tya places a paper rubbing of tail fob 4 first while leaving the
    real chain intact.
  sensory_tells:
    - A pencil rub whispers over the tail fob.
    - Paper cards tap the felt output tray.
  event_effects: []
  subordinate_texture_details:
    - Paper fibers
    - Leather stitches
    - Gold scratches
    - Cedar grain
    - Pencil shavings
    - Felt lint
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
