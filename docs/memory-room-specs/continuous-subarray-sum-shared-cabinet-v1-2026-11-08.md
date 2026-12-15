# Continuous Subarray Sum — shared key-cabinet room

This published room reuses unsorted Two Sum's timber key-cabinet hall, magnifying lens, and amber light. Dex operates a six-position modulo wheel and keeps the **earliest index per remainder** on the cabinet. Quest quietly witnesses the two-parcel ribbon that proves the return value.

```yaml
room:
  problem: prep-prefix-sum-continuous-subarray-sum
  id: continuous-subarray-sum-shared-cabinet-v1-2026-11-08
  source_room_id: prep-prefix-sum-continuous-subarray-sum
  source_problem_id: prep-prefix-sum-continuous-subarray-sum
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/continuous-subarray-sum-shared-cabinet-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n) expected
    space: O(n) upper bound
    friction_model: One left-to-right sweep; each prefix remainder reaches its first-seen cabinet hook directly, and a repeat checks a two-sack distance.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: shared-key-cabinet-modulo-hall
  setting_line: The same sunlit timber hall, brass hook cabinet, garden arch, and jute rug as Two Sum, now with a physical modulo wheel.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do the distant 23 sack and the current 4 sack prove that the two sacks between their boundaries form a valid span?
    domain_question: What does a repeated wheel position tell Dex, and why must the first index remain on the hook?
    physical_evidence: First-seen 5:0 hangs in the cabinet, Dex holds a later 5:2 tag, and the ribbon encloses only adjacent 2 and 4. Their sum is 6 and the index distance is 2.
    reveal: Continuous Subarray Sum — equal prefix remainders enclose a multiple of k when the span contains at least two numbers.
  depth_layout:
    foreground: Five real grocery sacks with small sewn value tags read 23,2,4,6,7; a cloth ribbon encloses only 2 and 4 with a green true seal. The later 6 and 7 remain outside it.
    midground: Dex points at remainder 5 on a six-position wheel while holding a loose later tag 5:2.
    background: The shared cabinet holds seed 0:-1 and earliest remainder 5:0, while Quest watches through the familiar magnifier; a brass target medallion reads k=6.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'checkSubarraySum(nums, 6): firstIndex.put(0, -1)'
        visible_proof: The seed 0:-1 pouch precedes the rail as a virtual empty-prefix boundary.
        handoff: A span beginning at index 0 can be witnessed.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'remainder = prefix % 6; if (!firstIndex.containsKey(remainder)) firstIndex.put(remainder, i)'
        visible_proof: The first 5 stays filed as 5:0; the later 5:2 remains loose in Dex's hand rather than overwriting it.
        handoff: Preserve the earliest index for each remainder.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if (firstIndex.containsKey(remainder) && i - firstIndex.get(remainder) >= 2) return true'
        visible_proof: The repeated 5 occurs at indices 0 and 2; the ribbon spans only indices 1..2, two adjacent values 2 and 4 whose sum is 6.
        handoff: Return true immediately; the later sacks remain unvisited.
  causal_inference:
    visual_paradox: The 23 sack is outside the answer ribbon, yet its remainder-5 hook is essential to proving the enclosed 2 and 4 sacks sum to a multiple of 6.
    constraint_question: Why does matching remainder 5 at indices 0 and 2 certify the continuous two-sack span between them?
    invariant_rule: Equal prefix remainders differ by a multiple of k. The cabinet keeps the earliest index for each remainder, and only a gap of at least two indices proves a valid length-two-or-longer subarray.
    code_mapping: 'put(0,-1); accumulate remainder; containsKey(remainder); get(earliestIndex); if gap>=2 return true; else put unseen remainder'
    counterfactual:
      scenario: What if Dex replaced 5:0 with the later 5:2 before checking distance?
      consequence: The witnessed distance would shrink to zero and the valid [2,4] span would be lost.
  anchor:
    technique: prefix remainder with an earliest-index hash map
    performer: dex
    action: Dex points the wheel to 5 while holding loose 5:2 beside the unchanged cabinet pouch 5:0.
    apparatus: shared brass first-seen cabinet, six-position modulo wheel, unbroken five-sack rail, and two-sack result ribbon
    expression: delighted recognition that the same wheel position now encloses a full multiple of six
  witness:
    performer: prof-quest
    reaction: Quest leans over his magnifying lens when the green true seal closes over the two-sack ribbon.
    target_of_gaze: the enclosed 2 and 4 sacks
  data:
    representation: five neighboring grocery sacks with small sewn value tags, modulo wheel, first-seen remainder pouches, and one contiguous cloth ribbon; tiny noun plates identify the remainder map and modulo wheel
    input_sample: 'nums=[23,2,4,6,7], k=6'
    solution_target: 'true; indices 1..2 are [2,4] with sum 6'
  visible_motion: Dex holds the new 5:2 tag outside the cabinet while the wheel rests at 5 and the old 5:0 hook stays fixed.
  sensory_tells:
    - The wheel's brass pawl retains a short vibration at position 5.
    - The fabric ribbon creases around exactly two adjacent sack sides.
  event_effects:
    - event: Remainder 5 repeats at index 2 after its first appearance at index 0.
      evidence: '23 mod 6=5; (23+2+4) mod 6=5; 2-0=2; 2+4=6.'
      effect: The two-sack ribbon receives a true seal and the sweep stops before 6 and 7.
  difficulty_rug: Two dark border stripes mark Medium.
  trap: null
```

The supplied code analysis reports hash lookup, O(n) time and space, one loop, `Solution.checkSubarraySum()`, `.put()`, `.containsKey()`, `.get()`, and a hash map. This specimen uses positive `k=6`; the code must also handle any supported edge cases in the reference solution. This room is published in the learner gallery.
