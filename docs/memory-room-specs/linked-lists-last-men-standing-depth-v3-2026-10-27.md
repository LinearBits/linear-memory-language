# Last Men Standing — a physical invariant in the Family Chain Workshop wooden seat carousel with a brass counting pointer and felt removal tray

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-linked-lists-last-men-standing
  id: linked-lists-last-men-standing-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-last-men-standing
  source_problem_id: prep-linked-lists-last-men-standing
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-last-men-standing-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(nk)
    space: O(n) for the seat circle
    friction_model: Tya counts around the remaining wooden seats and unclips one on
      each round until only one remains.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop wooden seat carousel with a brass
    counting pointer and felt removal tray
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which numbered seat remains after counting every second seat among five?
    domain_question: Where does counting resume after each seat leaves the circular chain?
    physical_evidence: A count that restarts after each removal leaves seat 3
      despite seat 3 being counted earlier.
    reveal: Last Men Standing — Circular count and unlink
  depth_layout:
    foreground: The toy seats 1, 2, 3, 4, 5 form a circular next-link chain;
      counting starts at 1.
    midground: The removed seat tags land in order 2, 4, 1, 5 while the pointer
      continues from each successor.
    background: Only wooden seat 3 remains attached to the central carousel.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          head := &ListNode{Val: 1}; cur := head; for i := 2; i <= n; i++ { cur.Next = &ListNode{Val: i}; cur
          = cur.Next }; cur.Next = head
        visible_proof: The toy seats 1, 2, 3, 4, 5 form a circular next-link chain;
          counting starts at 1.
        handoff: "Full verified input: n=5, k=2. The target surviving number is 3."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for cur.Next != cur { for i := 1; i < k; i++ { cur = cur.Next }; cur.Next = cur.Next.Next }
        visible_proof: The removed seat tags land in order 2, 4, 1, 5 while the pointer
          continues from each successor.
        handoff: Count k-1 moves from the current seat, unlink the selected seat, then
          resume at the next linked seat.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          return cur.Val
        visible_proof: Only wooden seat 3 remains attached to the central carousel.
        handoff: For n=5 and k=2, the removal order is 2,4,1,5, so return 3.
  causal_inference:
    visual_paradox: A count that restarts after each removal leaves seat 3 despite
      seat 3 being counted earlier.
    constraint_question: Why does the next round start at the successor of the just-removed seat?
    invariant_rule: Keep the remaining seats circular, advance k counts from the
      current successor, and unlink exactly that seat.
    code_mapping: >-
      for i := 1; i < k; i++ { cur = cur.Next }; cur.Next = cur.Next.Next
    counterfactual:
      scenario: What if Tya restarted each round at seat 1?
      consequence: The removal order and final survivor would change.
  anchor:
    technique: Circular count and unlink
    performer: tya
    action: Tya gently removes the fourth selected wooden seat tag.
    apparatus: the Family Chain Workshop wooden seat carousel with a brass counting
      pointer and felt removal tray
    expression: A count that restarts after each removal leaves seat 3 despite seat
      3 being counted earlier.
  witness: null
  data:
    representation: the Family Chain Workshop wooden seat carousel with a brass
      counting pointer and felt removal tray
    input_sample: n=5, k=2
    solution_target: survivor 3; removed order 2,4,1,5
  visible_motion: Tya unclips the final numbered seat 5, leaving only seat 3 on the carousel.
  sensory_tells:
    - A wooden seat tag knocks gently against the felt tray.
    - The brass counting pointer ticks over the carousel.
  event_effects: []
  subordinate_texture_details:
    - Tactile wood grain
    - Leather strap fibers
    - Brass screws
    - Worn gold links
    - Felt fuzz
    - Paper confetti
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
