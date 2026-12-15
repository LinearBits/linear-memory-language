# Subarray Sum Equals K — shared key-cabinet room

This unpublished candidate extends the visual language of the selected unsorted Two Sum room. Tya uses the same brass cabinet as a **prefix-frequency map**: its hooks hold earlier cumulative totals, while the current total remains outside until after the lookup. Prof. Quest and his lens are a quiet family cue, not the active performer.

```yaml
room:
  problem: subarray-sum-k-core
  id: subarray-sum-k-shared-cabinet-v1-2026-11-08
  source_room_id: subarray-sum-k-core
  source_problem_id: prep-prefix-sum-subarray-sum-equals-k
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/subarray-sum-k-shared-cabinet-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: One continuous three-bag traversal; each needed earlier-prefix hook is within arm's reach.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: shared-key-cabinet-counting-hall
  setting_line: The same timber hall, open brass hook cabinet, warm lamps, garden arch, and jute rug as Two Sum.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do two overlapping carrier handles each add one bead?
    domain_question: Which earlier cumulative total completes the current endpoint's target span?
    physical_evidence: The current total 3 reaches back to an earlier 1 because 3 minus 2 is 1; each carrier covers a contiguous two-bag span.
    reveal: Subarray Sum Equals K — count earlier matching prefix sums.
  depth_layout:
    foreground: Three one-item grocery bags on one indexed rail; two static carrier handles cover indices 0..1 and 1..2, and the tally tray holds two beads.
    midground: The shared key cabinet has earlier-prefix hooks 0, 1, and 2; hook 0 holds the seeded empty-boundary pouch.
    background: Tya holds current cumulative tag 3 outside the cabinet; the target medallion reads 2, and Quest watches through the familiar magnifier.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'prefixMap.put(0, 1); int sum = 0, count = 0;'
        visible_proof: The empty-boundary pouch hangs on hook 0 before the first bag.
        handoff: A subarray beginning at index 0 can be counted.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'sum += num; Integer earlier = prefixMap.get(sum - k); if (earlier != null) count += earlier;'
        visible_proof: Current sum 3 calls directly to earlier hook 1; its pouch lifts while the current tag stays in Tya's hand.
        handoff: The earlier prefix 1 contributes the span 1..2, adding one bead to the earlier span 0..1.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'prefixMap.merge(sum, 1, Integer::sum); return count;'
        visible_proof: The result tray already holds two beads; the current sum 3 has not yet entered the cabinet.
        handoff: Store the current prefix only after counting older matches, then return two.
  causal_inference:
    visual_paradox: One earlier hook lifts toward the current tag while two overlapping carrier handles share a middle bag and both count.
    constraint_question: Why does current total 3 reach back to earlier total 1, and why can both handles be valid?
    invariant_rule: Every earlier prefix equal to currentSum-k starts a distinct contiguous span ending here; add its stored frequency before recording currentSum.
    code_mapping: 'sum += num; count += prefixMap.get(sum-k) when present; prefixMap.merge(sum,1,Integer::sum)'
    counterfactual:
      scenario: What if the current prefix were filed before its lookup when k is zero?
      consequence: The current boundary could match itself and create a false empty subarray.
  anchor:
    technique: prefix-sum frequency map
    performer: tya
    action: Tya pulls only the earlier prefix-1 pouch by its cord while holding current tag 3 outside the cabinet.
    apparatus: shared brass key cabinet with prefix hooks, empty-boundary pouch, indexed bag rail, overlapping carrier handles, and tally tray
    expression: delighted recognition that the older hook completes a second span
  witness:
    performer: prof-quest
    reaction: Quest pauses his magnifying lens in surprise when the earlier-prefix pouch lifts directly.
    target_of_gaze: the lifted earlier prefix-1 pouch
  data:
    representation: three one-item grocery bags, engraved prefix-hook plaques, and two carrier handles; tiny attached plates identify the prefix map and input array
    input_sample: 'nums=[1,1,1], k=2'
    solution_target: '2 contiguous subarrays: indices 0..1 and 1..2'
  visible_motion: Only the earlier prefix-1 pouch lifts on one taut cord.
  sensory_tells:
    - A brass vibration glint marks the lifted hook.
    - Chalk dust hangs near the moving pouch.
  event_effects:
    - event: Current prefix 3 seeks earlier prefix 1 against target 2.
      evidence: '3-2=1; the earlier prefix-1 pouch is already present.'
      effect: The second two-bag carrier contributes the second tally bead.
  difficulty_rug: Two dark border stripes mark Medium.
  trap: null
```

## Render review

The candidate keeps the selected Two Sum hall and cabinet silhouette. Check the two carrier handles at full size before approval: each must clearly cover two adjacent bags, and they must share only the middle bag. This room is published in the learner gallery.

The supplied code analysis reports one loop, a hash map, O(n) time and space, and `put`, `get`, and `merge`. The seeded empty-prefix pouch, direct lookup cord, and later cabinet filing correspond to those three methods in that order; the loop count is code-analysis context, not a label printed in the room.
