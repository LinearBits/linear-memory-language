# Insert into a Sorted Circular Linked List — a physical invariant in the Family Chain Workshop brass carousel with one pale new fob and a marked given start

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-insert-into-a-sorted-circular-linked-list
  id: linked-lists-insert-sorted-circular-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-insert-into-a-sorted-circular-linked-list
  source_problem_id: prep-linked-lists-insert-into-a-sorted-circular-linked-list
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-insert-sorted-circular-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya inspects one full ring at most, identifies a legal
      neighboring gap, and clips one new fob.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop brass carousel with one pale new fob and
    a marked given start
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where can a 2 fob enter the circle 3→4→1?
    domain_question: How can a ring be sorted even when the given start is not the
      smallest value?
    physical_evidence: The visible circle starts at 3 rather than its minimum, yet
      it remains sorted around the wrap.
    reveal: Insert into a Sorted Circular Linked List — Circular gap scan and splice
  depth_layout:
    foreground: The original circle, read from given fob 3, is 3→4→1→back to 3.
    midground: The 4→1 edge crosses the maximum-to-minimum seam; 1→3 is an ordinary
      gap that accepts 2.
    background: The finished circle reads 3→4→1→2→back to the original 3.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if head == nil { node := &Node{Val: insertVal}; node.Next = node; return node }; prev, cur := head,
          head.Next
        visible_proof: The original circle, read from given fob 3, is 3→4→1→back to 3.
        handoff: "Full verified input: values=[3,4,1], insertVal=2. The target traversal
          from the same given node is [3,4,1,2]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for { normal := prev.Val <= insertVal && insertVal <= cur.Val; wrap := prev.Val > cur.Val &&
          (insertVal >= prev.Val || insertVal <= cur.Val); if normal || wrap { break }; prev, cur = cur,
          cur.Next; if prev == head { break } }
        visible_proof: The 4→1 edge crosses the maximum-to-minimum seam; 1→3 is an
          ordinary gap that accepts 2.
        handoff: Insert in a normal prev<=value<=cur gap, or at the wrap when value is
          above the maximum or below the minimum.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          node := &Node{Val: insertVal, Next: cur}; prev.Next = node; return head
        visible_proof: The finished circle reads 3→4→1→2→back to the original 3.
        handoff: For [3,4,1] inserting 2, return the original given node 3 and preserve
          circular sorted order.
  causal_inference:
    visual_paradox: The visible circle starts at 3 rather than its minimum, yet it
      remains sorted around the wrap.
    constraint_question: Why is 1→3 a valid insertion gap while 4→1 is the high-to-low wrap?
    invariant_rule: Scan circular neighboring gaps; use a normal ordered gap or the
      high-to-low seam, then return the given node.
    code_mapping: normal := prev.Val <= insertVal && insertVal <= cur.Val; wrap :=
      prev.Val > cur.Val && (insertVal >= prev.Val || insertVal <= cur.Val)
    counterfactual:
      scenario: What if Tya assumed the given fob 3 was the minimum?
      consequence: She could choose an incorrect gap or reject a valid sorted circle.
  anchor:
    technique: Circular gap scan and splice
    performer: tya
    action: Tya links the new fob into the ordinary increasing 1-to-3 gap.
    apparatus: the Family Chain Workshop brass carousel with one pale new fob and a
      marked given start
    expression: The visible circle starts at 3 rather than its minimum, yet it
      remains sorted around the wrap.
  witness: null
  data:
    representation: the Family Chain Workshop brass carousel with one pale new fob
      and a marked given start
    input_sample: values=[3,4,1], insertVal=2
    solution_target: return given node 3; traversal [3,4,1,2]
  visible_motion: Tya clips a pale 2 fob between 1 and the given 3 fob on a
    circular brass carousel.
  sensory_tells:
    - The new pale fob clicks between two old gold rings.
    - The brass carousel gives a soft gear tick.
  event_effects: []
  subordinate_texture_details:
    - Leather stitches
    - Brass gear tooth wear
    - Gold-link scratches
    - Cedar table grain
    - Felt liner
    - Pinhead oil
  trap: "For an empty head, Destiny reaches for a nonexistent next link; Tya creates a singleton 2 fob linked back to itself and returns it."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
