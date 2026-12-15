# Two Sum — second solution: brute-force pairs

This published second-solution room keeps the selected unsorted Two Sum hall and Quest, but closes the value-to-index cabinet. Two independent clamps scan the original array; no hash map or sorting is used.

```yaml
room:
  problem: prep-arrays-two-sum
  id: two-sum-brute-force-second-solution-v1-2026-11-08
  source_room_id: arrays-two-sum-depth-v4-2026-10-28
  source_problem_id: prep-arrays-two-sum
  source_solution_approach_id: brute-force-pairs
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/two-sum-brute-force-second-solution-v1.webp
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n²)
    space: O(1) auxiliary
    friction_model: Each fixed left clamp makes the right clamp examine only later array slots until a matching pair is found.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: two-sum-nested-pair-scan-hall
  setting_line: The selected Two Sum timber hall and amber light remain, but its key cabinet is shut while two brass clamps work on the unsorted rail.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why can the two separated parcels 2 and 7 return index slips 1 and 3?
    domain_question: Why does the right clamp always begin after the fixed left clamp?
    physical_evidence: The unsorted rail reads 11,2,15,7 at indices 0,1,2,3. Outer clamp i=1 holds 2, inner clamp j=3 holds 7, and the brass gauge reads 2+7=9.
    reveal: Unsorted Two Sum — brute-force pairs, checking each distinct index pair directly.
  depth_layout:
    foreground: Four original-order parcels with small value tags 11,2,15,7 sit over index plaques 0,1,2,3; two independent clamps hold indices 1 and 3.
    midground: A taut pair cord feeds the target-9 sum gauge and the output slip reads [1,3].
    background: Quest looks through his magnifier; the shared brass cabinet is closed and unused.
  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'for left := 0; left < len(nums); left++'
        visible_proof: The outer clamp fixes one parcel on the original unsorted rail, here index 1 with value 2.
        handoff: A fixed left index must never be paired with itself.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for right := left + 1; right < len(nums); right++'
        visible_proof: The smaller inner clamp has moved to later index 3 with value 7; worn sweep grooves show its rightward path.
        handoff: Visit each distinct pair once, without storing earlier values.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if nums[left]+nums[right] == target { return []int{left,right} }'
        visible_proof: The physical gauge reads 2+7=9 and the result slip reads [1,3].
        handoff: Stop on the target pair and return its two indices.
  causal_inference:
    visual_paradox: The partner 7 is separated from 2 by 15, yet the two clamps can test them together without moving any parcel.
    constraint_question: Why may the inner clamp skip all positions at or before the fixed left index?
    invariant_rule: For each left index, the right index scans only strictly later positions; every unordered pair of distinct indices is tested exactly once.
    code_mapping: 'for left: for right := left+1: if nums[left]+nums[right]==target return [left,right]'
    counterfactual:
      scenario: Let the right clamp start at the left clamp.
      consequence: The algorithm could pair a parcel with itself and violate the distinct-index requirement.
  anchor:
    technique: nested pair scan on the input array
    performer: prof-quest
    action: Quest fixes clamp i=1 on value 2 while clamp j=3 reaches value 7.
    apparatus: original-order four-slot rail, two independent brass clamps, pair cord, and target sum gauge
    expression: focused recognition when the gauge lands exactly on nine
  witness: null
  data:
    representation: unsorted indexed grocery parcels and movable outer and inner clamps; tiny noun plates identify the input array and pair scan
    input_sample: 'nums=[11,2,15,7], target=9'
    solution_target: 'indices [1,3]'
  worked_trace:
    input: 'nums=[11,2,15,7], target=9'
    three_stages:
      - 'Left index 0 tests later 2,15,7; none sums with 11 to 9.'
      - 'Left index 1 fixes value 2; the inner scan tests index 2 value 15, then index 3 value 7.'
      - 'At left=1 and right=3, 2+7=9, so return [1,3].'
    expected_result: 'indices [1,3]'
  visible_motion: Only the inner clamp slides right while the outer clamp holds value 2 fixed.
  sensory_tells:
    - The inner clamp leaves a short polished sweep groove along the rail.
    - The sum gauge clicks at nine when the pair cord tightens.
  event_effects:
    - event: The inner loop reaches index 3 while left index 1 remains fixed.
      evidence: 'nums[1]=2; nums[3]=7; 2+7=9.'
      effect: The output slip displays [1,3] and the scan stops.
  trap: null
```

The actual second code solution is `brute-force-pairs` in `alternativeApproaches.arrays.ts`. It replaces the hash map with direct indexed pair scans; this room does not depict the sorted Two Sum II problem.
