# Merge Two Sorted Lists — a physical invariant in the Family Chain Workshop blue and red source racks feeding one lower merged rail

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-merge-two-sorted-lists
  id: linked-lists-merge-two-sorted-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-merge-two-sorted-lists
  source_problem_id: prep-linked-lists-merge-two-sorted-lists
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-merge-two-sorted-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(m+n)
    space: O(1) auxiliary
    friction_model: Tya compares only the two current heads and reuses each fob in
      the merged rail.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop blue and red source racks feeding one
    lower merged rail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How do blue 1→2→4 and red 1→3→4 form one sorted chain?
    domain_question: Which current head is safe to take next?
    physical_evidence: Two colored chains become one ordered chain without changing
      any fob’s numeric label.
    reveal: Merge Two Sorted Lists — Two sorted heads and one dummy-tail splice
  depth_layout:
    foreground: Blue input is 1→2→4 and red input is 1→3→4.
    midground: The red 1 precedes blue 1 on a tie; blue 2 is smaller than red 3 and is clipped next.
    background: The lower chain reads 1→1→2→3→4→4, still using blue and red leather
      identities.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: dummy := &ListNode{}; tail := dummy
        visible_proof: Blue input is 1→2→4 and red input is 1→3→4.
        handoff: "Full verified input: l1=[1,2,4], l2=[1,3,4]. The target merged chain
          is [1,1,2,3,4,4]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for l1 != nil && l2 != nil { if l1.Val < l2.Val { tail.Next, l1 =
          l1, l1.Next } else { tail.Next, l2 = l2, l2.Next }; tail = tail.Next }
        visible_proof: The red 1 precedes blue 1 on a tie; blue 2 is smaller than red 3 and is
          clipped next.
        handoff: Compare only current heads because both remaining suffixes are already
          sorted; reuse each node.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if l1 != nil { tail.Next = l1 } else { tail.Next = l2 }; return
          dummy.Next
        visible_proof: The lower chain reads 1→1→2→3→4→4, still using blue and red
          leather identities.
        handoff: For [1,2,4] and [1,3,4], return [1,1,2,3,4,4]; either empty input
          simply contributes no nodes.
  causal_inference:
    visual_paradox: Two colored chains become one ordered chain without changing any
      fob’s numeric label.
    constraint_question: Why can Tya choose blue 2 before red 3 without looking
      deeper into either list?
    invariant_rule: Repeatedly splice the smaller current node from the two sorted
      heads, then attach the remaining suffix.
    code_mapping: for l1 != nil && l2 != nil { if l1.Val < l2.Val { tail.Next, l1 =
      l1, l1.Next } else { tail.Next, l2 = l2, l2.Next }; tail = tail.Next }
    counterfactual:
      scenario: What if Tya took red 3 while blue 2 remained at the head?
      consequence: The merged chain would contain 3 before 2 and stop being sorted.
  anchor:
    technique: Two sorted heads and one dummy-tail splice
    performer: tya
    action: Tya reuses the next smallest existing fob in a lower output chain.
    apparatus: the Family Chain Workshop blue and red source racks feeding one lower
      merged rail
    expression: Two colored chains become one ordered chain without changing any
      fob’s numeric label.
  witness: null
  data:
    representation: the Family Chain Workshop blue and red source racks feeding one
      lower merged rail
    input_sample: l1=[1,2,4], l2=[1,3,4]
    solution_target: "[1,1,2,3,4,4]"
  visible_motion: Tya clips the blue 2 after the two 1 fobs while comparing the
    heads of both source racks.
  sensory_tells:
    - An existing blue fob settles into the output rail.
    - The gold splice ring clicks under Tya’s fingers.
  event_effects: []
  subordinate_texture_details:
    - Colored leather grain
    - Gold-link wear
    - Cedar rack grain
    - Brass clip scratches
    - Woven felt
    - Stitch knots
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
