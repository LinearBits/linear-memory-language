# Top K Frequent Elements — shared key-cabinet room

This unpublished candidate shares the selected unsorted Two Sum room's timber hall, brass cabinet, magnifying lens, garden arch, and warm light. Dex operates the cabinet as a **value-to-frequency map**. A separate stack of count-labeled drawers turns those entries into buckets, and the two-slot tray makes the stopping rule visible. Prof. Quest is a quiet witness.

```yaml
room:
  problem: prep-hash-maps-find-top-k-frequent-elements
  id: top-k-frequent-shared-cabinet-v1-2026-11-08
  source_room_id: prep-hash-maps-find-top-k-frequent-elements
  source_problem_id: prep-hash-maps-find-top-k-frequent-elements
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/top-k-frequent-shared-cabinet-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: One pass adds a bead per input value; a pass files distinct values by count; a descending bucket scan fills the two-slot tray.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: shared-key-cabinet-counting-hall
  setting_line: The same timber hall, open brass key cabinet, warm lamps, garden arch, and jute rug as Two Sum.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does the valid 3 tile remain in its drawer when the two-slot tray contains 1 and 2?
    domain_question: What determines the order in which Dex opens the count drawers?
    physical_evidence: Value hooks 1, 2, and 3 hold respectively three, two, and one tally beads; the count-3 and count-2 drawers feed the two available tray slots.
    reveal: Top K Frequent Elements — count each value, bucket by frequency, then collect from highest count downward.
  depth_layout:
    foreground: Six separate input tiles read 1,1,1,2,2,3; the k=2 medallion stands over the two-slot output tray holding 1 and 2.
    midground: The shared cabinet's value hooks 1, 2, and 3 each hold a pouch with respectively three, two, and one tally beads.
    background: Separate count-3, count-2, and count-1 drawers contain unique value tiles 1, 2, and 3; Quest watches through the familiar magnifier.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'for (long num : nums) { freq.merge(num, 1L, Long::sum); }'
        visible_proof: The six-tile input rail feeds three value-key pouches with bead counts 3, 2, and 1.
        handoff: A repeated value gains a bead in its existing pouch; the cabinet stores one frequency per distinct value.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for (Map.Entry<Long, Long> e : freq.entrySet()) { buckets.get((int) (long) e.getValue()).add(e.getKey()); }'
        visible_proof: Each pouch's bead count selects a count drawer, which receives exactly one tile bearing that pouch's value.
        handoff: The count is the bucket index; the original value is the item placed inside it.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'for (int i = buckets.size() - 1; i >= 0 && res.size() < k; i--) { for (long value : buckets.get(i)) { res.add(value); if (res.size() == k) break; } } return toArray(res);'
        visible_proof: Dex fills slot 0 from count 3 with 1 and slot 1 from count 2 with 2; count-1 tile 3 remains in its drawer.
        handoff: Walk counts downward, stop when k=2 slots are filled, and transfer the selected values to the returned array.
  causal_inference:
    visual_paradox: All three value tiles were valid input, but the count-1 tile 3 stays behind while 1 and 2 fill the output.
    constraint_question: Why does Dex leave 3 behind instead of selecting the largest numeric value?
    invariant_rule: Each value appears once in the bucket indexed by its frequency; scanning buckets from highest count yields the most frequent values until exactly k are selected.
    code_mapping: 'freq.merge(num, 1L, Long::sum); buckets.get(count).add(value); scan descending while res.size() < k; return toArray(res)'
    counterfactual:
      scenario: What if Dex ordered drawers by tile value rather than bead count?
      consequence: Value 3 could displace value 1 even though 3 appears once and 1 appears three times.
  anchor:
    technique: hash-map counting followed by descending frequency buckets
    performer: dex
    action: Dex clicks the 2 tile into the second answer slot after the 1 tile from the fuller drawer.
    apparatus: shared brass value-key cabinet, tally-bead pouches, count-labeled bucket drawers, and a two-slot output tray
    expression: delighted recognition that the lone 3 has no place after two higher counts fill the tray
  witness:
    performer: prof-quest
    reaction: Quest pauses his magnifying lens in surprise as the second tray slot clicks shut.
    target_of_gaze: the full output tray
  data:
    representation: six input tiles, three value-key pouches, three frequency drawers, and a two-slot output tray; tiny attached plates identify the hash map and frequency buckets
    input_sample: 'nums=[1,1,1,2,2,3], k=2'
    solution_target: 'values [1,2] in the returned array'
  visible_motion: Dex places only the 2 tile into output slot 1.
  sensory_tells:
    - A small brass click marks the second output tile.
    - Three, two, and one beads sit visibly in the respective felt pouches.
  event_effects:
    - event: The frequency map is turned into count buckets, then the two highest occupied drawers are read.
      evidence: Value 1 has three beads, 2 has two, 3 has one; the tray holds 1 and 2 and the 3 tile remains in the lowest drawer.
      effect: Exactly two values are selected by frequency, not numeric size.
  difficulty_rug: Two dark border stripes mark Medium.
  trap: null
```

The supplied code analysis reports hash lookup, O(n) space, an array/list plus hash map, six loop sites at maximum depth two, and `merge`, `entrySet`, `getValue`, `getKey`, `get`, `add`, `size`, and `toArray`. The room turns these into the three visible stages above; the loop count is an analysis of the code, not a number of drawers or passes to print in the scene. This room is published in the learner gallery.
