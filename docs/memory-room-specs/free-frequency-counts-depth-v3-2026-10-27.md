# Build a frequency table — a physical invariant in the sunlit linear pantry workshop

The learner inspects one reviewed 1:12 LinearBits handcrafted miniature, infers the rule from physical evidence, and then reveals the Go mapping. The code trace was checked against the local problem brief for prep-hash-maps-get-all-element-counts.

```yaml
room:
  problem: frequency-counts-core
  id: free-frequency-counts-depth-v3-2026-10-27
  source_room_id: frequency-counts-core
  source_problem_id: prep-hash-maps-get-all-element-counts
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/free-frequency-counts-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(k)
    friction_model: Bruno handles each of n objects once and keeps one cubby for each of k distinct kinds.
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit household pigeonhole pantry with one cubby per object kind
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many copies of each kind reached Bruno’s cabinet?
    domain_question: Which lookup lets one pass update the correct tally?
    physical_evidence: Different instances of the same item land in one cubby without losing how many arrived.
    reveal: Build a frequency table — Hash frequency table
  depth_layout:
    foreground: Each object kind owns one pigeonhole; missing kinds start at zero.
    midground: The two blue mugs share one cubby instead of opening two keys.
    background: The apple cubby holds two apples as Bruno adds its third.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: counts := map[int]int{}
        visible_proof: Each object kind owns one pigeonhole; missing kinds start at zero.
        handoff: The sample [1,2,2,3,3,3] has one, two, and three copies of its distinct values.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for _, value := range nums { counts[value]++ }
        visible_proof: The two blue mugs share one cubby instead of opening two keys.
        handoff: A single pass updates the key for the current value.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return counts
        visible_proof: The apple cubby holds two apples as Bruno adds its third.
        handoff: The final table is {1:1, 2:2, 3:3}.
  causal_inference:
    visual_paradox: Different instances of the same item land in one cubby without losing how many arrived.
    constraint_question: How can one more apple change only the apple count?
    invariant_rule: A hash key identifies the item kind; increment its count once for each input occurrence.
    code_mapping: for _, value := range nums { counts[value]++ }
    counterfactual:
      scenario: What if Bruno opened a new cubby for every apple?
      consequence: The cabinet would preserve occurrences but fail to produce one count per kind.
  anchor:
    technique: Hash frequency table
    performer: bruno
    action: Bruno drops one apple into the right cabinet cubby.
    apparatus: the sunlit household pigeonhole pantry with one cubby per object kind
    expression: Different instances of the same item land in one cubby without losing how many arrived.
  witness: null
  data:
    representation: the sunlit household pigeonhole pantry with one cubby per object kind
    input_sample: nums=[1,2,2,3,3,3]
    solution_target: "{1:1,2:2,3:3}"
  visible_motion: Bruno drops the next red apple into its existing cubby, adding one to that kind’s tally.
  sensory_tells:
    - A single apple thuds into the padded right cubby.
    - The brass hinge gives one short rattle.
  event_effects: []
  subordinate_texture_details:
    - Worn cabinet grain
    - Brass hinges
    - Chalk tally strokes
    - Woven floor rug
    - Faint pantry dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
