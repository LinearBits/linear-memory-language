# Find Top K Frequent Elements — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-top-k-frequent-elements
  id: hash-maps-top-k-frequent-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-find-top-k-frequent-elements
  source_problem_id: prep-hash-maps-find-top-k-frequent-elements
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-top-k-frequent-depth-v3-2026-10-27.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Each block increments one count, then frequency buckets are
      traversed from fullest to emptiest.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry counting bins and two-slot brass output tray
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry counting bins and two-slot brass output tray?
    domain_question: Why does the lonely 3 block stay out although it is a valid input?
    physical_evidence: The single 3 is a valid input block but has no room in the
      two-slot answer tray.
    reveal: Find Top K Frequent Elements — frequency buckets from highest count
      downward
  depth_layout:
    foreground: The input blocks read 1,1,1,2,2,3; the requested capacity is k=2.
    midground: The grouped bins show 1×3, 2×2, and 3×1.
    background: The output slots hold 1 and 2; the lone 3 stays outside.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: freq := map[int]int{}; for _, value := range nums { freq[value]++ }
        visible_proof: The input blocks read 1,1,1,2,2,3; the requested capacity is k=2.
        handoff: "Full verified input: nums=[1,1,1,2,2,3], k=2. Target elements: [1,2]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: buckets := make([][]int, len(nums)+1); for value, count := range
          freq { buckets[count] = append(buckets[count], value) }
        visible_proof: The grouped bins show 1×3, 2×2, and 3×1.
        handoff: Make one bucket per possible frequency, then walk from the largest
          occupied count down.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for count := len(buckets)-1; count > 0 && len(out) < k; count-- {
          for _, value := range buckets[count] { out = append(out, value); if
          len(out) == k { break } } }; return out
        visible_proof: The output slots hold 1 and 2; the lone 3 stays outside.
        handoff: The sample has distinct frequencies, so [1,2] is the unambiguous
          top-two set.
  causal_inference:
    visual_paradox: The single 3 is a valid input block but has no room in the
      two-slot answer tray.
    constraint_question: Why does the lonely 3 block stay out although it is a valid input?
    invariant_rule: The answer capacity is k, and the highest appearance counts take
      those slots first.
    code_mapping: buckets := make([][]int, len(nums)+1); for value, count := range
      freq { buckets[count] = append(buckets[count], value) }
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness follows numeric value instead of frequency, 3 would
        displace the more frequent 1.
  anchor:
    technique: frequency buckets from highest count downward
    performer: ness
    action: Ness places the 1 and 2 number blocks into two output slots.
    apparatus: the Sunlit Linear Pantry counting bins and two-slot brass output tray
    expression: The single 3 is a valid input block but has no room in the two-slot
      answer tray.
  witness: null
  data:
    representation: the Sunlit Linear Pantry counting bins and two-slot brass output tray
    input_sample: "Full verified input: nums=[1,1,1,2,2,3], k=2. Target elements: [1,2]."
    solution_target: The sample has distinct frequencies, so [1,2] is the
      unambiguous top-two set.
  visible_motion: Ness places the 1 and 2 number blocks into two output slots.
  sensory_tells:
    - Number blocks tap into their tally bins.
    - The output tray gives two clear metal clicks.
  event_effects: []
  subordinate_texture_details:
    - Chipped number paint
    - Felt counting-bin pads
    - Brass tray rivets
    - Cedar shelf grain
    - Threaded score labels
    - Fine pantry dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
