# Sort Linked List — a physical invariant in the Family Chain Workshop merge-sort bench with a source card, two sorted half bins, and one final felt strip

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-sort-linked-list
  id: linked-lists-sort-list-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-sort-linked-list
  source_problem_id: prep-linked-lists-sort-linked-list
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-sort-list-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(log n) recursion
    friction_model: Tya divides the chain into halves, sorts each half, and
      repeatedly splices the smaller current head.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop merge-sort bench with a source card, two
    sorted half bins, and one final felt strip
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can the 4→2→1→3 chain become 1→2→3→4 using the same four fobs?
    domain_question: What do the two sorted half chains contribute to the final merge?
    physical_evidence: One unsorted chain becomes ordered while its original four
      fobs retain their individual leather identities.
    reveal: Sort Linked List — Slow-fast split and merge sort
  depth_layout:
    foreground: The source reference chain reads 4→2→1→3.
    midground: The left half sorts into 2→4 and the right half sorts into 1→3.
    background: The foreground fobs read 1→2→3→4, reusing the same four leather identities.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if head == nil || head.Next == nil { return head }; slow, fast := head, head.Next
        visible_proof: The source reference chain reads 4→2→1→3.
        handoff: "Full verified input: values=[4,2,1,3]. The target sorted linked order
          is [1,2,3,4]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for fast != nil && fast.Next != nil { slow, fast = slow.Next, fast.Next.Next }; mid := slow.Next;
          slow.Next = nil; left := sortLinkedList(head); right := sortLinkedList(mid)
        visible_proof: The left half sorts into 2→4 and the right half sorts into 1→3.
        handoff: A slow-fast walk finds the midpoint; cut one link, recursively sort
          both smaller chains, then merge.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          return mergeSorted(left, right)
        visible_proof: The foreground fobs read 1→2→3→4, reusing the same four leather
          identities.
        handoff: For [4,2,1,3], return [1,2,3,4]; the merge chooses the smaller current
          head each time.
  causal_inference:
    visual_paradox: One unsorted chain becomes ordered while its original four fobs
      retain their individual leather identities.
    constraint_question: Why is 1 chosen before 2, and then 2 before 3?
    invariant_rule: Split by slow and fast pointers, sort each half recursively,
      then splice the smaller heads into one chain.
    code_mapping: >-
      for fast != nil && fast.Next != nil { slow, fast = slow.Next, fast.Next.Next }; mid := slow.Next;
      slow.Next = nil; left := sortLinkedList(head); right := sortLinkedList(mid)
    counterfactual:
      scenario: What if Tya merged unsorted halves directly without sorting them first?
      consequence: Comparing only each head would not guarantee a globally ordered output.
  anchor:
    technique: Slow-fast split and merge sort
    performer: tya
    action: Tya chooses the next smaller head from two sorted halves.
    apparatus: the Family Chain Workshop merge-sort bench with a source card, two
      sorted half bins, and one final felt strip
    expression: One unsorted chain becomes ordered while its original four fobs
      retain their individual leather identities.
  witness: null
  data:
    representation: the Family Chain Workshop merge-sort bench with a source card,
      two sorted half bins, and one final felt strip
    input_sample: values=[4,2,1,3]
    solution_target: "[1,2,3,4], original node identities reused"
  visible_motion: Tya clips the fob 2 behind fob 1 while merging two sorted half chains.
  sensory_tells:
    - Two gold links chime as Tya joins 1 and 2.
    - The sorted chain slides over the dark felt pad.
  event_effects: []
  subordinate_texture_details:
    - Leather grain
    - Stitch knots
    - Cedar wood fibers
    - Brass clip scratches
    - Felt nap
    - Paper fibers
  trap: "For a singleton 4 fob, Destiny offers another slow-fast split; the base case returns the unchanged head."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
