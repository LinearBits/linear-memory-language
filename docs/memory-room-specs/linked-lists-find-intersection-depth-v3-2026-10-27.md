# Find Intersection of Two Lists — a physical invariant in the Family Chain Workshop V-shaped workbench with blue and red prefix chains merging into one brown tail

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-find-intersection-of-two-lists
  id: linked-lists-find-intersection-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-find-intersection-of-two-lists
  source_problem_id: prep-linked-lists-find-intersection-of-two-lists
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-find-intersection-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(m+n)
    space: O(1)
    friction_model: Tya follows each chain through the other head after nil,
      equalizing the unequal prefixes.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop V-shaped workbench with blue and red
    prefix chains merging into one brown tail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which object do blue A and red B actually share?
    domain_question: How do switched walkers erase the difference between prefix lengths?
    physical_evidence: Two unequal prefix lengths arrive at the same physical tail
      node when their walkers switch starts.
    reveal: Find Intersection of Two Lists — Two head-switching walkers by node
      identity
  depth_layout:
    foreground: Blue A begins 3→7; red B begins 9; both feed the same 8→4→5 physical tail.
    midground: Each walker traverses its own prefix, the shared tail, then the other
      prefix.
    background: Both hands reach the one brown 8 fob, after which only one 4→5 tail
      continues.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if headA == nil || headB == nil { return nil }; pa, pb := headA, headB
        visible_proof: Blue A begins 3→7; red B begins 9; both feed the same 8→4→5
          physical tail.
        handoff: "Full verified input: prefixA=[3,7], prefixB=[9], shared=[8,4,5]. The
          target is the shared node holding 8."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for pa != pb { if pa == nil { pa = headB } else { pa = pa.Next }; if pb == nil { pb = headA } else {
          pb = pb.Next } }
        visible_proof: Each walker traverses its own prefix, the shared tail, then the
          other prefix.
        handoff: Switching heads after nil makes both walkers travel the same total
          distance, even when prefixes differ in length.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          return pa
        visible_proof: Both hands reach the one brown 8 fob, after which only one 4→5
          tail continues.
        handoff: Return the actual shared node 8, not any separate node with the same
          value; disjoint lists meet at nil.
  causal_inference:
    visual_paradox: Two unequal prefix lengths arrive at the same physical tail node
      when their walkers switch starts.
    constraint_question: Why is the one brown 8 fob the intersection even though
      other numeric values could repeat?
    invariant_rule: Switching each walker to the other head equalizes traveled
      distance; pointer equality finds the shared object.
    code_mapping: if pa == nil { pa = headB } else { pa = pa.Next }; if pb == nil {
      pb = headA } else { pb = pb.Next }
    counterfactual:
      scenario: What if Tya compared fob labels instead of physical node identity?
      consequence: Separate fobs with equal values could falsely look like an intersection.
  anchor:
    technique: Two head-switching walkers by node identity
    performer: tya
    action: Tya fastens both colored prefixes to the one shared tail.
    apparatus: the Family Chain Workshop V-shaped workbench with blue and red prefix
      chains merging into one brown tail
    expression: Two unequal prefix lengths arrive at the same physical tail node
      when their walkers switch starts.
  witness: null
  data:
    representation: the Family Chain Workshop V-shaped workbench with blue and red
      prefix chains merging into one brown tail
    input_sample: prefixA=[3,7], prefixB=[9], shared=[8,4,5]
    solution_target: the same physical node holding 8
  visible_motion: Tya joins two prefix chains onto the same physical gold ring at fob 8.
  sensory_tells:
    - Two colored hooks clink against the single 8 ring.
    - The shared leather tail settles onto the felt center strip.
  event_effects: []
  subordinate_texture_details:
    - Blue and red thread weave
    - Leather seam holes
    - Gold ring scratches
    - Cedar grain
    - Brass rack screws
    - Felt lint
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
