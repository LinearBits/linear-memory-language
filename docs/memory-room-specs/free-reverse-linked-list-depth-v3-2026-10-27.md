# Reverse linked list — a physical invariant in the sunlit linear pantry workshop

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for reverse-linked-list.

```yaml
room:
  problem: reverse-linked-list
  id: free-reverse-linked-list-depth-v3-2026-10-27
  source_room_id: reverse-linked-list
  source_problem_id: reverse-linked-list
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/free-reverse-linked-list-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya handles each of n links once with only three hand positions.
  setting: sunlit-linear-pantry-workshop
  setting_line: the family chain workshop with five leather fobs joined by gold links
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Tya turn every connection without losing the rest of the chain?
    domain_question: Which pointer must be saved before reversing a next link?
    physical_evidence: The chain changes direction without dropping the unturned half.
    reveal: Reverse linked list — Iterative in-place pointer reversal
  depth_layout:
    foreground: The left part is already reversed; the right part remains reachable from current.
    midground: Tya holds the next connector before turning the current one toward prev.
    background: The saved connector keeps the remaining fobs reachable for the next turn.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: var prev *ListNode; curr := head
        visible_proof: The left part is already reversed; the right part remains reachable from current.
        handoff: Start with prev=nil and curr=head; an empty list returns nil.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: next := curr.Next; curr.Next = prev
        visible_proof: Tya holds the next connector before turning the current one toward prev.
        handoff: If current.Next is overwritten first, the untouched suffix is lost.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: prev, curr = curr, next
        visible_proof: The saved connector keeps the remaining fobs reachable for the next turn.
        handoff: After all five fobs are rewired, prev is the new head of [5,4,3,2,1].
  causal_inference:
    visual_paradox: The chain changes direction without dropping the unturned half.
    constraint_question: Which grip preserves the remaining chain when the current link points backward?
    invariant_rule: Save the forward pointer before reversing the current link, then advance both pointers.
    code_mapping: next := curr.Next; curr.Next = prev; prev, curr = curr, next
    counterfactual:
      scenario: What if Tya turned curr.Next before saving next?
      consequence: The unprocessed suffix would become unreachable.
  anchor:
    technique: Iterative in-place pointer reversal
    performer: tya
    action: Tya grips the gold connector while Ben watches the intact remaining chain.
    apparatus: the family chain workshop with five leather fobs joined by gold links
    expression: The chain changes direction without dropping the unturned half.
  witness:
    performer: ben
    reaction: Ben grips his donut and watches the saved forward link.
    target_of_gaze: Tya’s saved next connector
  data:
    representation: the family chain workshop with five leather fobs joined by gold links
    input_sample: values=[1,2,3,4,5]
    solution_target: "[5,4,3,2,1]"
  visible_motion: Tya saves the next gold link before turning the current link backward toward the reversed chain.
  sensory_tells:
    - The single turned connector gives a sharp brass clink.
    - A small dust puff rises from the wooden stool.
  event_effects: []
  subordinate_texture_details:
    - Stitched leather fobs
    - Hammered gold links
    - Rough stool grain
    - Folded shop cloth
    - Warm workshop bulbs
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
