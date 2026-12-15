# Reverse Nodes in K Group — a physical invariant in the Family Chain Workshop felt bench with paired gold fobs and copper group dividers

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-reverse-nodes-in-k-group
  id: linked-lists-reverse-k-group-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-reverse-nodes-in-k-group
  source_problem_id: prep-linked-lists-reverse-nodes-in-k-group
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-reverse-k-group-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya checks a full two-fob group before reversing its links and
      reconnecting the surrounding chain.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop felt bench with paired gold fobs and
    copper group dividers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does 1→2→3→4→5 become 2→1→4→3→5 for k=2?
    domain_question: Which groups are complete, and which suffix must stay untouched?
    physical_evidence: Both complete pairs reverse direction but the final unpaired
      fob 5 remains fixed.
    reveal: Reverse Nodes in K Group — Complete-group link reversal and boundary
      reconnect
  depth_layout:
    foreground: The original reference chain is 1→2→3→4→5, with k=2.
    midground: The first pair becomes 2→1 and the second becomes 4→3.
    background: The real chain reads 2→1 | 4→3 | 5, and the final single 5 was never
      turned.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          dummy := &ListNode{Next: head}; groupPrev := dummy; for { kth := groupPrev; for i := 0; i < k; i++ {
          kth = kth.Next; if kth == nil { return dummy.Next } }
        visible_proof: The original reference chain is 1→2→3→4→5, with k=2.
        handoff: "Full verified input: values=[1,2,3,4,5], k=2. The target linked order
          is [2,1,4,3,5]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          groupNext := kth.Next; prev, cur := groupNext, groupPrev.Next; for cur != groupNext { next :=
          cur.Next; cur.Next = prev; prev, cur = cur, next }
        visible_proof: The first pair becomes 2→1 and the second becomes 4→3.
        handoff: Save the node after a full group, reverse exactly k Next links, and
          leave the lone final 5 in original order.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          oldHead := groupPrev.Next; groupPrev.Next = kth; groupPrev = oldHead }
        visible_proof: The real chain reads 2→1 | 4→3 | 5, and the final single 5 was
          never turned.
        handoff: For [1,2,3,4,5] with k=2, return [2,1,4,3,5]. Node values stay on their
          own fobs.
  causal_inference:
    visual_paradox: Both complete pairs reverse direction but the final unpaired fob
      5 remains fixed.
    constraint_question: Why must the final lone 5 fob remain in its original orientation?
    invariant_rule: Reverse links only after finding a full k-node group, reconnect
      its ends, and leave a short suffix alone.
    code_mapping: groupNext := kth.Next; prev, cur := groupNext, groupPrev.Next; for
      cur != groupNext { next := cur.Next; cur.Next = prev; prev, cur = cur,
      next }
    counterfactual:
      scenario: What if Tya reversed the final group even though it had fewer than k
        nodes?
      consequence: The answer would violate the complete-groups-only rule.
  anchor:
    technique: Complete-group link reversal and boundary reconnect
    performer: tya
    action: Tya relinks two whole fobs within the second complete pair.
    apparatus: the Family Chain Workshop felt bench with paired gold fobs and copper
      group dividers
    expression: Both complete pairs reverse direction but the final unpaired fob 5
      remains fixed.
  witness: null
  data:
    representation: the Family Chain Workshop felt bench with paired gold fobs and
      copper group dividers
    input_sample: values=[1,2,3,4,5], k=2
    solution_target: "[2,1,4,3,5], same node identities"
  visible_motion: Tya closes the second pair’s gold link as 4→3 while the lone 5
    stays untouched.
  sensory_tells:
    - The second pair’s gold ring snaps shut.
    - A copper divider taps the felt between pairs.
  event_effects: []
  subordinate_texture_details:
    - Leather stitch holes
    - Gold-ring scratches
    - Copper patina
    - Cedar grain
    - Wool felt
    - Brass plier wear
  trap:
    wrong_approach: 'Reverse the lone 5 even though k=2 nodes are required.'
    manifestation: 'Destiny peers from the right hatch beside a stopped 5 fob; getKth returns nil and the complete output 2,1,4,3,5 returns unchanged.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
