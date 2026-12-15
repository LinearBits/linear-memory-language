# Equal Sum Arrays With Minimum Operations — a physical invariant in the High-Stakes Trading Floor

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-sorting-equal-sum-arrays-with-minimum-number-of-operations
  id: sorting-equal-sum-dice-depth-v3-2026-10-27
  source_room_id: prep-sorting-equal-sum-arrays-with-minimum-number-of-operations
  source_problem_id: prep-sorting-equal-sum-arrays-with-minimum-number-of-operations
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: /assets/memory-scene-previews/sorting-equal-sum-dice-depth-v7-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n + m)
    space: O(1)
    friction_model: After a feasibility check, each die contributes one gain from 0
      to 5, so constant-size buckets replace a general sort.
  setting: high-stakes-trading-floor
  setting_line: the High-Stakes Trading Floor brass balance with two six-die trays
    and a velvet result drawer
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is ness solving with the High-Stakes Trading
      Floor brass balance with two six-die trays and a velvet result drawer?
    domain_question: How can an eleven-point sum gap close with only three touched dice?
    physical_evidence: A large eleven-point weight gap disappears with only three touched dice.
    reveal: Equal Sum Arrays With Minimum Operations — check feasibility then spend
      the largest available gains
  depth_layout:
    foreground: Left dice [1,2,3,4,5,6] sum to 21; right dice [1,1,2,2,2,2] sum to 10.
    midground: The lighter tray offers two 1→6 gains of 5 and four 2→6 gains of 4;
      the gap is 11.
    background: Two 1→6 changes add 10; a 2→3 change adds the last 1. The right tray
      becomes [6,6,3,2,2,2], sum 21. H and shorter Tya stand grounded from left
      to right on the side ledge as the Sorting height lineup.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(nums1) > len(nums2)*6 || len(nums2) > len(nums1)*6 { return -1 }; sum1, sum2 := 0, 0; for _, x := range nums1 { sum1 += x }; for _, x := range nums2 { sum2 += x }"
        visible_proof: Left dice [1,2,3,4,5,6] sum to 21; right dice [1,1,2,2,2,2] sum to 10.
        handoff: "Full verified input: nums1=[1,2,3,4,5,6], nums2=[1,1,2,2,2,2]. Target
          minimum: 3 operations. Feasibility fails when one length exceeds six
          times the other."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if sum1 > sum2 { nums1, nums2 = nums2, nums1; sum1, sum2 = sum2, sum1 }; diff := sum2 - sum1; if diff == 0 { return 0 }; var contrib [6]int; for _, x := range nums1 { contrib[6-x]++ }; for _, x := range nums2 { contrib[x-1]++ }; ops := 0"
        visible_proof: The lighter tray offers two 1→6 gains of 5 and four 2→6 gains of
          4; the gap is 11.
        handoff: A die on the low-sum side can gain 6-value; a die on the high-sum side
          can lose value-1. Consume maximum available gains first.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for c := 5; c >= 1 && diff > 0; c-- { take := contrib[c]; need := (diff + c - 1) / c; if take > need { take = need }; ops += take; diff -= take*c }; if diff > 0 { return -1 }; return ops"
        visible_proof: Two 1→6 changes add 10; a 2→3 change adds the last 1. The right
          tray becomes [6,6,3,2,2,2], sum 21.
        handoff: Return 3. The last chosen die need not use its full possible gain
          because any value from 1 to 6 is allowed.
  causal_inference:
    visual_paradox: A large eleven-point weight gap disappears with only three touched dice.
    constraint_question: How can an eleven-point sum gap close with only three touched dice?
    invariant_rule: Choose available dice with the largest possible gain first; the
      final die may change by only the remaining gap.
    code_mapping: "if len(nums1) > len(nums2)*6 || len(nums2) > len(nums1)*6 { return -1 }; sum1, sum2 := 0, 0; for _, x := range nums1 { sum1 += x }; for _, x := range nums2 { sum2 += x }; if sum1 > sum2 { nums1, nums2 = nums2, nums1; sum1, sum2 = sum2, sum1 }; diff := sum2 - sum1; if diff == 0 { return 0 }; var contrib [6]int; for _, x := range nums1 { contrib[6-x]++ }; for _, x := range nums2 { contrib[x-1]++ }; ops := 0; for c := 5; c >= 1 && diff > 0; c-- { take := contrib[c]; need := (diff + c - 1) / c; if take > need { take = need }; ops += take; diff -= take*c }; if diff > 0 { return -1 }; return ops"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness spends small gains first, she may use more operations than
        necessary; if lengths cannot meet, no number of changes helps.
  anchor:
    technique: check feasibility then spend the largest available gains
    performer: ness
    action: Ness raises two 1 dice to 6 and one 2 die to 3, balancing the scale.
    apparatus: the High-Stakes Trading Floor brass balance with two six-die trays
      and a velvet result drawer
    expression: Ness raises her eyebrows and smiles at the chosen large gain-5 brass token beside a much smaller gain-1 alternative.
  witness: null
  data:
    representation: the High-Stakes Trading Floor brass balance with two six-die
      trays and a velvet result drawer
    input_sample: "Full verified input: nums1=[1,2,3,4,5,6], nums2=[1,1,2,2,2,2].
      Target minimum: 3 operations. Feasibility fails when one length exceeds
      six times the other."
    solution_target: Return 3. The last chosen die need not use its full possible
      gain because any value from 1 to 6 is allowed.
  visible_motion: Ness raises two 1 dice to 6 and one 2 die to 3, balancing the scale.
  sensory_tells:
    - Three die tiles click as they turn.
    - The balance beam settles with a muted brass ping.
  event_effects:
    - event: Ness raises a five-gain token as she changes the right-side dice.
      evidence: Two 1→6 arrows and one 2→3 arrow raise the right total from 10 to 21; the operations counter reads 3.
      effect: The two sides of the scale reach equal sums in three changes.
  difficulty_rug: One neutral jute rug in the foreground has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Velvet tray fibers
    - Brass scale screws
    - Worn numeral ink
    - Walnut counter grain
    - Tiny scale scratches
    - Sunlit dust
  trap: "A one-die tray cannot match a tray with more than six dice, even at their extreme values; Destiny offers futile changes and the length guard returns -1."
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
