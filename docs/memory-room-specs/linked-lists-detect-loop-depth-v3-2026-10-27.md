# Detect Loop — a physical invariant in the Family Chain Workshop necklace table with a five-fob chain returning from 5 to 2

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-detect-loop
  id: linked-lists-detect-loop-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-detect-loop
  source_problem_id: prep-linked-lists-detect-loop
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-detect-loop-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya moves two markers at different speeds, resets one to the
      head, then advances both equally.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop necklace table with a five-fob chain
    returning from 5 to 2
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where does the 1→2→3→4→5 chain first repeat?
    domain_question: How can two pointers identify the cycle entry rather than only
      the existence of a cycle?
    physical_evidence: The chain loops forever, yet two differently timed walkers
      can identify exactly where it begins.
    reveal: Detect Loop — Floyd meeting followed by entry walk
  depth_layout:
    foreground: The chain follows 1→2→3→4→5, then the tail link returns to fob 2.
    midground: A one-link marker and a two-link marker eventually meet on the
      circular section.
    background: One marker restarts at fob 1; both advance one link and meet at fob 2.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: slow, fast := head, head
        visible_proof: The chain follows 1→2→3→4→5, then the tail link returns to fob 2.
        handoff: "Full verified input: values=[1,2,3,4,5], loopAt=1. The target is the
          node at index 1, value 2."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for fast != nil && fast.Next != nil { slow = slow.Next; fast =
          fast.Next.Next; if slow == fast { break } }
        visible_proof: A one-link marker and a two-link marker eventually meet on the
          circular section.
        handoff: If fast reaches nil, no cycle exists; a meeting proves there is a loop
          but not yet its entrance.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if fast == nil || fast.Next == nil { return nil }; slow = head;
          for slow != fast { slow = slow.Next; fast = fast.Next }; return slow
        visible_proof: One marker restarts at fob 1; both advance one link and meet at fob 2.
        handoff: Return the actual node 2 for loopAt=1, not merely true. A chain with
          tail→nil returns nil.
  causal_inference:
    visual_paradox: The chain loops forever, yet two differently timed walkers can
      identify exactly where it begins.
    constraint_question: Why does the final equal-speed meeting land at 2 after one
      marker resets to head?
    invariant_rule: After slow and fast meet, restart one at head and walk both one
      step until their shared node is the cycle entry.
    code_mapping: for fast != nil && fast.Next != nil { slow = slow.Next; fast =
      fast.Next.Next; if slow == fast { break } }
    counterfactual:
      scenario: What if Tya returned the first fast/slow meeting inside the loop?
      consequence: That meeting can occur beyond the entry and would return the wrong node.
  anchor:
    technique: Floyd meeting followed by entry walk
    performer: tya
    action: Tya marks the first fob reached twice by following next links.
    apparatus: the Family Chain Workshop necklace table with a five-fob chain
      returning from 5 to 2
    expression: The chain loops forever, yet two differently timed walkers can
      identify exactly where it begins.
  witness: null
  data:
    representation: the Family Chain Workshop necklace table with a five-fob chain
      returning from 5 to 2
    input_sample: values=[1,2,3,4,5], loopAt=1
    solution_target: node index 1, value 2
  visible_motion: Tya places two pointer markers together on leather fob 2, the
    entrance to the gold loop.
  sensory_tells:
    - Two colored inspection markers tap the leather fob 2.
    - The returning gold link gives a soft metallic rattle.
  event_effects: []
  subordinate_texture_details:
    - Leather stitching
    - Worn gold ring
    - Cedar grain
    - Felt mat nap
    - Brass clip scratches
    - Cotton thread ends
  trap: "Destiny offers a loop token at a straight chain end; if fast or fast.Next is nil, return nil because no cycle entry exists."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
