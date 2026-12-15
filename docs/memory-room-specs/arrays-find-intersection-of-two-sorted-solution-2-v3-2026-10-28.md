# prep-arrays-find-intersection-of-two-sorted — 2nd solution (Frequency-counted intersection)

This published room uses the [1st solution room](arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-find-intersection-of-two-sorted
  id: arrays-find-intersection-of-two-sorted-solution-2-v3-2026-10-28
  source_room_id: arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27
  source_problem_id: prep-arrays-find-intersection-of-two-sorted
  source_solution_approach_id: frequency-counted-intersection
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-find-intersection-of-two-sorted-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(m+n) average"
    space: "O(u + matches)"
    friction_model: "Two green rails are each traversed once; a count cubby stores each distinct value of the second row."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray
  setting_line: the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray
  temporal_mode: before-after-echo
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which jars are present in both sorted pantry rows?
    domain_question: "Which frequency-counted intersection preserves each value only as many times as it occurs in both arrays?"
    physical_evidence: An unsynchronized first-rail jar can join the result only while a matching second-rail tally remains.
    reveal: prep-arrays-find-intersection-of-two-sorted — Frequency-counted intersection
  depth_layout:
    foreground: Each flavor cubby holds the number of available second-row jars.
    midground: The current first-row jar enters the result only if its flavor has a tally.
    background: The spent 2 cubby blocks the later duplicate while a result after-echo completes as 2,3,5.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Count the second rail
        code_mapping: counts := map[int]int{}; for _, value := range b { counts[value]++ }
        visible_proof: Each flavor cubby holds the number of available second-row jars.
        handoff: "The second rail gives counts 2:1, 3:2, 5:1, 6:1, enabling first-rail matches."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Spend one match
        code_mapping: for _, value := range a { if counts[value] == 0 { continue }; result = append(result, value)
        visible_proof: The current first-row jar enters the result only if its flavor has a tally.
        handoff: "A first-rail 2 enters the tray only while its count is positive; now spend that count."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Preserve multiplicity
        code_mapping: counts[value]-- }; return result
        visible_proof: One spent tally cannot match a later duplicate again.
        handoff: "After 2 is spent, the next 2 is rejected; 3 and 5 enter, giving [2,3,5]."
  causal_inference:
    visual_paradox: An unsynchronized first-rail jar can join the result only while a matching second-rail tally remains.
    constraint_question: "Why can the second 2 in the first row no longer enter the shared tray?"
    invariant_rule: Count the second array, then scan the first in order and decrement a matching count for each output value.
    code_mapping: for _, value := range a { if counts[value] == 0 { continue }; result = append(result, value)
    counterfactual:
      scenario: Do not spend a tally after outputting a matching jar.
      consequence: One second-row jar can be reused to justify too many copies in the intersection.
  anchor:
    technique: Frequency-counted intersection
    performer: tya
    action: Tya spends one jam-flavor tally as the first rail contributes a matching jar.
    apparatus: the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray
    expression: An unsynchronized first-rail jar can join the result only while a matching second-rail tally remains.
  witness: null
  data:
    representation: the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray
    input_sample: a=[1,2,2,3,5]; b=[2,3,3,5,6]
    solution_target: "[2,3,5]"
  worked_trace:
    input: a=[1,2,2,3,5]; b=[2,3,3,5,6]
    three_stages:
      - "Second row [2,3,3,5,6] fills the count cabinet as 2:1, 3:2, 5:1, 6:1."
      - "First row 1 is skipped, then its first 2 is emitted and count[2] becomes zero."
      - "The second 2 is skipped; 3 and 5 are emitted for result [2,3,5]."
    expected_result: "[2,3,5]"
  visible_motion: Tya spends one jam-flavor tally as the first rail contributes a matching jar.
  sensory_tells:
    - Glass lids ring slightly at a match.
    - Pantry dust trails the moving comparison window.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
