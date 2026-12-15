# Minimum Deletions to Make Character Frequencies Unique — a physical invariant in the High-Stakes Trading Floor

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-sorting-minimum-deletions-to-make-character-frequencies-unique
  id: sorting-unique-frequencies-depth-v3-2026-10-27
  source_room_id: prep-sorting-minimum-deletions-to-make-character-frequencies-unique
  source_problem_id: prep-sorting-minimum-deletions-to-make-character-frequencies-unique
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/sorting-unique-frequencies-depth-v3-2026-10-27.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n + u log u)
    space: O(u)
    friction_model: Count n letters, sort u distinct frequencies, then decrement
      only colliding positive counts.
  setting: high-stakes-trading-floor
  setting_line: the High-Stakes Trading Floor letter-bead jars and a small brass
    discard counter
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is ness solving with the High-Stakes Trading
      Floor letter-bead jars and a small brass discard counter?
    domain_question: Why do exactly two removed beads turn tied jar heights into
      distinct heights?
    physical_evidence: Two bins begin tied at three and another begins at two, yet
      only two bead removals make every remaining height unique.
    reveal: Minimum Deletions to Make Character Frequencies Unique — reduce repeated
      frequencies to unused smaller counts
  depth_layout:
    foreground: The input string aaabbbcc fills A=3, B=3, C=2 bead bins.
    midground: Keep A at 3, lower B from 3 to 2, then lower C from 2 to 1.
    background: The after row contains A=3, B=2, C=1; the discard counter reads 2.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: freq := map[rune]int{}; for _, ch := range s { freq[ch]++ };
          counts := make([]int, 0, len(freq)); for _, count := range freq {
          counts = append(counts, count) };
          sort.Sort(sort.Reverse(sort.IntSlice(counts)))
        visible_proof: The input string aaabbbcc fills A=3, B=3, C=2 bead bins.
        handoff: 'Full verified input: s="aaabbbcc". Target minimum deletions: 2.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: used := map[int]bool{}; deleted := 0; for _, count := range counts
          { for count > 0 && used[count] { count--; deleted++ }; if count > 0 {
          used[count] = true } }
        visible_proof: Keep A at 3, lower B from 3 to 2, then lower C from 2 to 1.
        handoff: A remaining positive count may be used only once; each downward step
          deletes one character. Zero is allowed for a fully removed letter.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return deleted
        visible_proof: The after row contains A=3, B=2, C=1; the discard counter reads 2.
        handoff: Return 2. Deleting only one bead would still leave two bins with the
          same frequency.
  causal_inference:
    visual_paradox: Two bins begin tied at three and another begins at two, yet only
      two bead removals make every remaining height unique.
    constraint_question: Why do exactly two removed beads turn tied jar heights into
      distinct heights?
    invariant_rule: For each frequency, retain the largest unused nonnegative count
      no greater than its original count.
    code_mapping: used := map[int]bool{}; deleted := 0; for _, count := range counts
      { for count > 0 && used[count] { count--; deleted++ }; if count > 0 {
      used[count] = true } }
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness keeps a repeated positive height, two different letters
        still have the same frequency.
  anchor:
    technique: reduce repeated frequencies to unused smaller counts
    performer: ness
    action: Ness places one B bead and one C bead in the discard cup.
    apparatus: the High-Stakes Trading Floor letter-bead jars and a small brass
      discard counter
    expression: Two bins begin tied at three and another begins at two, yet only two
      bead removals make every remaining height unique.
  witness: null
  data:
    representation: the High-Stakes Trading Floor letter-bead jars and a small brass
      discard counter
    input_sample: 'Full verified input: s="aaabbbcc". Target minimum deletions: 2.'
    solution_target: Return 2. Deleting only one bead would still leave two bins
      with the same frequency.
  visible_motion: Ness places one B bead and one C bead in the discard cup.
  sensory_tells:
    - Two wooden beads make separate taps in the discard cup.
    - Glass jars clink lightly as Ness adjusts them.
  event_effects: []
  subordinate_texture_details:
    - Glass jar rim scuffs
    - Stamped bead grain
    - Brass counter screws
    - Velvet bin fibers
    - Walnut shelf grain
    - Fine dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
