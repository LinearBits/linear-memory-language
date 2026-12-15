# prep-arrays-remove-duplicates-in-place — 2nd solution (Seen-set compaction)

This published room uses the [1st solution room](arrays-remove-duplicates-in-place-depth-v4-2026-10-28.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-remove-duplicates-in-place
  id: arrays-remove-duplicates-in-place-solution-2-v3-2026-10-28
  source_room_id: arrays-remove-duplicates-in-place-depth-v4-2026-10-28
  source_problem_id: prep-arrays-remove-duplicates-in-place
  source_solution_approach_id: seen-set-compaction
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-remove-duplicates-in-place-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(n) for the seen set"
    friction_model: "One full pass over the sorted cup row performs direct seen-cubby checks; the auxiliary set may hold every distinct cup pattern."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family cup shelf with equal patterns adjacent and separate read and write clips
  setting_line: the family cup shelf with equal patterns adjacent and separate read and write clips
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: How many different cup patterns fit in the valid front of one shelf?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: The original sorted row may contain many copies, but a separate seen ledger opens just one output slot per pattern.
    reveal: prep-arrays-remove-duplicates-in-place — Seen-set compaction
  depth_layout:
    foreground: Each distinct cup pattern gets one ledger mark.
    midground: A pattern already marked never claims another output slot.
    background: First occurrences fill consecutive front slots.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Open a seen ledger
        code_mapping: seen := make(map[int]struct{}, len(nums)); write := 0
        visible_proof: Each distinct cup pattern gets one ledger mark.
        handoff: "Start with an empty seen cabinet and write index 0; the first cup may be written only after its pattern is checked."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Skip repeats
        code_mapping: for _, value := range nums { if _, found := seen[value]; found { continue }; seen[value] = struct{}{}
        visible_proof: A pattern already marked never claims another output slot.
        handoff: "Scanning [1,1,2,3,3,3,5,5] leaves seen={1,2,3,5}, write=4, and prefix [1,2,3,5]; every repeated cup was skipped."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Write the compact prefix
        code_mapping: nums[write] = value; write++ }; return write
        visible_proof: First occurrences fill consecutive front slots.
        handoff: "Return write=4; only source slots 0 through 3 form the valid unique prefix."
  causal_inference:
    visual_paradox: The original sorted row may contain many copies, but a separate seen ledger opens just one output slot per pattern.
    constraint_question: "How does the separate seen cabinet prevent a repeated cup from claiming a second output slot?"
    invariant_rule: Remember encountered values in a set, write only first occurrences in encounter order, and return the compact prefix length.
    code_mapping: for _, value := range nums { if _, found := seen[value]; found { continue }; seen[value] = struct{}{}
    counterfactual:
      scenario: Write a cup before checking the seen ledger.
      consequence: A repeated cup takes another front slot and the reported unique prefix is too long.
  anchor:
    technique: Seen-set compaction
    performer: ness
    action: Ness writes a new cup pattern into the next compact shelf slot only once.
    apparatus: the family cup shelf with equal patterns adjacent and separate read and write clips
    expression: The original sorted row may contain many copies, but a separate seen ledger opens just one output slot per pattern.
  witness: null
  data:
    representation: "Eight sorted pattern cups, an auxiliary seen-pattern cabinet, and a four-slot compact prefix on the original shelf."
    input_sample: nums=[1,1,2,3,3,3,5,5]
    solution_target: return 4; prefix [1,2,3,5]
  worked_trace:
    input: nums=[1,1,2,3,3,3,5,5]
    three_stages:
      - "Initialize seen={} and write=0 beside the eight sorted cups."
      - "First occurrences 1,2,3,5 fill source slots 0 through 3; duplicates leave write unchanged."
      - "The seen cabinet has four patterns and the method returns 4 with prefix [1,2,3,5]."
    expected_result: return 4; prefix [1,2,3,5]
  visible_motion: Ness writes a new cup pattern into the next compact shelf slot only once.
  sensory_tells:
    - A ceramic cup gives a muted shelf click.
    - Fine pantry dust shifts behind the cup.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
