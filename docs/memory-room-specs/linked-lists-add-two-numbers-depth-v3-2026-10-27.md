# Add Two Numbers — a physical invariant in the Family Chain Workshop three-rail addition press with ones-first leather digit fobs

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-add-two-numbers
  id: linked-lists-add-two-numbers-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-add-two-numbers
  source_problem_id: prep-linked-lists-add-two-numbers
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-add-two-numbers-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(max(m,n))
    space: O(max(m,n)) output
    friction_model: Tya advances once through both digit chains and makes one output
      fob per digit.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop three-rail addition press with
    ones-first leather digit fobs
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does adding the middle fobs 4 and 6 place a zero in the sum chain?
    domain_question: How does the tens carry change the next pair of linked digits?
    physical_evidence: The middle output fob is zero even though its two input fobs sum to ten.
    reveal: Add Two Numbers — Ones-first digit addition with carry
  depth_layout:
    foreground: The two input chains are 2→4→3 and 5→6→4, with ones digits at the left.
    midground: Ones give 2+5=7; tens give 4+6=10, so write 0 and carry 1.
    background: Hundreds give 3+4+1=8, completing the lower 7→0→8 chain.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          dummy := &ListNode{}; tail := dummy; carry := 0
        visible_proof: The two input chains are 2→4→3 and 5→6→4, with ones digits at the left.
        handoff: "Full verified input: l1=[2,4,3], l2=[5,6,4]. The target result is
          [7,0,8], representing 807."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for l1 != nil || l2 != nil || carry > 0 { sum := carry; if l1 != nil { sum += l1.Val; l1 = l1.Next
          }; if l2 != nil { sum += l2.Val; l2 = l2.Next }; tail.Next = &ListNode{Val: sum % 10}; tail =
          tail.Next; carry = sum / 10 }
        visible_proof: Ones give 2+5=7; tens give 4+6=10, so write 0 and carry 1.
        handoff: The next output fob stores sum%10, and the gold bead stores sum/10 for
          the next pair.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          return dummy.Next
        visible_proof: Hundreds give 3+4+1=8, completing the lower 7→0→8 chain.
        handoff: For l1=[2,4,3] and l2=[5,6,4], return [7,0,8]; keep looping while
          either chain or carry remains.
  causal_inference:
    visual_paradox: The middle output fob is zero even though its two input fobs sum to ten.
    constraint_question: Where does the extra one go when the middle sum is ten?
    invariant_rule: Write sum modulo ten at each node and carry the quotient into
      the next pair of fobs.
    code_mapping: >-
      sum := carry; if l1 != nil { sum += l1.Val }; if l2 != nil { sum += l2.Val }; tail.Next =
      &ListNode{Val: sum % 10}; carry = sum / 10
    counterfactual:
      scenario: What if Tya wrote 10 inside a single digit fob and did not carry?
      consequence: The output would no longer be a valid digit list and would
        represent the wrong sum.
  anchor:
    technique: Ones-first digit addition with carry
    performer: tya
    action: Tya transfers one carry bead after the middle digits sum to ten.
    apparatus: the Family Chain Workshop three-rail addition press with ones-first
      leather digit fobs
    expression: The middle output fob is zero even though its two input fobs sum to ten.
  witness: null
  data:
    representation: the Family Chain Workshop three-rail addition press with
      ones-first leather digit fobs
    input_sample: l1=[2,4,3], l2=[5,6,4]
    solution_target: "[7,0,8], representing 807"
  visible_motion: Tya passes a gold carry bead from the tens fobs toward the hundreds fobs.
  sensory_tells:
    - A gold carry bead chimes along the brass crossbar.
    - Leather fobs creak as the three rails align.
  event_effects: []
  subordinate_texture_details:
    - Leather stitching
    - Gold-link scratches
    - Cedar grain
    - Worn felt
    - Brass rivets
    - Cotton thread
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
