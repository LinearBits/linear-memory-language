# Build a Frequency Table — shared key-cabinet room

This published room is the counting state reused by the Top K Frequent Elements candidate. Quest works in the selected unsorted Two Sum room's timber hall with its brass key cabinet, warm lamps, garden arch, jute rug, and magnifying lens. Here each cabinet key is an input value and each bead in its pouch is one occurrence.

```yaml
room:
  problem: frequency-counts-core
  id: frequency-table-shared-cabinet-v1-2026-11-08
  source_room_id: frequency-counts-core
  source_problem_id: frequency-counts-core
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/frequency-table-shared-cabinet-v1.webp
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: One left-to-right sweep of six input tiles; each tile reaches its value-key pouch directly.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: shared-key-cabinet-counting-hall
  setting_line: The same sunlit timber hall, brass hook cabinet, garden arch, amber lamps, and woven rug as unsorted Two Sum.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do six input tiles leave only three pouches, but still six beads?
    domain_question: What changes when a value returns to a key that already exists?
    physical_evidence: Input 1,1,1,2,2,3 becomes one pouch per distinct value, with respectively three, two, and one bead; the counting ledger reads 1×3, 2×2, 3×1.
    reveal: Build a Frequency Table — merge each occurrence into its value's count.
  depth_layout:
    foreground: Six separate tiles on one input rail read 1,1,1,2,2,3.
    midground: Value hooks 1, 2, and 3 support pouches holding exactly three, two, and one beads; Quest closes the first pouch after the third 1.
    background: A wooden counting ledger records 1×3, 2×2, 3×1; the familiar amber garden arch continues beyond it.
  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'getAllElementCounts(nums): for each value in nums'
        visible_proof: The six tiles occupy one continuous rail; no tile is skipped.
        handoff: Each visit names a value-key in the cabinet.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'counts.merge(value, 1, Integer::sum)'
        visible_proof: Three visits to 1 share the same 1 pouch, two visits to 2 share the 2 pouch, and one visit to 3 uses the 3 pouch.
        handoff: Repeated values add a bead instead of creating another key.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'return counts'
        visible_proof: The ledger and pouches agree on 1→3, 2→2, and 3→1.
        handoff: Return the completed hash map; Top K can take these same pouches into its bucket stage.
  causal_inference:
    visual_paradox: Six tiles become three cabinet keys without losing any occurrence.
    constraint_question: Why does a returning 1 add a bead to an existing pouch instead of taking a new hook?
    invariant_rule: The hash map holds exactly one key per distinct value, and its stored count equals the number of visited occurrences of that value.
    code_mapping: 'for each value: counts.merge(value, 1, Integer::sum); return counts'
    counterfactual:
      scenario: What if Quest replaced each count with 1 on every visit?
      consequence: The 1 and 2 pouches would each hold one bead and their repeated occurrences would disappear.
  anchor:
    technique: hash-map frequency counting
    performer: prof-quest
    action: Quest settles the third bead into the 1 pouch and closes its drawstring.
    apparatus: shared brass value-key cabinet, tally-bead pouches, six-tile rail, and counting ledger
    expression: satisfied recognition that three returns to one key leave three beads
  witness: null
  data:
    representation: six input tiles, one pouch per distinct value, and a physical counting ledger; tiny attached plates identify the input array, hash map, and ledger
    input_sample: 'nums=[1,1,1,2,2,3]'
    solution_target: 'frequency map {1:3,2:2,3:1}'
  visible_motion: Only Quest's hand closes the first pouch; its three beads remain visible.
  sensory_tells:
    - A small brass hook vibrates after the third bead lands.
    - The first pouch's drawstring creases around exactly three beads.
  event_effects:
    - event: The final visit to value 1 merges another occurrence into the existing key.
      evidence: The single 1 pouch holds three beads while the input rail contains three 1 tiles.
      effect: The map records 1→3 without duplicating its key.
  difficulty_rug: One dark border stripe marks Easy.
  trap: null
```

The supplied code analysis reports hash lookup, O(n) time and space, one loop, `getAllElementCounts()`, `.merge()`, and a hash map. These are code-analysis cues, not a test verdict or signs to print in the scene. This room is published in the learner gallery.
